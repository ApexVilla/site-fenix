import { imagePreloads, type ImageName } from './SmartImage';
import { PHONE, PHONE_E164, SITE_NAME, SITE_URL } from './data/site';
import { breadcrumbJsonLd, type JsonLd } from './jsonld';

/**
 * SEO das rotas.
 *
 * Cada página declara os seus metadados (`route`, ver src/routes.tsx). Este
 * módulo transforma esses metadados nas tags do <head> — título, descrição,
 * canonical, robots, Open Graph, Twitter e JSON-LD — de uma forma só, usada em
 * dois momentos:
 *
 *  - no build, o prerender grava as tags no HTML estático de cada rota (é o
 *    que o Google e as redes sociais leem, sem executar JavaScript);
 *  - no navegador, a navegação entre páginas troca as mesmas tags sem recarregar.
 *
 * As tags geradas aqui levam o atributo `data-seo`: é por ele que a troca no
 * cliente sabe o que remover. Tudo o que é igual em todas as páginas (ícones,
 * fontes, og:site_name…) fica fixo no index.html.
 */

// Reexportados por compatibilidade — a fonte única é src/data/site.ts.
export { PHONE, PHONE_E164, SITE_NAME, SITE_URL };
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const OG_IMAGE_ALT = 'Fênix Funerária — planos funerários com dignidade e respeito, atendimento 24h em Goiás';

export interface Crumb {
  name: string;
  path: string;
}

export interface RouteMeta {
  /** <title> — até ~60 caracteres */
  title: string;
  /** meta description — até ~155 caracteres */
  description: string;
  /** Rótulo desta página na trilha de navegação. Sem ele, a página não tem trilha. */
  breadcrumb?: string;
  /** Níveis intermediários da trilha, entre "Início" e esta página */
  parents?: Crumb[];
  /** Páginas utilitárias não precisam disputar ranking (também saem do sitemap) */
  noindex?: boolean;
  /** `false` tira a página do sitemap; o objeto ajusta prioridade/frequência */
  sitemap?: false | { priority?: number; changefreq?: 'daily' | 'weekly' | 'monthly' | 'yearly' };
  /** Data da última alteração (AAAA-MM-DD). Sem ela, o build usa a data do último commit do arquivo. */
  lastmod?: string;
  /** Texto alternativo para redes sociais, quando a description não servir */
  ogDescription?: string;
  /** URL absoluta ou caminho da imagem de compartilhamento (padrão: /og-image.jpg) */
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: 'website' | 'article';
  keywords?: string;
  /** Imagem de LCP da página: vira <link rel="preload"> com o mesmo srcset do <SmartImage> */
  preloadImage?: { name: ImageName; sizes?: string; portraitSizes?: string };
}

export function crumbsFor(path: string, meta: RouteMeta): Crumb[] {
  if (!meta.breadcrumb) return [];
  return [{ name: 'Início', path: '/' }, ...(meta.parents ?? []), { name: meta.breadcrumb, path }];
}

export const canonicalUrl = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`;

/* ========== TAGS DO <head> ========== */

export interface HeadTag {
  tag: 'title' | 'meta' | 'link' | 'script';
  attrs?: Record<string, string>;
  text?: string;
}

const meta = (key: 'name' | 'property', id: string, content: string): HeadTag => ({
  tag: 'meta',
  attrs: { [key]: id, content },
});

/* Os atributos vêm de `imagePreloads` (src/SmartImage.tsx) — a mesma fonte do
   <picture>. Se o preload pedisse um formato e o componente outro, o navegador
   baixaria a imagem de LCP duas vezes. Com recorte retrato são dois links de
   `media` excludentes: só o que casa com a tela é baixado. */
function preloadTags(image: NonNullable<RouteMeta['preloadImage']>): HeadTag[] {
  return imagePreloads(image.name, image.sizes, image.portraitSizes).map(({ media, ...attrs }) => ({
    tag: 'link' as const,
    attrs: { rel: 'preload', as: 'image', ...attrs, ...(media ? { media } : {}), fetchpriority: 'high' },
  }));
}

/** Monta todas as tags variáveis do <head> de uma página. */
export function buildHead(path: string, route: RouteMeta, jsonLd: readonly JsonLd[] = []): HeadTag[] {
  const url = canonicalUrl(path);
  const social = route.ogDescription ?? route.description;
  const image = route.ogImage ? (route.ogImage.startsWith('http') ? route.ogImage : SITE_URL + route.ogImage) : OG_IMAGE;
  const imageAlt = route.ogImageAlt ?? OG_IMAGE_ALT;
  const crumbs = crumbsFor(path, route);

  const tags: HeadTag[] = [
    { tag: 'title', text: route.title },
    meta('name', 'description', route.description),
    meta(
      'name',
      'robots',
      route.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ),
    { tag: 'link', attrs: { rel: 'canonical', href: url } },
    meta('property', 'og:type', route.ogType ?? 'website'),
    meta('property', 'og:url', url),
    meta('property', 'og:title', route.title),
    meta('property', 'og:description', social),
    meta('property', 'og:image', image),
    meta('property', 'og:image:alt', imageAlt),
    meta('name', 'twitter:title', route.title),
    meta('name', 'twitter:description', social),
    meta('name', 'twitter:image', image),
    meta('name', 'twitter:image:alt', imageAlt),
  ];

  if (route.keywords) tags.push(meta('name', 'keywords', route.keywords));
  if (image === OG_IMAGE) {
    tags.push(
      meta('property', 'og:image:type', 'image/jpeg'),
      meta('property', 'og:image:width', '1200'),
      meta('property', 'og:image:height', '630'),
    );
  }
  if (route.preloadImage) tags.push(...preloadTags(route.preloadImage));

  const blocks = crumbs.length ? [...jsonLd, breadcrumbJsonLd(crumbs)] : jsonLd;
  for (const block of blocks) {
    tags.push({ tag: 'script', attrs: { type: 'application/ld+json' }, text: JSON.stringify(block) });
  }
  return tags;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Serializa as tags para o HTML estático (usado pelo prerender). */
export function headToHtml(tags: readonly HeadTag[]): string {
  return tags
    .map(({ tag, attrs = {}, text }) => {
      const attrText = Object.entries({ ...attrs, 'data-seo': '' })
        .map(([k, v]) => (v === '' ? ` ${k}` : ` ${k}="${escapeHtml(v)}"`))
        .join('');
      if (tag === 'title') return `<title${attrText}>${escapeHtml(text ?? '')}</title>`;
      // "</" dentro de um <script> encerraria o bloco; "<" escapado é JSON válido.
      if (tag === 'script') return `<script${attrText}>${(text ?? '').replace(/</g, '\\u003c')}</script>`;
      return `<${tag}${attrText} />`;
    })
    .join('\n    ');
}

/** Troca as tags variáveis do <head> na navegação dentro do site (cliente). */
export function applyHead(tags: readonly HeadTag[]) {
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
  for (const { tag, attrs = {}, text } of tags) {
    // O preload só faz sentido antes da primeira pintura; depois é ruído.
    if (tag === 'link' && attrs.rel === 'preload') continue;
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    el.setAttribute('data-seo', '');
    if (text != null) el.textContent = text;
    document.head.appendChild(el);
  }
}
