import { ChevronDown } from 'lucide-react';
import type { PageFaq } from './planData';

/**
 * Perguntas próprias da página, em <details>/<summary>: as respostas ficam no
 * HTML do build e abrem sem JavaScript. O FAQPage do JSON-LD sai da mesma
 * lista (ver `jsonLd` de cada página).
 */
export default function PlanFaq({
  title,
  items,
  more,
}: {
  title: string;
  items: readonly PageFaq[];
  /** Pergunta relacionada na central (/perguntas-frequentes#<id>) */
  more: { label: string; href: string };
}) {
  return (
    <section aria-labelledby="perguntas" className="scroll-mt-28">
      <h2 id="perguntas" className="font-serif text-[1.6rem] sm:text-3xl text-text-main leading-tight tracking-[-0.01em] text-balance mb-6">
        {title}
      </h2>
      <div className="bg-white rounded-3xl border border-gray-100 shadow-premium divide-y divide-gray-100">
        {items.map((item) => (
          <details key={item.question} className="group px-5 sm:px-7">
            <summary className="flex items-center justify-between gap-4 min-h-[56px] py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-bold text-text-main">
              <h3 className="text-base sm:text-lg font-bold leading-snug">{item.question}</h3>
              <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-primary transition-transform group-open:rotate-180" />
            </summary>
            <div className="pb-6 space-y-4 text-text-soft leading-relaxed max-w-3xl">
              {item.answer.split('\n\n').map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </details>
        ))}
      </div>
      <p className="mt-6 text-text-soft">
        Ficou com outra dúvida?{' '}
        <a href={more.href} className="inline-block py-2 font-bold text-primary underline underline-offset-4 decoration-primary/35 hover:decoration-current">
          {more.label}
        </a>
      </p>
    </section>
  );
}
