import { Clock } from 'lucide-react';
import type { RouteMeta } from '../../seo';
import type { PageProps, RouteParams } from '../../routes';
import { useRoute } from '../../router';
import PageShell from '../../layout/PageShell';
import SmartImage from '../../SmartImage';
import { IMAGES } from '../../imagePlaceholders';
import { faqJsonLd } from '../../jsonld';
import { useExtraHead } from '../../blog/head';
import { articleJsonLd } from '../../blog/jsonld';
import {
  BLOG_NAME,
  BLOG_PATH,
  POSTS,
  blogHead,
  categoryPath,
  findPost,
  loadPostContent,
  postModuleId,
  postPath,
  relatedPosts,
  type PostContent,
} from '../../blog/posts';
import { AuthorBox, PostBody, PostFaq, PostToc, RelatedPosts, ShareButtons } from '../../components/blog/PostParts';

/*
 * /blog/<slug> — um post do Guia de Apoio às Famílias.
 *
 * Não há nada a editar aqui para publicar um post: basta criar o arquivo em
 * content/blog/ e rodar o build (ver docs/blog.md).
 */

/* Largura real da capa: a coluna de texto (max-w-3xl) menos as margens. */
const COVER_SIZES = '(min-width: 1024px) 704px, (min-width: 768px) 728px, calc(100vw - 40px)';

export const staticPaths = () => POSTS.map((p) => postPath(p.slug));

export const route = ({ slug }: RouteParams): RouteMeta | null => {
  const post = findPost(slug);
  if (!post) return null;
  return {
    title: post.title,
    description: post.description,
    breadcrumb: post.title,
    parents: [{ name: 'Blog', path: BLOG_PATH }],
    ogType: 'article',
    ogImage: IMAGES[post.cover].src,
    ogImageAlt: post.coverAlt,
    lastmod: post.updated,
    sitemap: { priority: 0.6, changefreq: 'monthly' },
  };
};

/* O HTML do post: um pedaço de JavaScript por post, carregado antes de a página ser desenhada. */
export const load = ({ slug }: RouteParams) => loadPostContent(slug);
export const dataModules = ({ slug }: RouteParams) => [postModuleId(slug)];

export const head = blogHead();

export const jsonLd = ({ slug }: RouteParams, data: unknown) => {
  const post = findPost(slug)!;
  const { faq } = data as PostContent;
  return [articleJsonLd(post), ...(faq.length ? [faqJsonLd(faq, postPath(slug))] : [])];
};

export default function BlogPostPage({ params }: PageProps) {
  const post = findPost(params.slug);
  const content = useRoute().data as PostContent | undefined;
  useExtraHead();
  if (!post || !content) return null;

  return (
    <PageShell
      width="prose"
      eyebrow={BLOG_NAME}
      title={post.title}
      lead={
        <span className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.95rem] leading-normal">
          <a href={categoryPath(post.categorySlug)} className="inline-flex min-h-[48px] items-center font-bold text-gold-light underline underline-offset-4 hover:text-white">
            {post.category}
          </a>
          <span>
            Publicado em <time dateTime={post.date}>{post.dateLabel}</time>
          </span>
          <span>
            Atualizado em <time dateTime={post.updated}>{post.updatedLabel}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={16} aria-hidden="true" /> {post.readingTime} min de leitura
          </span>
        </span>
      }
      cta={{
        title: 'Precisa de ajuda agora? Plantão 24h',
        whatsappMessage: `Olá, li o texto "${post.title}" no site e gostaria de falar com a Fênix.`,
      }}
    >
      <article>
        {/* Sem `priority` nem preload: medido em 360×740 e em 1366×768, o LCP da
            página é o H1 — a capa começa abaixo da primeira dobra. */}
        <SmartImage
          name={post.cover}
          alt={post.coverAlt}
          className="mb-10 aspect-[16/9] w-full rounded-3xl shadow-premium"
          imgClassName="h-full w-full object-cover"
          sizes={COVER_SIZES}
        />
        <PostToc toc={content.toc} />
        <PostBody html={content.html} />
      </article>

      <ShareButtons post={post} />
      <PostFaq faq={content.faq} />
      <AuthorBox author={post.author} />
      <RelatedPosts posts={relatedPosts(post)} />
    </PageShell>
  );
}
