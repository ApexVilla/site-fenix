import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PageShell from '../../layout/PageShell';
import { useExtraHead } from '../../blog/head';
import { ACTIVE_CATEGORIES, BLOG_PATH, PAGE_COUNT, categoryPath, pagePath, type PostMeta } from '../../blog/posts';
import PostCard from './PostCard';

/**
 * Página de listagem do Guia de Apoio às Famílias. Serve às três variações:
 * /blog, /blog/pagina/<n> e /blog/categoria/<slug>.
 *
 * O filtro por categoria é feito de links comuns para páginas pré-renderizadas
 * — funciona sem JavaScript e o buscador segue cada um.
 */

interface BlogListingProps {
  eyebrow: string;
  title: string;
  lead: ReactNode;
  posts: readonly PostMeta[];
  /** Slug da categoria em exibição; ausente na listagem geral */
  category?: string;
  /** Página atual da listagem geral; ausente nas categorias (que não paginam) */
  page?: number;
}

const pill = (active: boolean) =>
  `inline-flex min-h-[48px] items-center whitespace-nowrap rounded-full border px-5 text-sm font-bold transition-colors ${
    active ? 'border-primary bg-primary text-white' : 'border-primary/20 bg-white text-primary hover:border-primary'
  }`;

const pageLink =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border-2 border-primary/20 bg-white px-6 font-bold text-primary transition-colors hover:border-primary';

export default function BlogListing({ eyebrow, title, lead, posts, category, page }: BlogListingProps) {
  useExtraHead();

  return (
    <PageShell eyebrow={eyebrow} title={title} lead={lead}>
      {/* No celular os botões rolam de lado, numa linha só; do tablet em diante quebram linha. */}
      <nav aria-label="Categorias do guia" className="-mx-5 mb-10 overflow-x-auto px-5 py-1 md:mx-0 md:overflow-visible md:px-0">
        <ul className="flex w-max gap-2 md:w-auto md:flex-wrap">
          <li>
            <a href={BLOG_PATH} aria-current={category ? undefined : 'true'} className={pill(!category)}>
              Todos os textos
            </a>
          </li>
          {ACTIVE_CATEGORIES.map((c) => (
            <li key={c.slug}>
              <a href={categoryPath(c.slug)} aria-current={c.slug === category ? 'true' : undefined} className={pill(c.slug === category)}>
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {posts.map((post) => (
          <li key={post.slug}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>

      {page !== undefined && PAGE_COUNT > 1 && (
        <nav aria-label="Páginas do guia" className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <p className="order-first w-full text-center text-text-soft sm:order-none sm:w-auto">
            Página {page} de {PAGE_COUNT}
          </p>
          {page > 1 ? (
            <a href={pagePath(page - 1)} rel="prev" className={`${pageLink} sm:order-first`}>
              <ArrowLeft size={18} aria-hidden="true" /> Mais recentes
            </a>
          ) : (
            <span className="sm:order-first" />
          )}
          {page < PAGE_COUNT ? (
            <a href={pagePath(page + 1)} rel="next" className={pageLink}>
              Mais antigos <ArrowRight size={18} aria-hidden="true" />
            </a>
          ) : (
            <span />
          )}
        </nav>
      )}

    </PageShell>
  );
}
