#!/usr/bin/env python3
"""
Pipeline de fontes da Fênix Funerária.

Lê os TTF originais de `design-source/fonts/` (nunca publicados) e gera:

  public/fonts/<face>-<subset>.<hash>.woff2   subsets latin e latin-ext
  src/fonts.css                               @font-face + fontes de fallback

O nome de cada woff2 carrega um hash do conteúdo: o arquivo pode ser servido
com cache imutável, e a URL só muda quando a fonte muda.

As fontes de fallback ("Lato Fallback", "Playfair Fallback" ...) são fontes
do próprio aparelho com `size-adjust` / `ascent-override` / `descent-override`
/ `line-gap-override` calculados das métricas reais dos TTF. Enquanto o woff2
não chega (font-display: swap), o texto ocupa praticamente o mesmo espaço que
ocupará depois — a troca não empurra o layout (CLS).

Uso:
    python3 scripts/build-fonts.py
    python3 scripts/build-fonts.py --medir caminho/fonte.ttf   # ver abaixo

Dependências: fonttools e brotli (`pip install --user fonttools brotli`).
Sem elas o script para com erro — não gera saída pela metade.

Origem dos TTF (todos sob SIL Open Font License, textos em design-source/fonts/):
  Lato 1.104            google/fonts, ofl/lato (commit 90abd17) — é a versão
                        que o Google Fonts servia ao site; a 2.015 do branch
                        principal tem desenho e métricas ligeiramente outros.
  Playfair Display 1.203  estáticos Regular/SemiBold/Bold; o Italic é a
                        instância wght=400 de `PlayfairDisplay-Italic[wght].ttf`
                        (google/fonts, ofl/playfairdisplay), gerada com
                        fontTools.varLib.instancer.
"""

import hashlib
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(ROOT, "design-source", "fonts")
OUT_DIR = os.path.join(ROOT, "public", "fonts")
CSS_OUT = os.path.join(ROOT, "src", "fonts.css")
INDEX_HTML = os.path.join(ROOT, "index.html")


def fail(msg):
    sys.stderr.write(f"\nERRO: {msg}\n")
    sys.exit(1)


try:
    from fontTools import subset
    from fontTools.ttLib import TTFont
except ImportError:
    fail("fonttools não está instalado. Rode: pip install --user fonttools brotli")

try:
    import brotli  # noqa: F401  (o fontTools precisa dele para gravar woff2)
except ImportError:
    fail("o módulo `brotli` não está instalado, e sem ele não há como gerar "
         "woff2. Rode: pip install --user brotli")


# ---------------------------------------------------------------------------
# Faces publicadas — exatamente os pesos que o site usa (ver relatório no
# commit): Lato 300/400/700/900, Playfair Display 400/600/700 + itálico 400.
# ---------------------------------------------------------------------------
# (família CSS, arquivo fonte, peso, estilo, prefixo do arquivo, manter hinting)
#
# A Lato 1.104 vem com hinting TrueType e o Google a servia assim; mantemos,
# porque no Windows em monitor comum é o hinting que deixa o texto de 14–16 px
# nítido. A Playfair nunca teve hinting.
FACES = [
    ("Lato", "Lato-Light.ttf", 300, "normal", "lato-300", True),
    ("Lato", "Lato-Regular.ttf", 400, "normal", "lato-400", True),
    ("Lato", "Lato-Bold.ttf", 700, "normal", "lato-700", True),
    ("Lato", "Lato-Black.ttf", 900, "normal", "lato-900", True),
    ("Playfair Display", "PlayfairDisplay-Regular.ttf", 400, "normal", "playfair-display-400", False),
    ("Playfair Display", "PlayfairDisplay-Italic.ttf", 400, "italic", "playfair-display-400-italic", False),
    ("Playfair Display", "PlayfairDisplay-SemiBold.ttf", 600, "normal", "playfair-display-600", False),
    ("Playfair Display", "PlayfairDisplay-Bold.ttf", 700, "normal", "playfair-display-700", False),
]

# Face do <h1> do hero (font-serif, peso normal): é a única que merece
# <link rel="preload"> — as demais entram depois, sem competir com o LCP.
PRELOAD = "playfair-display-400-latin"

# Mesmos intervalos que o Google Fonts usa. O `latin` cobre todo o português
# (acentos, ç, º ª), aspas tipográficas, travessão, reticências, € e R$.
# O `latin-ext` só é baixado se a página tiver um caractere dele — num site em
# pt-BR, na prática nunca.
SUBSETS = [
    ("latin-ext",
     "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, "
     "U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, "
     "U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF"),
    ("latin",
     "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, "
     "U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, "
     "U+2212, U+2215, U+FEFF, U+FFFD"),
]

# Recursos OpenType preservados: kerning, acentos compostos, ligaduras e os
# algarismos (o index.css pede "lnum"/"tnum"). Versaletes e alternativas
# estilísticas ficam de fora — o site não usa e pesam no arquivo.
LAYOUT_FEATURES = [
    "kern", "mark", "mkmk", "ccmp", "locl", "liga", "rlig", "calt",
    "lnum", "onum", "pnum", "tnum", "frac", "numr", "dnom", "ordn",
]

# Caracteres que o site usa de fato e que não podem faltar em nenhuma face.
OBRIGATORIOS = (
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
    "áàâãéêíóôõúüçÁÀÂÃÉÊÍÓÔÕÚÜÇ"
    " .,;:!?()/-–—…“”‘’\"'ºª°$%&@+·•"
)

# ---------------------------------------------------------------------------
# Fontes de fallback
# ---------------------------------------------------------------------------
# Frequência relativa das letras no português (acentuadas somadas à letra
# base, que tem o mesmo avanço) mais o espaço. É o peso usado para calcular a
# largura média de um texto corrido em cada fonte.
FREQ_PT = {
    " ": 18.0,
    "a": 14.63, "e": 12.57, "o": 10.73, "s": 7.81, "r": 6.53, "i": 6.18,
    "n": 5.05, "d": 4.99, "m": 4.74, "u": 4.63, "t": 4.34, "c": 3.88,
    "l": 2.78, "p": 2.52, "v": 1.67, "g": 1.30, "h": 1.28, "q": 1.20,
    "b": 1.04, "f": 1.02, "z": 0.47, "j": 0.40, "x": 0.21, "k": 0.02,
    "w": 0.01, "y": 0.01,
}

# Largura média (em fração do em) das fontes de sistema, pela tabela acima.
# Arial/Georgia/Times não podem ser redistribuídas, então os números foram
# medidos uma vez, com `--medir`, em fontes livres de MÉTRICA IDÊNTICA:
#   Arial            -> Liberation Sans 2.x
#   Times New Roman  -> Liberation Serif 2.x
#   Georgia          -> Gelasio 1.008 (google/fonts, ofl/gelasio)
#   Roboto           -> Roboto 3.x (google/fonts) — sans padrão do Android
#   Noto Serif       -> Noto Serif 2.x (google/fonts) — serif padrão do Android
# Para refazer: python3 scripts/build-fonts.py --medir <arquivo.ttf>
FALLBACK_AVG = {
    "Arial": 0.4667,
    "Arial Bold": 0.5006,
    "Georgia": 0.4567,
    "Georgia Bold": 0.5336,
    "Georgia Italic": 0.468,
    "Times New Roman": 0.4142,
    "Times New Roman Bold": 0.4416,
    "Times New Roman Italic": 0.4204,
    "Roboto": 0.4671,
    "Noto Serif": 0.4977,
}

# (família CSS do fallback, peso, estilo, src local(), chave em FALLBACK_AVG,
#  prefixo da face web que ele substitui)
#
# Android não tem Arial nem Georgia: as famílias "... Android" pegam a Roboto e
# a Noto Serif do sistema. O navegador percorre a pilha e usa a primeira
# família cujo local() existir.
FALLBACKS = [
    ("Lato Fallback", 400, "normal", ['local("Arial")', 'local("ArialMT")'],
     "Arial", "lato-400"),
    ("Lato Fallback", 700, "normal", ['local("Arial Bold")', 'local("Arial-BoldMT")'],
     "Arial Bold", "lato-700"),
    ("Lato Fallback Android", 400, "normal", ['local("Roboto")', 'local("Roboto Regular")'],
     "Roboto", "lato-400"),
    ("Playfair Fallback", 400, "normal", ['local("Georgia")'],
     "Georgia", "playfair-display-400"),
    ("Playfair Fallback", 400, "italic", ['local("Georgia Italic")', 'local("Georgia-Italic")'],
     "Georgia Italic", "playfair-display-400-italic"),
    ("Playfair Fallback", 700, "normal", ['local("Georgia Bold")', 'local("Georgia-Bold")'],
     "Georgia Bold", "playfair-display-700"),
    ("Playfair Fallback Times", 400, "normal", ['local("Times New Roman")', 'local("TimesNewRomanPSMT")'],
     "Times New Roman", "playfair-display-400"),
    ("Playfair Fallback Times", 400, "italic",
     ['local("Times New Roman Italic")', 'local("TimesNewRomanPS-ItalicMT")'],
     "Times New Roman Italic", "playfair-display-400-italic"),
    ("Playfair Fallback Times", 700, "normal",
     ['local("Times New Roman Bold")', 'local("TimesNewRomanPS-BoldMT")'],
     "Times New Roman Bold", "playfair-display-700"),
    ("Playfair Fallback Android", 400, "normal", ['local("Noto Serif")', 'local("NotoSerif")'],
     "Noto Serif", "playfair-display-400"),
]


def parse_ranges(spec):
    cps = set()
    for part in spec.split(","):
        part = part.strip().upper().replace("U+", "")
        if not part:
            continue
        if "-" in part:
            a, b = part.split("-")
            cps.update(range(int(a, 16), int(b, 16) + 1))
        else:
            cps.add(int(part, 16))
    return cps


def avg_width(font):
    """Largura média ponderada de um texto em português, em fração do em."""
    cmap = font.getBestCmap()
    hmtx = font["hmtx"]
    upm = font["head"].unitsPerEm
    total = peso = 0.0
    for ch, w in FREQ_PT.items():
        glyph = cmap.get(ord(ch))
        if glyph is None:
            fail(f"a fonte não tem o caractere {ch!r}; não dá para medir a largura média")
        total += hmtx[glyph][0] / upm * w
        peso += w
    return total / peso


def vertical_metrics(font):
    """ascent, descent, lineGap em fração do em, como o navegador os lê."""
    upm = font["head"].unitsPerEm
    os2 = font["OS/2"]
    hhea = font["hhea"]
    if os2.fsSelection & (1 << 7):  # USE_TYPO_METRICS
        a, d, g = os2.sTypoAscender, os2.sTypoDescender, os2.sTypoLineGap
    else:
        a, d, g = hhea.ascent, hhea.descent, hhea.lineGap
    return a / upm, abs(d) / upm, g / upm


def build_subset(src_path, codepoints, hinting):
    font = TTFont(src_path, recalcTimestamp=False)
    presentes = sorted(cp for cp in codepoints if cp in font.getBestCmap())
    if not presentes:
        return None, 0
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = LAYOUT_FEATURES
    opts.hinting = hinting
    opts.desubroutinize = True
    opts.notdef_outline = True
    opts.glyph_names = False
    opts.legacy_kern = False
    opts.symbol_cmap = False
    opts.prune_unicode_ranges = True
    # 0–6: identificação; 13/14: licença OFL e sua URL (a licença pede que o
    # aviso acompanhe a fonte).
    opts.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
    opts.name_languages = [0x409]
    sub = subset.Subsetter(options=opts)
    sub.populate(unicodes=presentes)
    sub.subset(font)
    tmp = os.path.join(OUT_DIR, ".tmp.woff2")
    font.flavor = "woff2"
    font.save(tmp)
    with open(tmp, "rb") as fh:
        data = fh.read()
    os.remove(tmp)
    return data, len(presentes)


def pct(value):
    return f"{value * 100:.2f}%"


def stamp_preload(filename):
    """Se o index.html já tem o preload da fonte do hero, mantém o hash em dia.

    Não cria a tag — só atualiza o nome quando a fonte muda, para o preload
    nunca apontar para um arquivo que deixou de existir.
    """
    if not os.path.exists(INDEX_HTML):
        return
    with open(INDEX_HTML, encoding="utf-8") as fh:
        html = fh.read()
    novo, n = re.subn(
        rf'(href="/fonts/){re.escape(PRELOAD)}\.[0-9a-f]{{8}}\.woff2"',
        rf'\g<1>{filename}"', html)
    if n and novo != html:
        with open(INDEX_HTML, "w", encoding="utf-8") as fh:
            fh.write(novo)
        print(f"  index.html: preload atualizado para /fonts/{filename}")
    elif not n:
        print("  index.html: ainda sem <link rel=\"preload\" as=\"font\"> — adicione:")
        print(f'    <link rel="preload" as="font" type="font/woff2" '
              f'href="/fonts/{filename}" crossorigin />')


def medir(path):
    font = TTFont(path, fontNumber=0)
    nome = font["name"].getDebugName(4)
    print(f"{nome}: largura média = {avg_width(font):.4f} em")


def main():
    if len(sys.argv) >= 3 and sys.argv[1] == "--medir":
        for p in sys.argv[2:]:
            medir(p)
        return

    faltando = [f for _, f, *_ in FACES if not os.path.exists(os.path.join(SRC_DIR, f))]
    if faltando:
        fail("faltam fontes em design-source/fonts/: " + ", ".join(faltando))
    zerados = [k for k, v in FALLBACK_AVG.items() if not v]
    if zerados:
        fail("FALLBACK_AVG sem medida para: " + ", ".join(zerados))

    os.makedirs(OUT_DIR, exist_ok=True)
    print("Gerando fontes a partir de design-source/fonts/\n")

    css_faces = []
    gerados = set()
    metricas = {}
    preload_file = None
    total = 0

    for family, arquivo, peso, estilo, prefixo, hinting in FACES:
        src_path = os.path.join(SRC_DIR, arquivo)
        fonte = TTFont(src_path)
        cmap = fonte.getBestCmap()
        ausentes = [c for c in OBRIGATORIOS if ord(c) not in cmap]
        if ausentes:
            fail(f"{arquivo} não tem os caracteres: {' '.join(ausentes)}")
        metricas[prefixo] = (avg_width(fonte), *vertical_metrics(fonte))

        for nome_subset, faixa in SUBSETS:
            data, n = build_subset(src_path, parse_ranges(faixa), hinting)
            if data is None:
                continue
            digest = hashlib.sha256(data).hexdigest()[:8]
            filename = f"{prefixo}-{nome_subset}.{digest}.woff2"
            with open(os.path.join(OUT_DIR, filename), "wb") as fh:
                fh.write(data)
            gerados.add(filename)
            total += len(data)
            if f"{prefixo}-{nome_subset}" == PRELOAD:
                preload_file = filename
            print(f"  {filename:52s} {len(data):6d} bytes  ({n} caracteres)")
            css_faces.append(
                f"/* {family} {peso}{' itálico' if estilo == 'italic' else ''} — {nome_subset} */\n"
                "@font-face {\n"
                f"  font-family: \"{family}\";\n"
                f"  font-style: {estilo};\n"
                f"  font-weight: {peso};\n"
                "  font-display: swap;\n"
                f"  src: url(\"/fonts/{filename}\") format(\"woff2\");\n"
                f"  unicode-range: {faixa};\n"
                "}\n"
            )

    if preload_file is None:
        fail(f"a face de preload ({PRELOAD}) não foi gerada")

    # Remove woff2 de execuções anteriores (hash antigo) — a pasta é toda nossa.
    for nome in os.listdir(OUT_DIR):
        if nome.endswith(".woff2") and nome not in gerados:
            os.remove(os.path.join(OUT_DIR, nome))
            print(f"  removido (obsoleto): {nome}")

    css_fallbacks = []
    print("\nFallbacks com ajuste métrico:")
    for family, peso, estilo, srcs, chave, alvo in FALLBACKS:
        avg, asc, desc, gap = metricas[alvo]
        ajuste = avg / FALLBACK_AVG[chave]
        css_fallbacks.append(
            f"/* {chave} no lugar de {alvo} */\n"
            "@font-face {\n"
            f"  font-family: \"{family}\";\n"
            f"  font-style: {estilo};\n"
            f"  font-weight: {peso};\n"
            f"  src: {', '.join(srcs)};\n"
            f"  size-adjust: {pct(ajuste)};\n"
            f"  ascent-override: {pct(asc / ajuste)};\n"
            f"  descent-override: {pct(desc / ajuste)};\n"
            f"  line-gap-override: {pct(gap / ajuste)};\n"
            "}\n"
        )
        print(f"  {family:26s} {peso} {estilo:6s} {chave:24s} size-adjust {pct(ajuste)}")

    header = (
        "/*\n"
        " * GERADO POR scripts/build-fonts.py — não edite à mão.\n"
        " *\n"
        " * Lato e Playfair Display hospedadas no próprio site (antes vinham de\n"
        " * fonts.googleapis.com: uma conexão TLS a mais e um CSS bloqueante).\n"
        " * Cada woff2 tem hash no nome e pode ser servido com cache imutável.\n"
        " *\n"
        " * Pilhas esperadas em src/index.css:\n"
        " *   --font-sans:  \"Lato\", \"Lato Fallback\", \"Lato Fallback Android\", ...\n"
        " *   --font-serif: \"Playfair Display\", \"Playfair Fallback\",\n"
        " *                 \"Playfair Fallback Times\", \"Playfair Fallback Android\", ...\n"
        " */\n\n"
    )
    fallback_header = (
        "/*\n"
        " * Fallbacks com ajuste métrico. São fontes do aparelho redimensionadas\n"
        " * para ocupar o mesmo espaço da fonte definitiva: quando o woff2 chega,\n"
        " * o texto troca de desenho sem mudar de tamanho nem quebrar linha em\n"
        " * outro lugar (sem CLS). Se o local() não existir no aparelho, a família\n"
        " * é ignorada e o navegador segue para a próxima da pilha.\n"
        " */\n\n"
    )
    with open(CSS_OUT, "w", encoding="utf-8") as fh:
        fh.write(header + "\n".join(css_faces) + "\n" + fallback_header + "\n".join(css_fallbacks))

    print(f"\n  src/fonts.css: {len(css_faces)} faces + {len(css_fallbacks)} fallbacks")
    print(f"  total em public/fonts/: {total / 1024:.1f} KB em {len(gerados)} arquivos")
    stamp_preload(preload_file)


if __name__ == "__main__":
    main()
