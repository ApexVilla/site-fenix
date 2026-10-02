import type { RouteMeta } from '../../../seo';
import type { PageProps, RouteParams } from '../../../routes';
import BlogListing from '../../../components/blog/BlogListing';
import { postListJsonLd } from '../../../blog/jsonld';
import { ACTIVE_CATEGORIES, BLOG_NAME, BLOG_PATH, blogHead, categoryPath, findCategory, latestUpdate, postsOfCategory } from '../../../blog/posts';

/* /blog/categoria/<slug> — todos os posts de uma categoria (sem paginação). */

export const staticPaths = () => ACTIVE_CATEGORIES.map((c) => categoryPath(c.slug));

export const route = ({ categoria }: RouteParams): RouteMeta | null => {
  const category = findCategory(categoria);
  if (!category) return null;
  return {
    title: `${category.name} | Blog Fênix Funerária`,
    description: category.description,
    breadcrumb: category.name,
    parents: [{ name: 'Blog', path: BLOG_PATH }],
    lastmod: latestUpdate(postsOfCategory(category.slug)),
    sitemap: { priority: 0.3, changefreq: 'weekly' },
  };
};

export const head = blogHead();

export const jsonLd = ({ categoria }: RouteParams) => {
  const category = findCategory(categoria)!;
  return [postListJsonLd(categoryPath(category.slug), `${category.name} — ${BLOG_NAME}`, postsOfCategory(category.slug))];
};

export default function BlogCategoryPage({ params }: PageProps) {
  const category = findCategory(params.categoria);
  if (!category) return null;
  return (
    <BlogListing
      eyebrow={BLOG_NAME}
      title={category.name}
      lead={category.description}
      posts={postsOfCategory(category.slug)}
      category={category.slug}
    />
  );
}
