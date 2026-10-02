import type { RouteMeta } from '../../../seo';
import type { PageProps, RouteParams } from '../../../routes';
import BlogListing from '../../../components/blog/BlogListing';
import { postListJsonLd } from '../../../blog/jsonld';
import { BLOG_NAME, BLOG_PATH, PAGE_COUNT, blogHead, latestUpdate, pagePath, postsOfPage } from '../../../blog/posts';

/* /blog/pagina/<n> — da segunda página em diante (a primeira é /blog). */

/** Número da página, ou `null` se o endereço não for de uma página que existe. */
function pageOf({ pagina }: RouteParams): number | null {
  if (!/^[1-9]\d*$/.test(pagina)) return null;
  const page = Number(pagina);
  return page >= 2 && page <= PAGE_COUNT ? page : null;
}

export const staticPaths = () => Array.from({ length: PAGE_COUNT - 1 }, (_, i) => pagePath(i + 2));

export const route = (params: RouteParams): RouteMeta | null => {
  const page = pageOf(params);
  if (!page) return null;
  return {
    title: `${BLOG_NAME}: página ${page} | Fênix Funerária`,
    description: `Página ${page} do ${BLOG_NAME}: mais orientações sobre documentos, velório, luto, tradições e plano funerário.`,
    breadcrumb: `Página ${page}`,
    parents: [{ name: 'Blog', path: BLOG_PATH }],
    lastmod: latestUpdate(postsOfPage(page)),
    sitemap: { priority: 0.2, changefreq: 'weekly' },
  };
};

export const head = (params: RouteParams) => {
  const page = pageOf(params)!;
  return blogHead({ prev: pagePath(page - 1), next: page < PAGE_COUNT ? pagePath(page + 1) : undefined });
};

export const jsonLd = (params: RouteParams) => {
  const page = pageOf(params)!;
  return [postListJsonLd(pagePath(page), `${BLOG_NAME} — página ${page}`, postsOfPage(page))];
};

export default function BlogPagePage({ params }: PageProps) {
  const page = pageOf(params);
  if (!page) return null;
  return (
    <BlogListing
      eyebrow="Blog"
      title={`${BLOG_NAME} — página ${page}`}
      lead="Mais textos do guia, dos mais recentes para os mais antigos."
      posts={postsOfPage(page)}
      page={page}
    />
  );
}
