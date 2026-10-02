#!/usr/bin/env python3
"""
Pipeline de imagens da Fênix Funerária.

Lê as artes originais de `design-source/masters/` e gera, dentro de `public/`,
todos os derivados que o site consome: fotos responsivas (AVIF + WebP + JPEG),
logotipo, conjunto completo de favicons/ícones PWA e a imagem de
compartilhamento social (Open Graph).

Também escreve `src/imagePlaceholders.ts` com miniaturas em base64 usadas
para o efeito de blur-up enquanto a foto real carrega.

Uso:  python3 scripts/build-images.py

Dependências: Pillow com suporte a WebP e a AVIF. No Pillow anterior ao 11.3 o
AVIF vem do pacote `pillow-avif-plugin` (`pip install --user pillow-avif-plugin`).
Sem um codificador AVIF o script para com erro antes de gravar qualquer coisa —
não gera um conjunto incompleto em silêncio.

Para trocar logo/favicon: substitua os arquivos em design-source/masters/
e rode o script de novo. Nada mais precisa ser alterado no código.
"""

import base64
import hashlib
import io
import json
import os
import re
import sys

try:
    from PIL import Image, ImageDraw, ImageFilter, ImageFont, features
except ImportError:
    sys.exit("\nERRO: Pillow não está instalado. Rode: pip install --user pillow pillow-avif-plugin")

try:  # Pillow < 11.3 não codifica AVIF sozinho; o plugin registra o formato.
    import pillow_avif  # noqa: F401
except ImportError:
    pass


def check_dependencies():
    """Para tudo, com mensagem clara, se faltar um codificador.

    O <picture> do site lista AVIF, WebP e JPEG. Se um deles não fosse gerado,
    o catálogo apontaria para arquivos que não existem e a foto sumiria justo
    nos navegadores mais novos — por isso a checagem vem antes de qualquer
    gravação.
    """
    faltando = []
    if ".avif" not in Image.registered_extensions():
        faltando.append(
            "AVIF — rode: pip install --user pillow-avif-plugin "
            "(ou atualize o Pillow para 11.3+, que já traz AVIF)"
        )
    if not features.check("webp"):
        faltando.append("WebP — este Pillow foi compilado sem libwebp; reinstale o Pillow")
    if not features.check("jpg"):
        faltando.append("JPEG — este Pillow foi compilado sem libjpeg; reinstale o Pillow")
    if faltando:
        sys.exit("\nERRO: faltam codificadores de imagem:\n  - " + "\n  - ".join(faltando)
                 + "\nNenhum arquivo foi gerado.")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MASTERS = os.path.join(ROOT, "design-source", "masters")
FONTS = os.path.join(ROOT, "design-source", "fonts")
PUBLIC = os.path.join(ROOT, "public")

# Paleta da marca (espelha os tokens de src/index.css)
NAVY_DEEP = (10, 31, 61)
NAVY = (15, 45, 84)
PRIMARY = (27, 79, 138)
GOLD = (201, 169, 110)
GOLD_LIGHT = (212, 185, 127)

# ---------------------------------------------------------------------------
# Fotos: cada master vira AVIF + WebP + JPEG em várias larguras (srcset)
# ---------------------------------------------------------------------------
# As larguras seguem o espaço que a foto ocupa de verdade na tela (CSS px) vezes
# a densidade do aparelho — não um número redondo qualquer:
#
#   cards de diferenciais e unidades   até ~384 px de largura no desktop e
#                                      ~372 px no celular
#       400 -> desktop 1x        600 -> celular 1,5x / tablet em 2 colunas
#       750 -> celular 2x e 3x, desktop 2x. O Lighthouse mobile pede 412 px x
#              1,75 = 721 px: com 750 ele recebe o arquivo certo; com 720 o
#              navegador pularia para o próximo, maior.
#   foto "family"   568 px no desktop; no celular a caixa tem 500 px de altura
#                   e a foto quadrada é escalada pela altura (500 px)
#       500 / 750 / 1024 (1024 = tamanho do master, para desktop 2x)
#   hero            100vw, master quadrado de 1024 px
#       640 / 1024 para telas largas, mais o recorte retrato abaixo
#
# Nenhuma largura passa do tamanho do master (não se amplia imagem). A maior
# largura de cada foto sai sem sufixo (`/unidades/catalao.jpg`): é o endereço
# citado no JSON-LD, no sitemap e no preload, e precisa continuar estável.
#
# nome de saída -> (arquivo master, larguras, proporção de corte ou None)
CARD = [400, 600, 750]
PHOTOS = {
    "assets/hero-bg":      ("assets/hero-bg.png",      [640, 1024], None),
    "assets/family":       ("assets/family.png",       [500, 750, 1024], None),
    "assets/diff_24h":     ("assets/diff_24h.png",     CARD, None),
    "assets/diff_plans":   ("assets/diff_plans.png",   CARD, None),
    "assets/diff_religions": ("assets/diff_religions.png", CARD, None),
    "assets/diff_support": ("assets/diff_support.png", CARD, None),
    "assets/diff_coverage": ("assets/diff_coverage.png", CARD, None),
    "assets/diff_dignity": ("assets/diff_dignity.png", CARD, None),
    "unidades/aparecida-1": ("aparecida.png",          CARD, 4 / 3),
    "unidades/aparecida-2": ("aparecida 2.png",        CARD, 4 / 3),
    "unidades/catalao":    ("assets/catalao.jpeg",     CARD, 4 / 3),
    "unidades/ipameri":    ("unidades-ipameri",        CARD, 4 / 3),
}

# Direção de arte: recorte retrato para telas em pé.
#
# O fundo do hero é um master QUADRADO exibido com object-cover numa caixa bem
# mais alta que larga no celular: o navegador baixava os 1024 px de largura
# para mostrar só a faixa central. O recorte 9:16 guarda exatamente essa faixa
# (centro do master, altura inteira — o sol e os raios continuam atrás do
# título) com pouco mais da metade dos pixels. Como a altura é a mesma do
# master, o que aparece na tela é idêntico ao que aparecia antes.
#
# `media` precisa ser repetido, igual, no <link rel="preload"> do <head>.
# 2/3 deixa de fora tablets em pé (3:4), que ainda mostram mais que a faixa.
#
# nome de saída -> (proporção, larguras, media query)
PORTRAIT = {
    "assets/hero-bg": (9 / 16, [432, 576], "(max-aspect-ratio: 2/3)"),
}

# Qualidades escolhidas comparando, lado a lado e ampliado 2x, cada formato com
# o master reduzido: é o ponto mais baixo em que ainda não aparece artefato
# (blocos, halos em borda, pele "lavada"). O JPEG só é entregue a navegadores
# sem AVIF nem WebP — hoje, praticamente nenhum.
AVIF_Q = 52
AVIF_SPEED = 3   # 0 = mais lento/menor, 10 = mais rápido; 3 rende ~5% a menos que o padrão
WEBP_Q = 75
JPEG_Q = 78

FORMATS = ("avif", "webp", "jpg")


def load_master(name):
    """Abre um master. `unidades-ipameri` cobre o arquivo com nome irregular."""
    if name == "unidades-ipameri":
        name = "ipameri.png"
    path = os.path.join(MASTERS, name)
    return Image.open(path)


def trim_alpha(img, pad_ratio=0.0):
    """Recorta a moldura transparente ao redor da arte."""
    if img.mode != "RGBA":
        return img
    bbox = img.getchannel("A").getbbox()
    if not bbox:
        return img
    img = img.crop(bbox)
    if pad_ratio:
        pad = int(max(img.size) * pad_ratio)
        canvas = Image.new("RGBA", (img.width + pad * 2, img.height + pad * 2), (0, 0, 0, 0))
        canvas.paste(img, (pad, pad))
        img = canvas
    return img


def crop_to_ratio(img, ratio):
    """Corta pelo centro até atingir a proporção pedida."""
    w, h = img.size
    if w / h > ratio:
        new_w = int(h * ratio)
        left = (w - new_w) // 2
        return img.crop((left, 0, left + new_w, h))
    new_h = int(w / ratio)
    top = (h - new_h) // 2
    return img.crop((0, top, w, top + new_h))


def lqip(img):
    """Miniatura desfocada em base64 para o efeito blur-up."""
    tiny = img.convert("RGB").resize((20, max(1, round(20 * img.height / img.width))), Image.LANCZOS)
    tiny = tiny.filter(ImageFilter.GaussianBlur(0.6))
    buf = io.BytesIO()
    tiny.save(buf, "WEBP", quality=45)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()


def save_formats(img, base):
    """Grava a mesma imagem em AVIF, WebP e JPEG. Devolve {formato: bytes}."""
    img.save(base + ".avif", "AVIF", quality=AVIF_Q, speed=AVIF_SPEED)
    img.save(base + ".webp", "WEBP", quality=WEBP_Q, method=6)
    img.save(base + ".jpg", "JPEG", quality=JPEG_Q, optimize=True, progressive=True)
    sizes = {}
    for fmt in FORMATS:
        path = f"{base}.{fmt}"
        if not os.path.exists(path) or os.path.getsize(path) == 0:
            sys.exit(f"\nERRO: {os.path.relpath(path, ROOT)} não foi gravado. Geração interrompida.")
        sizes[fmt] = os.path.getsize(path)
    return sizes


def build_variant(src, out_name, widths, generated, report):
    """Gera todas as larguras de um enquadramento e devolve seus metadados."""
    widths = sorted({min(w, src.width) for w in widths})
    widest = widths[-1]
    for w in widths:
        h = round(src.height * w / src.width)
        resized = src.resize((w, h), Image.LANCZOS)
        suffix = "" if w == widest else f"-{w}"
        base = os.path.join(PUBLIC, out_name + suffix)
        sizes = save_formats(resized, base)
        generated.update(f"{base}.{fmt}" for fmt in FORMATS)
        report.append((out_name + suffix, w, h, sizes))
    return {
        "src": f"/{out_name}.jpg",
        "webp": f"/{out_name}.webp",
        "avif": f"/{out_name}.avif",
        "widths": widths,
        "width": widest,
        "height": round(src.height * widest / src.width),
    }


def remove_stale(generated):
    """Apaga derivados de execuções anteriores que saíram do catálogo.

    Só toca em arquivos com o nome de uma foto conhecida (`<foto>-<largura>.ext`
    ou `<foto>-portrait...`); qualquer outra coisa que alguém tenha posto na
    pasta fica onde está.
    """
    removed = []
    for out_name in PHOTOS:
        folder = os.path.join(PUBLIC, os.path.dirname(out_name))
        stem = re.escape(os.path.basename(out_name))
        pattern = re.compile(rf"^{stem}(-portrait)?(-\d+)?\.(avif|webp|jpe?g)$")
        for filename in os.listdir(folder):
            path = os.path.join(folder, filename)
            if pattern.match(filename) and path not in generated:
                os.remove(path)
                removed.append(os.path.relpath(path, PUBLIC))
    return removed


def build_photos():
    placeholders = {}
    generated = set()
    report = []
    for out_name, (master, widths, ratio) in PHOTOS.items():
        full = load_master(master).convert("RGB")
        src = crop_to_ratio(full, ratio) if ratio else full

        os.makedirs(os.path.join(PUBLIC, os.path.dirname(out_name)), exist_ok=True)

        meta = build_variant(src, out_name, widths, generated, report)
        meta["lqip"] = lqip(src)

        if out_name in PORTRAIT:
            p_ratio, p_widths, media = PORTRAIT[out_name]
            portrait = build_variant(
                crop_to_ratio(full, p_ratio), out_name + "-portrait", p_widths, generated, report
            )
            portrait["media"] = media
            meta["portrait"] = portrait

        placeholders[out_name] = meta
        extra = f" + retrato {meta['portrait']['widths']}" if "portrait" in meta else ""
        print(f"  foto  {out_name:24s} {meta['widths']}{extra}")

    removed = remove_stale(generated)
    if removed:
        print(f"\n  removidos {len(removed)} derivados antigos: " + ", ".join(sorted(removed)))

    print(f"\n  {'arquivo':34s} {'px':>10s} {'avif':>8s} {'webp':>8s} {'jpg':>8s}")
    for name, w, h, sizes in report:
        cols = " ".join(f"{sizes[fmt] / 1024:7.1f}K" for fmt in FORMATS)
        print(f"  {name:34s} {f'{w}x{h}':>10s} {cols}")
    total = sum(sum(sizes.values()) for *_, sizes in report)
    return placeholders, total


# ---------------------------------------------------------------------------
# Logotipo
# ---------------------------------------------------------------------------

def build_logo():
    """O logotipo do site é o mesmo selo circular do ícone: é a marca oficial em
    uso pela funerária e traz o slogan. O lockup horizontal antigo continua em
    design-source/masters/logo.png, mas tinha o 'F' sobreposto à palavra FÊNIX."""
    upload = os.path.join(MASTERS, "icon-master.jpeg")
    if os.path.exists(upload):
        src = circular_mask(Image.open(upload))
    else:
        src = trim_alpha(Image.open(os.path.join(MASTERS, "logo.png")).convert("RGBA"))
    out = {}
    for w in (280, 560):
        h = round(src.height * w / src.width)
        resized = src.resize((w, h), Image.LANCZOS)
        suffix = "" if w == 560 else f"-{w}"
        # O WebP é o que praticamente todo mundo recebe; o PNG é só o fallback
        # de navegadores antigos, então vai quantizado para não pesar 350 KB.
        resized.quantize(colors=256, method=Image.FASTOCTREE).save(
            os.path.join(PUBLIC, f"logo{suffix}.png"), "PNG", optimize=True
        )
        resized.save(os.path.join(PUBLIC, f"logo{suffix}.webp"), "WEBP", quality=88, method=6)
        out[w] = (w, h)
    print(f"  logo  {out[560][0]}x{out[560][1]} (png + webp, 2 larguras)")
    return out[560]


# ---------------------------------------------------------------------------
# Favicons e ícones PWA
# ---------------------------------------------------------------------------

def square_icon(img, size, background=None, inset=0.0):
    """Centraliza a arte num quadrado, com fundo opcional e margem de segurança."""
    art = img.copy()
    box = int(size * (1 - inset * 2))
    art.thumbnail((box, box), Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0) if background is None else background)
    canvas.paste(art, ((size - art.width) // 2, (size - art.height) // 2), art)
    return canvas


def circular_mask(img):
    """Recorta o selo em círculo, para que a aba do navegador não mostre um
    quadrado com o fundo de céu da arte original."""
    side = min(img.size)
    img = crop_to_ratio(img, 1.0).resize((side, side), Image.LANCZOS).convert("RGBA")
    # Máscara com 4x de supersampling para a borda sair sem serrilhado
    mask = Image.new("L", (side * 4, side * 4), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, side * 4 - 1, side * 4 - 1), fill=255)
    img.putalpha(mask.resize((side, side), Image.LANCZOS))
    return img


def build_icons():
    # O selo circular enviado pela funerária é o master oficial do ícone.
    upload = os.path.join(MASTERS, "icon-master.jpeg")
    if os.path.exists(upload):
        src = circular_mask(Image.open(upload))
    else:
        src = trim_alpha(Image.open(os.path.join(MASTERS, "favicon.png")).convert("RGBA"))

    # Favicon multi-resolução (.ico) — ainda é o que o Google usa nos resultados
    ico_sizes = [16, 32, 48, 64]
    square_icon(src, 256).save(
        os.path.join(PUBLIC, "favicon.ico"), "ICO",
        sizes=[(s, s) for s in ico_sizes],
    )

    def salvar_png(img, nome):
        """Quantiza para paleta antes de gravar: o selo tem poucas cores reais
        e em RGBA cheio um ícone de 512px passava de 300 KB à toa."""
        img.quantize(colors=256, method=Image.FASTOCTREE).save(
            os.path.join(PUBLIC, nome), "PNG", optimize=True
        )

    salvar_png(square_icon(src, 32), "favicon-32x32.png")
    salvar_png(square_icon(src, 16), "favicon-16x16.png")
    salvar_png(square_icon(src, 192), "icon-192.png")
    salvar_png(square_icon(src, 512), "icon-512.png")

    # Apple não respeita transparência: fundo branco, que combina com o
    # anel externo do selo e mantém o contraste do azul da marca.
    white = (255, 255, 255, 255)
    square_icon(src, 180, background=white, inset=0.06).convert("RGB").save(
        os.path.join(PUBLIC, "apple-touch-icon.png"), "PNG", optimize=True
    )
    # Maskable: 20% de zona segura para o recorte do Android
    square_icon(src, 512, background=white, inset=0.20).convert("RGB").save(
        os.path.join(PUBLIC, "icon-maskable-512.png"), "PNG", optimize=True
    )
    print("  ícone favicon.ico + 16/32/180/192/512 + maskable")


# ---------------------------------------------------------------------------
# Imagem de compartilhamento (Open Graph / WhatsApp / Facebook)
# ---------------------------------------------------------------------------

def font(name, size):
    return ImageFont.truetype(os.path.join(FONTS, name), size)


def build_og_image():
    W, H = 1200, 630
    card = Image.new("RGB", (W, H), NAVY_DEEP)

    # Gradiente diagonal navy profundo -> azul da marca
    grad = Image.new("RGB", (W, H))
    px = grad.load()
    for y in range(H):
        for x in range(0, W, 4):
            t = (x / W) * 0.55 + (1 - y / H) * 0.45
            px_color = tuple(
                round(NAVY_DEEP[i] + (PRIMARY[i] - NAVY_DEEP[i]) * (t ** 1.4)) for i in range(3)
            )
            for dx in range(4):
                if x + dx < W:
                    px[x + dx, y] = px_color
    card = grad.filter(ImageFilter.GaussianBlur(2))

    # Brilho suave atrás do logotipo
    glow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(glow).ellipse((W - 620, -180, W + 120, 420), fill=90)
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    card = Image.composite(Image.new("RGB", (W, H), (60, 120, 200)), card, glow)

    draw = ImageDraw.Draw(card, "RGBA")

    # Moldura fina dourada
    draw.rectangle((28, 28, W - 29, H - 29), outline=GOLD + (70,), width=1)

    # Logotipo à direita
    upload = os.path.join(MASTERS, "icon-master.jpeg")
    logo = (circular_mask(Image.open(upload)) if os.path.exists(upload)
            else trim_alpha(Image.open(os.path.join(MASTERS, "logo.png")).convert("RGBA")))
    logo.thumbnail((300, 300), Image.LANCZOS)
    card.paste(logo, (W - logo.width - 96, (H - logo.height) // 2 - 20), logo)

    x = 82
    # Etiqueta superior
    draw.text((x, 96), "F U N E R Á R I A   ·   G O I Á S", font=font("Lato-Black.ttf", 19),
              fill=GOLD_LIGHT + (255,))

    # Manchete em Playfair, igual ao site
    draw.text((x, 146), "Planos funerários", font=font("PlayfairDisplay-Bold.ttf", 68), fill=(255, 255, 255))
    draw.text((x, 226), "com dignidade e", font=font("PlayfairDisplay-Bold.ttf", 68), fill=(255, 255, 255))
    draw.text((x, 306), "respeito.", font=font("PlayfairDisplay-Bold.ttf", 68), fill=GOLD_LIGHT)

    # Linha divisória
    draw.line((x, 412, x + 96, 412), fill=GOLD + (220,), width=3)

    draw.text((x, 442), "Atendimento humanizado 24 horas · Todas as religiões",
              font=font("Lato-Regular.ttf", 25), fill=(226, 236, 248))
    draw.text((x, 480), "Aparecida de Goiânia  ·  Catalão  ·  Ipameri",
              font=font("Lato-Regular.ttf", 25), fill=(178, 200, 226))

    # Rodapé com dados reais de contato
    draw.line((x, 534, W - 82, 534), fill=(255, 255, 255, 38), width=1)
    draw.text((x, 556), "fenixfuneraria.com", font=font("Lato-Bold.ttf", 25), fill=(255, 255, 255))
    phone = "(62) 3283-0202"
    pf = font("Lato-Bold.ttf", 25)
    draw.text((W - 82 - draw.textlength(phone, font=pf), 556), phone, font=pf, fill=GOLD_LIGHT)

    # Só JPEG: o PNG do mesmo cartão pesava o dobro e nenhuma rede social
    # referenciada no index.html o utiliza.
    card.save(os.path.join(PUBLIC, "og-image.jpg"), "JPEG", quality=88, optimize=True, progressive=True)
    print(f"  social og-image.jpg {W}x{H}")


# ---------------------------------------------------------------------------

def asset_version():
    """Impressão digital dos arquivos de marca.

    Logotipo e favicons têm nome fixo (`logo.png`, `favicon.ico`, ...) e o nginx
    os serve com cache de 30 dias. Sem uma marca de versão na URL, trocar a
    identidade visual não chega a quem já visitou o site: o navegador continua
    entregando o arquivo antigo por semanas, e a pessoa jura que "voltou a logo
    velha". O hash resolve isso porque muda a URL sempre que a arte muda — e só
    quando ela muda, preservando o cache no resto do tempo.
    """
    h = hashlib.sha1()
    for nome in ("logo.png", "logo-280.png", "favicon.ico", "icon-512.png"):
        with open(os.path.join(PUBLIC, nome), "rb") as fh:
            h.update(fh.read())
    return h.hexdigest()[:8]


# Só os arquivos de marca, que vivem na raiz de public/ — daí o `[^"/]`, que
# impede o casamento com qualquer coisa em subpasta. As fotos (assets/, unidades/)
# precisam ficar de fora: o preload do hero aponta para /assets/hero-bg.webp sem
# versão, e carimbar só o preload faria o navegador baixar o LCP duas vezes.
_MARCA = r"[^\"/]+?\.(?:ico|png|webp)"
_VERSAO_ANTIGA = r"(?:\?v=[0-9a-f]+)?"


def stamp_version(version):
    """Carimba `?v=<hash>` nas referências de logotipo e ícones."""
    alvos = [
        # No index.html só os `href=` de <link rel="icon|apple-touch-icon">.
        # De propósito não toca nas URLs absolutas do JSON-LD nem no og:image:
        # o Facebook e o Google indexam por URL, e trocá-la a cada build
        # descartaria o cache social já aquecido.
        (os.path.join(ROOT, "index.html"), rf'(href="/{_MARCA}){_VERSAO_ANTIGA}"'),
        (os.path.join(PUBLIC, "site.webmanifest"), rf'("src": "/{_MARCA}){_VERSAO_ANTIGA}"'),
    ]
    for caminho, padrao in alvos:
        with open(caminho, encoding="utf-8") as fh:
            texto = fh.read()
        novo, trocas = re.subn(padrao, rf'\1?v={version}"', texto)
        if novo != texto:
            with open(caminho, "w", encoding="utf-8") as fh:
                fh.write(novo)
        print(f"  {os.path.relpath(caminho, ROOT)}: {trocas} referência(s) marcadas")


def write_placeholders(placeholders, logo_size, version):
    lines = [
        "// GERADO POR scripts/build-images.py — não edite à mão.",
        "// Metadados das imagens: dimensões (evitam layout shift/CLS),",
        "// srcset responsivo (AVIF, WebP e JPEG), recorte retrato quando houver",
        "// e miniatura base64 para o blur-up.",
        "",
        "/** Um enquadramento da foto, nos três formatos e em várias larguras. */",
        "export type ImageVariant = {",
        "  /** JPEG da maior largura — fallback universal e URL citada em SEO */",
        "  src: string;",
        "  webp: string;",
        "  avif: string;",
        "  /** Larguras geradas, iguais para os três formatos. A maior não leva sufixo. */",
        "  widths: readonly number[];",
        "  width: number;",
        "  height: number;",
        "};",
        "",
        "export type ImageAsset = ImageVariant & {",
        "  lqip: string;",
        "  /** Recorte retrato (direção de arte) servido quando `media` casa */",
        "  portrait?: ImageVariant & { media: string };",
        "};",
        "",
        "export const IMAGES = {",
    ]
    for key, meta in placeholders.items():
        lines.append(f"  '{key}': {json.dumps(meta, ensure_ascii=False)},")
    lines.append("} as const satisfies Record<string, ImageAsset>;")
    lines.append("")
    lines.append(f"export const LOGO = {{ width: {logo_size[0]}, height: {logo_size[1]} }};")
    lines.append("")
    lines.append("// Some na URL do logotipo (`/logo.png?v=...`) para furar o cache de 30")
    lines.append("// dias quando a arte muda. Nome de arquivo fixo + cache longo, sem isto,")
    lines.append("// mantém o logotipo antigo na tela de quem já visitou o site.")
    lines.append(f"export const ASSET_VERSION = '{version}';")
    lines.append("")
    with open(os.path.join(ROOT, "src", "imagePlaceholders.ts"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))


def main():
    check_dependencies()
    print("Gerando imagens a partir de design-source/masters/\n")
    placeholders, photo_bytes = build_photos()
    logo_size = build_logo()
    build_icons()
    build_og_image()

    print("\nMarcando a versão da identidade visual:")
    version = asset_version()
    stamp_version(version)
    write_placeholders(placeholders, logo_size, version)
    print(f"  versão: {version}")

    total = sum(
        os.path.getsize(os.path.join(dp, f))
        for dp, _, fs in os.walk(PUBLIC) for f in fs
    )
    print(f"\nTotal de public/: {total / 1024 / 1024:.2f} MB")


if __name__ == "__main__":
    main()
