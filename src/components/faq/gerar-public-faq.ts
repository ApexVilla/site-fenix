/**
 * Gera `publicFaq.ts` a partir de `src/data/faqCentral.ts`, sem o campo
 * `confirmar`.
 *
 *   npx tsx src/components/faq/gerar-public-faq.ts
 *
 * Rode sempre que editar faqCentral.ts. Se esquecer, o build avisa e para
 * (ver data.ts) — a página nunca sai com texto desatualizado.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FAQ_CATEGORIES, FAQ_ENTRIES } from '../../data/faqCentral';
import { toPublic } from './shape';

const data = toPublic(FAQ_CATEGORIES, FAQ_ENTRIES);

// Conferências que evitam publicar uma central quebrada.
const problems: string[] = [];
const categoryIds = new Set(data.categories.map((c) => c.id));
const seen = new Set<string>();
for (const entry of data.entries) {
  if (!/^[a-z][a-z0-9-]*$/.test(entry.id)) problems.push(`id inválido para âncora: "${entry.id}"`);
  if (seen.has(entry.id)) problems.push(`id repetido: "${entry.id}"`);
  seen.add(entry.id);
  if (!categoryIds.has(entry.category)) problems.push(`categoria inexistente em "${entry.id}": "${entry.category}"`);
  if (/\{\{|CONFIRMAR/.test(entry.question + entry.answer)) problems.push(`marcador de pendência no texto de "${entry.id}"`);
}
if (problems.length) {
  console.error('faqCentral.ts tem problemas:\n- ' + problems.join('\n- '));
  process.exit(1);
}

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), 'publicFaq.ts');
const source = `/* ARQUIVO GERADO — não edite à mão.
   Fonte: src/data/faqCentral.ts (sem o campo \`confirmar\`, que nunca vai ao navegador).
   Para atualizar: npx tsx src/components/faq/gerar-public-faq.ts */
import type { PublicFaqCategory, PublicFaqEntry } from './shape';

export const PUBLIC_FAQ_CATEGORIES: PublicFaqCategory[] = ${JSON.stringify(data.categories, null, 2)};

export const PUBLIC_FAQ_ENTRIES: PublicFaqEntry[] = ${JSON.stringify(data.entries, null, 2)};
`;
fs.writeFileSync(file, source);
console.log(`publicFaq.ts: ${data.entries.length} perguntas em ${data.categories.length} categorias.`);
