import React from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import type { PublicFaqEntry } from './shape';
import { Highlight } from './Highlight';
import { excerpt, type HighlightSpec } from './text';

/**
 * Uma pergunta da central, em <details>/<summary>: abre e fecha sem
 * JavaScript, pelo teclado (Enter/Espaço) e com a resposta sempre no HTML.
 *
 * Na lista completa leva o `id` da pergunta (âncora /perguntas-frequentes#id).
 * Nos resultados da busca não leva — o id continua sendo o da lista completa —
 * e mostra a categoria e um trecho da resposta enquanto está fechada.
 */
interface FaqItemProps {
  entry: PublicFaqEntry;
  /** põe o id da pergunta no elemento (só na lista completa) */
  anchor?: boolean;
  open?: boolean;
  highlight?: HighlightSpec | null;
  /** rótulo da categoria, mostrado nos resultados da busca */
  categoryLabel?: string;
}

export const FaqItem: React.FC<FaqItemProps> = ({ entry, anchor = false, open, highlight = null, categoryLabel }) => {
  return (
    <details id={anchor ? entry.id : undefined} open={open} className="group/faq scroll-mt-28 target:bg-bg-light">
      <summary className="flex items-start justify-between gap-4 py-4 min-h-[56px] cursor-pointer list-none rounded-lg [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          {categoryLabel && (
            <span className="block mb-1 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-secondary">{categoryLabel}</span>
          )}
          <h3 className="font-serif text-lg md:text-xl leading-snug text-text-main group-open/faq:text-primary">
            <Highlight text={entry.question} spec={highlight} />
          </h3>
          {highlight && (
            <span className="block mt-1.5 text-sm leading-relaxed text-text-soft group-open/faq:hidden">
              <Highlight text={excerpt(entry.answer, highlight)} spec={highlight} />
            </span>
          )}
        </span>
        <span
          aria-hidden="true"
          className="shrink-0 mt-0.5 w-8 h-8 rounded-full border border-gray-200 text-primary flex items-center justify-center transition-transform duration-300 group-open/faq:rotate-45 group-open/faq:bg-primary group-open/faq:border-primary group-open/faq:text-white"
        >
          <Plus size={16} />
        </span>
      </summary>

      <div className="pb-6 pr-2 sm:pr-12">
        <div className="space-y-3 text-text-main leading-relaxed text-pretty">
          {entry.answer.split('\n\n').map((paragraph) => (
            <p key={paragraph}>
              <Highlight text={paragraph} spec={highlight} />
            </p>
          ))}
        </div>
        {entry.links && entry.links.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-x-6">
            {entry.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex items-center gap-1.5 min-h-[48px] font-bold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                >
                  {link.label}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
};
