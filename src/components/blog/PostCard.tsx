import SmartImage from '../../SmartImage';
import { postPath, type PostMeta } from '../../blog/posts';

/* Largura real do card na grade: 1 coluna no celular, 2 no tablet, 3 no computador. */
const CARD_SIZES = '(min-width: 1024px) 400px, (min-width: 640px) 50vw, calc(100vw - 40px)';

/** Linha "data · tempo de leitura". As datas chegam formatadas do build. */
export function PostMetaLine({ post, className = '' }: { post: PostMeta; className?: string }) {
  return (
    <p className={`text-sm text-text-soft ${className}`}>
      <time dateTime={post.date}>{post.dateLabel}</time>
      <span aria-hidden="true"> · </span>
      {post.readingTime} min de leitura
    </p>
  );
}

/** Card de post da listagem: capa, categoria, título, resumo, data e tempo de leitura. */
export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-premium transition-shadow hover:shadow-volumetric focus-within:shadow-volumetric">
      <SmartImage
        name={post.cover}
        alt={post.coverAlt}
        className="aspect-[16/10] w-full"
        imgClassName="h-full w-full object-cover"
        sizes={CARD_SIZES}
      />
      <div className="flex flex-grow flex-col p-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-primary">{post.category}</p>
        <h2 className="mb-3 text-xl leading-snug text-text-main">
          {/* O link cobre o card inteiro (after:inset-0): a área de toque é o card todo. */}
          <a href={postPath(post.slug)} className="after:absolute after:inset-0 group-hover:text-primary">
            {post.title}
          </a>
        </h2>
        <p className="mb-5 leading-relaxed text-text-soft">{post.description}</p>
        <PostMetaLine post={post} className="mt-auto" />
      </div>
    </article>
  );
}
