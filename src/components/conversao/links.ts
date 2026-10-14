import type { ContextoWhatsApp, UnidadeId } from './whatsapp';

/**
 * Navegação do site: cabeçalho, menu do celular e rodapé leem daqui.
 *
 * O cabeçalho tem poucos itens de propósito; a lista completa de páginas fica
 * no rodapé, em colunas. Na home, os itens com `hash` rolam até a seção da
 * própria página (e acendem conforme a leitura); nas demais páginas levam à
 * página inteira do assunto.
 */

export const UNIT_PATHS: Record<UnidadeId, string> = {
  aparecida: '/funeraria-aparecida-de-goiania',
  catalao: '/funeraria-catalao',
  ipameri: '/funeraria-ipameri',
};

export const PLAN_PATHS: Record<'fenix' | 'ametista', string> = {
  fenix: '/planos/plano-fenix',
  ametista: '/planos/plano-ametista',
};

export const GUIA_PATH = '/o-que-fazer-quando-alguem-falece';

export interface HeaderLink {
  name: string;
  /** Página do assunto */
  path: string;
  /** Seção correspondente na home (âncora local) */
  hash?: string;
  /** Subpáginas mostradas num painel (desktop) e numa sublista (celular) */
  children?: readonly { name: string; path: string }[];
}

export const HEADER_LINKS: readonly HeaderLink[] = [
  { name: 'Planos', path: '/planos', hash: '#plans' },
  { name: 'Serviços', path: '/servicos' },
  {
    name: 'Unidades',
    path: '/#units',
    hash: '#units',
    children: [
      { name: 'Aparecida de Goiânia (Matriz)', path: UNIT_PATHS.aparecida },
      { name: 'Catalão', path: UNIT_PATHS.catalao },
      { name: 'Ipameri', path: UNIT_PATHS.ipameri },
    ],
  },
  { name: 'Dúvidas', path: '/perguntas-frequentes', hash: '#faq' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contato', path: '/contato', hash: '#contact' },
];

export interface FooterColumn {
  title: string;
  links: readonly { name: string; path: string }[];
}

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: 'Planos',
    links: [
      { name: 'Planos funerários', path: '/planos' },
      { name: 'Plano Fênix', path: PLAN_PATHS.fenix },
      { name: 'Plano Ametista', path: PLAN_PATHS.ametista },
      { name: 'Comparar os planos', path: '/planos/comparativo' },
      { name: 'Plano funerário em Goiânia', path: '/plano-funerario-goiania' },
      { name: 'Inscrição Digital', path: '/inscricao' },
    ],
  },
  {
    title: 'Serviços',
    links: [
      { name: 'Serviços funerários', path: '/servicos' },
      { name: 'Translado funerário', path: '/servicos/translado-funerario' },
      { name: 'Tanatopraxia', path: '/servicos/tanatopraxia' },
      { name: 'Sala de velório', path: '/servicos/sala-de-velorio' },
    ],
  },
  {
    title: 'Ajuda',
    links: [
      { name: 'O que fazer quando alguém falece', path: GUIA_PATH },
      { name: 'Perguntas frequentes', path: '/perguntas-frequentes' },
      { name: 'Blog', path: '/blog' },
      { name: 'Contato', path: '/contato' },
    ],
  },
];

/* ========== CONTEXTO DA PÁGINA ========== */

export interface ContextoDaPagina {
  contexto: ContextoWhatsApp;
  /** Presente nas páginas de unidade: o contato vai direto para ela */
  unidade?: UnidadeId;
}

/**
 * O que a barra fixa do celular deve oferecer em cada página: na página de uma
 * unidade, o plantão e o WhatsApp daquela unidade; na de um plano, a mensagem
 * já fala do plano; no guia de falecimento, a mensagem é de urgência.
 */
export function contextoDaRota(path: string): ContextoDaPagina {
  const unidade = (Object.keys(UNIT_PATHS) as UnidadeId[]).find((id) => UNIT_PATHS[id] === path);
  if (unidade) return { contexto: 'unidade', unidade };
  if (path === PLAN_PATHS.fenix) return { contexto: 'plano-fenix' };
  if (path === PLAN_PATHS.ametista) return { contexto: 'plano-ametista' };
  if (path === GUIA_PATH) return { contexto: 'urgencia' };
  return { contexto: 'geral' };
}
