/**
 * Texto: normalização e localização dos trechos a destacar.
 *
 * Fica fora do módulo de busca (search.ts) porque o destaque é desenhado pela
 * página; a busca em si, com o Fuse.js, só é baixada quando o visitante usa o
 * campo.
 */

/** Minúsculas e sem acento: "Carência" → "carencia", "Ônix" → "onix". */
export const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

/** O que destacar: termos exatos (início de palavra ou expressão) e termos tolerantes a erro de digitação. */
export interface HighlightSpec {
  terms: readonly string[];
  fuzzy: readonly string[];
}

/** Fração de erros tolerada num termo — a mesma do Fuse (threshold) em search.ts. */
export const FUZZY_THRESHOLD = 0.2;
export const maxErrors = (term: string) => Math.floor(term.length * FUZZY_THRESHOLD);

/** Distância de edição, interrompida quando passa de `max` (devolve max + 1). */
export function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const value = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      row.push(value);
      if (value < best) best = value;
    }
    if (best > max) return max + 1;
    prev = row;
  }
  return prev[b.length];
}

/** "dependete" casa com "dependente" e "dependentes"; "traslado" com "translado". */
export function fuzzyWord(term: string, word: string): boolean {
  const max = maxErrors(term);
  if (max < 1 || word.length < 4) return false;
  return (
    editDistance(term, word, max) <= max ||
    (word.length > term.length &&
      (editDistance(term, word.slice(0, term.length), max) <= max ||
        editDistance(term, word.slice(0, term.length + 1), max) <= max))
  );
}

export type Range = readonly [start: number, end: number];

const WORD = /[a-z0-9]+/g;

/**
 * Trechos de `text` que casam com a busca, como intervalos [início, fim).
 * Os índices valem para o texto original: tirar o acento de um caractere
 * pré-composto não muda o comprimento.
 */
export function findRanges(text: string, spec: HighlightSpec): Range[] {
  const norm = normalize(text);
  if (norm.length !== text.length) return [];

  const words: { text: string; start: number; end: number }[] = [];
  for (const m of norm.matchAll(WORD)) words.push({ text: m[0], start: m.index, end: m.index + m[0].length });

  const phrases = spec.terms.map((t) => t.split(' '));
  const found: [number, number][] = [];

  for (let i = 0; i < words.length; i++) {
    for (const parts of phrases) {
      if (i + parts.length > words.length) continue;
      let ok = true;
      for (let j = 0; j < parts.length && ok; j++) {
        const word = words[i + j].text;
        const part = parts[j];
        const last = j === parts.length - 1;
        // A última palavra aceita prefixo ("dependente" marca "dependentes").
        ok = last && part.length >= 3 ? word.startsWith(part) : word === part;
      }
      if (ok) found.push([words[i].start, words[i + parts.length - 1].end]);
    }
    for (const term of spec.fuzzy) {
      if (fuzzyWord(term, words[i].text)) found.push([words[i].start, words[i].end]);
    }
  }

  found.sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [];
  for (const range of found) {
    const lastRange = merged[merged.length - 1];
    if (lastRange && range[0] <= lastRange[1]) lastRange[1] = Math.max(lastRange[1], range[1]);
    else merged.push([range[0], range[1]]);
  }
  return merged;
}

/**
 * Recorte curto da resposta em volta do primeiro trecho encontrado — é o que
 * aparece sob a pergunta enquanto o resultado está fechado.
 */
export function excerpt(text: string, spec: HighlightSpec, size = 130): string {
  const flat = text.replace(/\s+/g, ' ');
  if (flat.length <= size) return flat;
  const first = findRanges(flat, spec)[0];
  let start = first ? Math.max(0, first[0] - 40) : 0;
  if (start > 0) {
    const space = flat.indexOf(' ', start);
    start = space >= 0 && space < (first ? first[0] : size) ? space + 1 : start;
  }
  let end = Math.min(flat.length, start + size);
  if (end < flat.length) {
    const space = flat.lastIndexOf(' ', end);
    if (space > start + size / 2) end = space;
  }
  return (start > 0 ? '… ' : '') + flat.slice(start, end).replace(/[\s,;:—-]+$/, '') + (end < flat.length ? ' …' : '');
}
