import { FAQ_CATEGORIES, FAQ_ENTRIES } from '../../data/faqCentral';
import { PUBLIC_FAQ_CATEGORIES, PUBLIC_FAQ_ENTRIES } from './publicFaq';
import { toPublic, type PublicFaqCategory, type PublicFaqEntry } from './shape';

/**
 * Dados da central de perguntas, na forma que vai para o navegador.
 *
 * `faqCentral.ts` tem o campo `confirmar` (pendências internas). Para que ele
 * não entre no JavaScript publicado, o navegador recebe `publicFaq.ts`, uma
 * cópia gerada sem esse campo (gerar-public-faq.ts).
 *
 * `import.meta.env.SSR` e `.DEV` viram `false` no build do navegador: o trecho
 * abaixo é eliminado e, com ele, o import de faqCentral.ts. Não use
 * FAQ_ENTRIES fora dessas condições.
 *
 *  - no build (SSR): confere se a cópia está em dia e PARA o build se não estiver;
 *  - em desenvolvimento: lê a fonte direto, para a edição aparecer na hora.
 */
const live = import.meta.env.SSR || import.meta.env.DEV ? toPublic(FAQ_CATEGORIES, FAQ_ENTRIES) : null;

if (import.meta.env.SSR && live) {
  const generated = JSON.stringify({ categories: PUBLIC_FAQ_CATEGORIES, entries: PUBLIC_FAQ_ENTRIES });
  if (JSON.stringify(live) !== generated) {
    throw new Error(
      'src/components/faq/publicFaq.ts está desatualizado em relação a src/data/faqCentral.ts.\n' +
        'Rode: npx tsx src/components/faq/gerar-public-faq.ts',
    );
  }
}

export const CATEGORIES: readonly PublicFaqCategory[] = import.meta.env.DEV && live ? live.categories : PUBLIC_FAQ_CATEGORIES;
export const ENTRIES: readonly PublicFaqEntry[] = import.meta.env.DEV && live ? live.entries : PUBLIC_FAQ_ENTRIES;

export const CATEGORY_BY_ID: ReadonlyMap<string, PublicFaqCategory> = new Map(CATEGORIES.map((c) => [c.id, c]));
export const ENTRY_BY_ID: ReadonlyMap<string, PublicFaqEntry> = new Map(ENTRIES.map((e) => [e.id, e]));

export type { PublicFaqCategory, PublicFaqEntry };
