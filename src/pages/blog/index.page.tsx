import type { RouteMeta } from '../../seo';
import BlogListing from '../../components/blog/BlogListing';
import { blogJsonLd, postListJsonLd } from '../../blog/jsonld';
import { BLOG_DESCRIPTION, BLOG_NAME, BLOG_PATH, PAGE_COUNT, POSTS, blogHead, latestUpdate, pagePath, postsOfPage } from '../../blog/posts';

/* /blog — primeira página do Guia de Apoio às Famílias. As seguintes ficam em pagina/[pagina].page.tsx. */

export const route: RouteMeta = {
  title: 'Blog: Guia de Apoio às Famílias | Fênix Funerária',
  description: BLOG_DESCRIPTION,
  breadcrumb: 'Blog',
  lastmod: latestUpdate(POSTS),
  sitemap: { priority: 0.7, changefreq: 'weekly' },
};

export const head = blogHead({ next: PAGE_COUNT > 1 ? pagePath(2) : undefined });

export const jsonLd = [blogJsonLd(), postListJsonLd(BLOG_PATH, BLOG_NAME, postsOfPage(1))];

export default function BlogIndexPage() {
  return (
    <BlogListing
      eyebrow="Blog"
      title={BLOG_NAME}
      lead="Informação clara para os momentos difíceis: documentos, velório, luto, tradições e planejamento. Textos curtos, em linguagem simples, para a sua família decidir com calma."
      posts={postsOfPage(1)}
      page={1}
    />
  );
}
