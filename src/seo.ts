import { useEffect } from 'react';

/**
 * SEO das rotas.
 *
 * O site é uma SPA: a navegação troca a view sem recarregar a página, então as
 * meta tags estáticas do index.html continuariam descrevendo a home em todas as
 * rotas. Este módulo reescreve título, descrição, canonical e Open Graph a cada
 * mudança de view — é o que permite ao Google indexar /inscricao, /terms etc.
 * como páginas distintas, sem conteúdo duplicado.
 */

export const SITE_URL = 'https://fenixfuneraria.com';
export const SITE_NAME = 'Fênix Funerária';
export const PHONE = '(62) 3283-0202';
export const PHONE_E164 = '+556232830202';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export type ViewKey = 'home' | 'registration' | 'privacy' | 'terms' | 'deletion';

interface RouteMeta {
  path: string;
  title: string;
  description: string;
  /** Rótulo usado na trilha de navegação (BreadcrumbList) */
  breadcrumb?: string;
  /** Páginas utilitárias não precisam disputar ranking */
  noindex?: boolean;
}

export const ROUTES: Record<ViewKey, RouteMeta> = {
  home: {
    path: '/',
    title: 'Plano Funerário em Goiás a partir de R$ 53/mês | Fênix Funerária 24h',
    description:
      'Plano funerário para toda a família a partir de R$ 53/mês, com até 7 dependentes, translado, sala de velório e atendimento 24 horas. Unidades em Aparecida de Goiânia, Catalão e Ipameri. Mais de 20 anos cuidando de famílias goianas.',
  },
  registration: {
    path: '/inscricao',
    title: 'Inscrição Digital do Plano Funerário | Fênix Funerária',
    description:
      'Faça a adesão ao plano funerário Fênix ou Ônix pela internet, em poucos minutos. Preencha os dados do titular e dos dependentes e finalize direto pelo WhatsApp, sem sair de casa.',
    breadcrumb: 'Inscrição Digital',
  },
  privacy: {
    path: '/privacidad',
    title: 'Política de Privacidade | Fênix Funerária',
    description:
      'Como a Fênix Funerária coleta, usa, armazena e protege os dados pessoais dos titulares e dependentes dos planos funerários, no site e no aplicativo Fênix Cliente, em conformidade com a LGPD.',
    breadcrumb: 'Política de Privacidade',
  },
  terms: {
    path: '/terms',
    title: 'Termos de Uso | Fênix Funerária',
    description:
      'Termos e condições de uso do site, do aplicativo Fênix Cliente e dos serviços digitais da Fênix Funerária, incluindo a contratação de planos funerários pela inscrição digital.',
    breadcrumb: 'Termos de Uso',
  },
  deletion: {
    path: '/exclusao',
    title: 'Exclusão de Dados Pessoais | Fênix Funerária',
    description:
      'Solicite a exclusão dos seus dados pessoais e da sua conta do aplicativo Fênix Cliente nos sistemas da Fênix Funerária, conforme os direitos garantidos pela Lei Geral de Proteção de Dados (LGPD).',
    breadcrumb: 'Exclusão de Dados',
    noindex: true,
  },
};

/** Cria a tag se ainda não existir e atualiza o valor. */
function setMeta(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector(selector) as HTMLElement | null;
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function metaTag(kind: 'name' | 'property', key: string) {
  return () => {
    const el = document.createElement('meta');
    el.setAttribute(kind, key);
    return el;
  };
}

const BREADCRUMB_ID = 'seo-breadcrumb';

function setBreadcrumb(meta: RouteMeta) {
  document.getElementById(BREADCRUMB_ID)?.remove();
  if (!meta.breadcrumb) return;

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = BREADCRUMB_ID;
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: meta.breadcrumb, item: SITE_URL + meta.path },
    ],
  });
  document.head.appendChild(script);
}

export function applySeo(view: ViewKey) {
  const meta = ROUTES[view];
  const url = SITE_URL + meta.path;

  document.title = meta.title;

  setMeta('meta[name="description"]', metaTag('name', 'description'), 'content', meta.description);
  setMeta(
    'meta[name="robots"]',
    metaTag('name', 'robots'),
    'content',
    meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1',
  );

  setMeta(
    'link[rel="canonical"]',
    () => {
      const el = document.createElement('link');
      el.setAttribute('rel', 'canonical');
      return el;
    },
    'href',
    url,
  );

  setMeta('meta[property="og:title"]', metaTag('property', 'og:title'), 'content', meta.title);
  setMeta('meta[property="og:description"]', metaTag('property', 'og:description'), 'content', meta.description);
  setMeta('meta[property="og:url"]', metaTag('property', 'og:url'), 'content', url);
  setMeta('meta[name="twitter:title"]', metaTag('name', 'twitter:title'), 'content', meta.title);
  setMeta('meta[name="twitter:description"]', metaTag('name', 'twitter:description'), 'content', meta.description);

  setBreadcrumb(meta);
}

/** Mantém as meta tags sincronizadas com a view atual. */
export function useSeo(view: ViewKey) {
  useEffect(() => {
    applySeo(view);
  }, [view]);
}
