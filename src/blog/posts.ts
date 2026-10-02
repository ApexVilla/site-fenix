import { POSTS, POST_LOADERS } from 'virtual:blog-index';
import { CATEGORIES, type Category } from './categories';
import type { PostContent, PostMeta } from './types';
import { canonicalUrl, type HeadTag } from '../seo';

/**
 * Acesso aos posts no site (navegador e build).
 *
 * `POSTS` são só os metadados, já validados e ordenados do mais recente para o
 * mais antigo pelo build (src/blog/build/vite-plugin.ts). O HTML de cada post
 * vem de `loadPostContent(slug)`, um pedaço de JavaScript por post — quem abre
 * a listagem não baixa o texto de nenhum.
 */

export { POSTS, CATEGORIES };
export type { Category, PostContent, PostMeta };

export const BLOG_NAME = 'Guia de Apoio às Famílias';
export const BLOG_DESCRIPTION =
  'Guia de Apoio às Famílias: orientações claras sobre documentos, velório, luto, tradições e plano funerário, escritas pela equipe da Fênix Funerária.';
export const BLOG_PATH = '/blog';
export const RSS_PATH = '/blog/rss.xml';

/** Posts por página da listagem. A página 1 é /blog; as seguintes, /blog/pagina/<n>. */
export const PAGE_SIZE = 9;
export const PAGE_COUNT = Math.max(1, Math.ceil(POSTS.length / PAGE_SIZE));

export const postPath = (slug: string) => `/blog/${slug}`;
export const categoryPath = (slug: string) => `/blog/categoria/${slug}`;
export const pagePath = (page: number) => (page <= 1 ? BLOG_PATH : `/blog/pagina/${page}`);

export const findPost = (slug: string): PostMeta | undefined => POSTS.find((p) => p.slug === slug);

export async function loadPostContent(slug: string): Promise<PostContent> {
  return (await POST_LOADERS[slug]()).default;
}

/** Id do módulo que guarda o HTML do post — o build pré-carrega o pedaço dele junto com a página. */
export const postModuleId = (slug: string) => `virtual:blog-post/${slug}`;

export const postsOfPage = (page: number): PostMeta[] => POSTS.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

export const postsOfCategory = (slug: string): PostMeta[] => POSTS.filter((p) => p.categorySlug === slug);

/** Só as categorias que têm post: categoria vazia não ganha página nem botão no filtro. */
export const ACTIVE_CATEGORIES: readonly Category[] = CATEGORIES.filter((c) => POSTS.some((p) => p.categorySlug === c.slug));

export const findCategory = (slug: string): Category | undefined => ACTIVE_CATEGORIES.find((c) => c.slug === slug);

/** Data da revisão mais recente entre os posts dados (AAAA-MM-DD) — o `lastmod` das listagens. */
export const latestUpdate = (posts: readonly PostMeta[]): string | undefined =>
  posts.reduce<string | undefined>((latest, p) => (!latest || p.updated > latest ? p.updated : latest), undefined);

/** Posts para "continue lendo": primeiro os da mesma categoria, depois os mais recentes. */
export function relatedPosts(post: PostMeta, count = 3): PostMeta[] {
  const others = POSTS.filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.categorySlug === post.categorySlug), ...others.filter((p) => p.categorySlug !== post.categorySlug)].slice(0, count);
}

/** Tags do <head> das páginas do blog: o feed RSS e, nas listagens paginadas, rel="prev"/"next". */
export function blogHead(pagination?: { prev?: string; next?: string }): HeadTag[] {
  const tags: HeadTag[] = [
    { tag: 'link', attrs: { rel: 'alternate', type: 'application/rss+xml', title: `${BLOG_NAME} — Fênix Funerária`, href: canonicalUrl(RSS_PATH) } },
  ];
  if (pagination?.prev) tags.push({ tag: 'link', attrs: { rel: 'prev', href: canonicalUrl(pagination.prev) } });
  if (pagination?.next) tags.push({ tag: 'link', attrs: { rel: 'next', href: canonicalUrl(pagination.next) } });
  return tags;
}
