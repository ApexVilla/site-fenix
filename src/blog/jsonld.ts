import { IMAGES } from '../imagePlaceholders';
import { SITE_NAME, SITE_URL } from '../data/site';
import { ORGANIZATION_ID, WEBSITE_ID, type JsonLd } from '../jsonld';
import { canonicalUrl } from '../seo';
import { BLOG_DESCRIPTION, BLOG_NAME, BLOG_PATH, postPath, type PostMeta } from './posts';

/* Dados estruturados do blog. O BreadcrumbList e o FAQPage vêm de src/jsonld.ts. */

const BLOG_ID = `${SITE_URL}${BLOG_PATH}#blog`;

/** Os posts não têm hora: valem a partir da meia-noite de Brasília. */
const isoDate = (date: string) => `${date}T00:00:00-03:00`;

/** URL absoluta do JPEG da capa (o formato que toda rede social e buscador abre). */
export const coverUrl = (post: PostMeta) => `${SITE_URL}${IMAGES[post.cover].src}`;

const publisher = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
};

export function articleJsonLd(post: PostMeta): JsonLd {
  const url = canonicalUrl(postPath(post.slug));
  const image = IMAGES[post.cover];
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.description,
    image: { '@type': 'ImageObject', url: coverUrl(post), width: image.width, height: image.height },
    datePublished: isoDate(post.date),
    dateModified: isoDate(post.updated),
    // Quem assina é a equipe, e não uma pessoa: a autoria é da própria empresa.
    author: { '@type': 'Organization', name: post.author, url: `${SITE_URL}/`, parentOrganization: { '@id': ORGANIZATION_ID } },
    publisher,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    articleSection: post.category,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': BLOG_ID },
  };
}

export function blogJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': BLOG_ID,
    url: canonicalUrl(BLOG_PATH),
    name: `${BLOG_NAME} — ${SITE_NAME}`,
    description: BLOG_DESCRIPTION,
    inLanguage: 'pt-BR',
    publisher: { '@id': ORGANIZATION_ID },
    isPartOf: { '@id': WEBSITE_ID },
  };
}

/** A lista de posts de uma página de listagem (geral, paginada ou de categoria). */
export function postListJsonLd(path: string, name: string, posts: readonly PostMeta[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${canonicalUrl(path)}#posts`,
    name,
    numberOfItems: posts.length,
    itemListElement: posts.map((post, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: canonicalUrl(postPath(post.slug)),
      name: post.title,
    })),
  };
}
