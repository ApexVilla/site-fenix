/**
 * As categorias do Guia de Apoio às Famílias.
 *
 * Fonte única: o build valida o campo `category` de cada post contra esta
 * lista (src/blog/build/vite-plugin.ts) e as páginas /blog/categoria/<slug>
 * saem daqui. Arquivo só de dados, sem imports — é lido também pelo Node.
 */

export interface Category {
  /** Texto exato usado no front matter do post */
  name: string;
  /** /blog/categoria/<slug> */
  slug: string;
  /** Abertura da página da categoria e meta description (até 155 caracteres) */
  description: string;
}

export const CATEGORIES: readonly Category[] = [
  {
    name: 'Burocracia e documentos',
    slug: 'burocracia-e-documentos',
    description:
      'Declaração de óbito, certidão, cartório e os primeiros passos depois de um falecimento, explicados com calma e em linguagem simples.',
  },
  {
    name: 'Planejamento e planos',
    slug: 'planejamento-e-planos',
    description:
      'Como funciona um plano funerário, o que é carência e o que conferir no contrato antes de assinar. Informação clara para decidir sem pressa.',
  },
  {
    name: 'Luto e acolhimento',
    slug: 'luto-e-acolhimento',
    description:
      'Orientações acolhedoras para atravessar os primeiros dias de luto, cuidar de si e apoiar quem perdeu alguém querido.',
  },
  {
    name: 'Tradições e religiões',
    slug: 'tradicoes-e-religioes',
    description:
      'Costumes de velório e de despedida em diferentes religiões e tradições, para a família e os amigos saberem o que esperar.',
  },
  {
    name: 'Serviços funerários',
    slug: 'servicos-funerarios',
    description:
      'Velório, translado, tanatopraxia e custos de um funeral: como cada serviço funciona e o que perguntar à funerária antes de decidir.',
  },
];
