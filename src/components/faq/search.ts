import Fuse from 'fuse.js';
import { FAQ_SYNONYMS } from '../../data/faqSynonyms';
import type { PublicFaqEntry } from './shape';
import type { HighlightSpec } from './text';

/**
 * Busca da central de perguntas (Fuse.js).
 *
 * Este módulo é carregado sob demanda — só quando o visitante toca no campo de
 * busca — para o Fuse não pesar no carregamento da página.
 *
 * Como funciona:
 *  1. Os dois lados são normalizados (minúsculas, sem acento, pontuação vira
 *     espaço): "carencia" encontra "carência" e "onix" encontra "Ônix".
 *  2. A frase digitada vira uma lista de CONCEITOS. Uma expressão conhecida
 *     ("quanto custa", "sala de velorio") é um conceito só; o resto, uma
 *     palavra por conceito, sem as palavras vazias ("de", "o", "posso"…).
 *  3. Cada conceito é procurado pelo Fuse de dois jeitos: o termo digitado, na
 *     pergunta, nas palavras-chave e na resposta (exato no início de palavra
 *     ou, a partir de 5 letras, com tolerância a erro de digitação); e os
 *     sinônimos de FAQ_SYNONYMS (caixão ↔ urna), só na pergunta e nas
 *     palavras-chave — sinônimo solto no meio de uma resposta traria ruído.
 *  4. Pesos: pergunta > palavras-chave > resposta. Termo digitado vale mais
 *     que sinônimo.
 *  5. Entram as perguntas que cobrem todos os conceitos; se nenhuma cobrir,
 *     relaxa um conceito por vez ("xyz carencia" ainda acha carência).
 *
 * As funções de texto (text.ts) chegam por parâmetro, e não por import: um
 * import de text.ts faria este pedaço depender do pedaço da página, e o
 * pré-carregamento do Vite pediria junto o CSS do site — que o build embute no
 * HTML e apaga de assets/. O import() falharia com 404. Só `import type` aqui.
 */

export interface TextTools {
  normalize: (s: string) => string;
  editDistance: (a: string, b: string, max: number) => number;
  maxErrors: (term: string) => number;
  threshold: number;
}

export interface SearchOutcome {
  /** ids das perguntas, da mais para a menos relevante */
  ids: string[];
  /** o que destacar nos textos */
  highlight: HighlightSpec;
}

export type SearchEngine = (query: string) => SearchOutcome;

interface Doc {
  q: string;
  k: string[];
  a: string;
}

interface Concept {
  literal: string;
  synonyms: string[];
}

const STOPWORDS = new Set(
  ('a o as os e de da do das dos um uma uns umas que para pra por com sem em no na nos nas ao aos ou se eu me meu minha meus minhas ' +
    'seu sua ter tem tenho ser sao esta estou como qual quais posso pode podem quero queria gostaria saber sobre isso esse essa ja nao sim')
    .split(' '),
);

/** " texto normalizado " — os espaços nas pontas permitem exigir início/fim de palavra. */
const makeSearchable = (normalize: TextTools['normalize']) => (s: string) => ` ${normalize(s).replace(/[^a-z0-9]+/g, ' ').trim()} `;

/** Operador de busca exata do Fuse, ancorado no início da palavra (palavras de 1–2 letras: palavra inteira). */
const exact = (term: string) => (term.length <= 2 ? `'" ${term} "` : `'" ${term}"`);

/** Expressões de várias palavras dos grupos de sinônimos, das mais longas para as mais curtas. */
const PHRASES = FAQ_SYNONYMS.flatMap((group) => group.filter((t) => t.includes(' ')).map((term) => ({ term, group }))).sort(
  (a, b) => b.term.length - a.term.length,
);

function synonymsOf(token: string, editDistance: TextTools['editDistance']): string[] {
  const out = new Set<string>();
  for (const group of FAQ_SYNONYMS) {
    const hit = group.some(
      (term) =>
        !term.includes(' ') &&
        (term === token ||
          (token.length >= 4 && term.startsWith(token)) ||
          (token.length >= 5 && editDistance(token, term, 1) <= 1)),
    );
    if (hit) for (const term of group) out.add(term);
  }
  out.delete(token);
  return [...out];
}

function parse(query: string, searchable: (s: string) => string, editDistance: TextTools['editDistance']): Concept[] {
  let rest = searchable(query.slice(0, 120));
  const concepts: Concept[] = [];

  for (const { term, group } of PHRASES) {
    const needle = ` ${term} `;
    if (!rest.includes(needle)) continue;
    concepts.push({ literal: term, synonyms: group.filter((t) => t !== term) });
    rest = rest.replace(needle, ' ');
  }

  const tokens = [...new Set(rest.split(' ').filter(Boolean))];
  const meaningful = tokens.filter((t) => !STOPWORDS.has(t));
  // Só palavras vazias ("como", "posso")? Melhor procurar por elas do que por nada.
  const use = meaningful.length || concepts.length ? meaningful : tokens;
  for (const token of use.slice(0, 8)) concepts.push({ literal: token, synonyms: synonymsOf(token, editDistance) });
  return concepts;
}

/** Quanto menor o score do Fuse, melhor; aqui vira "quanto maior, melhor". */
const relevance = (score: number | undefined) => -Math.log10(Math.max(score ?? 1, 1e-16));

export function createEngine(entries: readonly PublicFaqEntry[], tools: TextTools): SearchEngine {
  const { editDistance, maxErrors } = tools;
  const searchable = makeSearchable(tools.normalize);
  const docs: Doc[] = entries.map((e) => ({ q: searchable(e.question), k: e.keywords.map(searchable), a: searchable(e.answer) }));

  const options = {
    includeScore: true,
    useExtendedSearch: true,
    ignoreLocation: true,
    // Respostas longas não devem perder pontos só por serem longas.
    ignoreFieldNorm: true,
    threshold: tools.threshold,
    shouldSort: false,
  };
  const everywhere = new Fuse(docs, {
    ...options,
    keys: [
      { name: 'q', weight: 0.55 },
      { name: 'k', weight: 0.3 },
      { name: 'a', weight: 0.15 },
    ],
  });
  const titlesAndKeywords = new Fuse(docs, {
    ...options,
    keys: [
      { name: 'q', weight: 0.65 },
      { name: 'k', weight: 0.35 },
    ],
  });

  return (query) => {
    const concepts = parse(query, searchable, editDistance);
    const coverage = new Array<number>(docs.length).fill(0);
    const points = new Array<number>(docs.length).fill(0);
    const terms = new Set<string>();
    const fuzzy = new Set<string>();

    for (const { literal, synonyms } of concepts) {
      const single = !literal.includes(' ');
      const tolerant = single && maxErrors(literal) >= 1 && literal.length >= 5;
      terms.add(literal);
      if (tolerant) fuzzy.add(literal);

      const matched = new Set<number>();
      // Exato primeiro; o Fuse só tenta a forma tolerante (depois do "|") se a exata falhar.
      for (const hit of everywhere.search(tolerant ? `${exact(literal)} | ${literal}` : exact(literal))) {
        matched.add(hit.refIndex);
        points[hit.refIndex] += relevance(hit.score);
      }
      if (synonyms.length) {
        for (const term of synonyms) terms.add(term);
        for (const hit of titlesAndKeywords.search(synonyms.map(exact).join(' | '))) {
          matched.add(hit.refIndex);
          points[hit.refIndex] += relevance(hit.score) / 2;
        }
      }
      for (const index of matched) coverage[index]++;
    }

    let need = concepts.length;
    while (need > 1 && !coverage.some((c) => c >= need)) need--;

    const ids = docs
      .map((_, index) => index)
      .filter((index) => need > 0 && coverage[index] >= need)
      .sort((x, y) => coverage[y] - coverage[x] || points[y] - points[x] || x - y)
      .map((index) => entries[index].id);

    return { ids, highlight: { terms: [...terms], fuzzy: [...fuzzy] } };
  };
}
