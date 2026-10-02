import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronRight, Facebook, HandHeart, Link2 } from 'lucide-react';
import SmartImage from '../../SmartImage';
import { WhatsAppIcon } from '../../ui';
import { STATS, UNITS } from '../../data/site';
import { canonicalUrl } from '../../seo';
import { BLOG_PATH, postPath, type PostContent, type PostMeta } from '../../blog/posts';

/* Blocos da página de um post, na ordem em que aparecem. */

const blockTitle = 'mb-6 text-2xl text-text-main sm:text-3xl';
const summary =
  'flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-bold text-text-main [&::-webkit-details-marker]:hidden';
const chevron = 'shrink-0 text-primary transition-transform group-open:rotate-90';

/* ========== ÍNDICE ========== */

/** Índice das seções (os `h2` do corpo). Fechado por padrão: no celular, uma lista aberta empurraria o texto para longe. */
export function PostToc({ toc }: { toc: PostContent['toc'] }) {
  if (toc.length < 2) return null;
  return (
    <nav aria-labelledby="post-indice" className="mb-10">
      <details className="group rounded-2xl border border-primary/10 bg-white">
        <summary className={summary}>
          <span id="post-indice">Neste texto</span>
          <ChevronRight size={20} aria-hidden="true" className={chevron} />
        </summary>
        <ol className="px-5 pb-3">
          {toc.map((item) => (
            <li key={item.id} className="border-t border-primary/10">
              <a href={`#${item.id}`} className="flex min-h-[48px] items-center py-2 font-bold text-primary underline-offset-4 hover:underline">
                {item.text}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}

/* ========== CORPO ========== */

/**
 * O texto do post. O HTML vem pronto do build (Markdown convertido e validado
 * em src/blog/build/vite-plugin.ts — sem HTML cru, sem scripts). A classe é a
 * mesma do <Prose>: o HTML precisa ser filho direto de `.prose-fenix` para o
 * espaçamento entre blocos valer, e o <Prose> só aceita `children`.
 */
export function PostBody({ html }: { html: string }) {
  return <div className="prose-fenix" dangerouslySetInnerHTML={{ __html: html }} />;
}

/* ========== COMPARTILHAR ========== */

const shareButton = 'inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl px-6 font-bold transition';

/** WhatsApp primeiro (é por onde as famílias conversam), depois Facebook e copiar o link. */
export function ShareButtons({ post }: { post: PostMeta }) {
  const url = canonicalUrl(postPath(post.slug));
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Navegador antigo ou sem permissão: copia por um campo temporário.
      const field = document.createElement('textarea');
      field.value = url;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section aria-labelledby="post-compartilhar" className="mt-12 border-t border-primary/10 pt-8">
      <h2 id="post-compartilhar" className="mb-4 font-sans text-base font-bold tracking-normal text-text-main">
        Este texto pode ajudar alguém? Compartilhe:
      </h2>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${shareButton} bg-whatsapp text-text-main hover:brightness-105`}
        >
          <WhatsAppIcon size={20} /> Enviar pelo WhatsApp
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${shareButton} border-2 border-primary/20 bg-white text-primary hover:border-primary`}
        >
          <Facebook size={20} aria-hidden="true" /> Facebook
        </a>
        <button type="button" onClick={copy} className={`${shareButton} cursor-pointer border-2 border-primary/20 bg-white text-primary hover:border-primary`}>
          {copied ? <CheckCircle2 size={20} aria-hidden="true" /> : <Link2 size={20} aria-hidden="true" />}
          {copied ? 'Link copiado' : 'Copiar link'}
        </button>
      </div>
      <p role="status" className="sr-only">
        {copied ? 'Link copiado.' : ''}
      </p>
    </section>
  );
}

/* ========== PERGUNTAS DO POST ========== */

export function PostFaq({ faq }: { faq: PostContent['faq'] }) {
  if (!faq.length) return null;
  return (
    <section aria-labelledby="post-faq" className="mt-14">
      <h2 id="post-faq" className={blockTitle}>
        Perguntas sobre este assunto
      </h2>
      <div className="space-y-3">
        {faq.map((item) => (
          <details key={item.question} className="group rounded-2xl border border-primary/10 bg-white">
            <summary className={summary}>
              <h3 className="font-sans text-base font-bold leading-snug tracking-normal">{item.question}</h3>
              <ChevronRight size={20} aria-hidden="true" className={chevron} />
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-text-main/85">{item.answer}</p>
          </details>
        ))}
      </div>
      <p className="mt-6 text-text-soft">
        Ficou com outra dúvida? Veja as{' '}
        <a href="/perguntas-frequentes" className="inline-block py-2 font-bold text-primary underline underline-offset-4">
          perguntas frequentes
        </a>{' '}
        ou fale com o plantão, a qualquer hora.
      </p>
    </section>
  );
}

/* ========== AUTORIA ========== */

/** "A, B e C" */
const cities = UNITS.map((u) => u.city).reduce((text, city, i, all) => text + (i === 0 ? '' : i === all.length - 1 ? ' e ' : ', ') + city, '');

/** Quem assina: a equipe. Só fatos da empresa (src/data/site.ts) — sem biografia. */
export function AuthorBox({ author }: { author: string }) {
  return (
    <section aria-labelledby="post-autor" className="mt-14 flex items-start gap-5 rounded-3xl border border-primary/10 bg-white p-6 sm:p-8">
      <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <HandHeart size={28} />
      </span>
      <div>
        <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-text-soft">Quem escreve</p>
        <h2 id="post-autor" className="mb-2 text-xl text-text-main">
          {author}
        </h2>
        <p className="leading-relaxed text-text-main/85">
          Este guia é escrito pela Fênix Funerária, que atende famílias em Goiás há mais de {STATS.anos} anos, com plantão 24 horas e unidades em {cities}.
        </p>
      </div>
    </section>
  );
}

/* ========== CONTINUE LENDO ========== */

export function RelatedPosts({ posts }: { posts: readonly PostMeta[] }) {
  if (!posts.length) return null;
  return (
    <section aria-labelledby="post-relacionados" className="mt-14">
      <h2 id="post-relacionados" className={blockTitle}>
        Continue lendo
      </h2>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.slug}>
            <article className="group relative flex items-center gap-4 rounded-2xl border border-primary/10 bg-white p-3 pr-5 transition-shadow hover:shadow-premium focus-within:shadow-premium">
              {/* Miniatura decorativa: o título ao lado já diz do que se trata. */}
              <SmartImage name={post.cover} alt="" className="h-24 w-24 shrink-0 rounded-xl" imgClassName="h-full w-full object-cover" sizes="96px" />
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-primary">{post.category}</p>
                <h3 className="text-lg leading-snug text-text-main">
                  <a href={postPath(post.slug)} className="after:absolute after:inset-0 group-hover:text-primary">
                    {post.title}
                  </a>
                </h3>
                <p className="mt-1 text-sm text-text-soft">{post.readingTime} min de leitura</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <a href={BLOG_PATH} className="mt-6 inline-flex min-h-[48px] items-center gap-2 font-bold text-primary underline-offset-4 hover:underline">
        Ver todos os textos do guia <ArrowRight size={18} aria-hidden="true" />
      </a>
    </section>
  );
}
