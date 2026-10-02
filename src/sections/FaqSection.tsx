import { useState } from 'react';
import { ArrowRight, Phone, Plus } from 'lucide-react';
import { HOME_FAQ } from 'virtual:home-faq';
import { FadeIn, SectionLabel, SectionTitle } from '../ui';
import { PHONE, PHONE_E164 } from '../data/site';

/* As perguntas da home são as entradas `home: true` de src/data/faqCentral.ts
   (ver o módulo virtual em vite.config.ts) — não há texto duplicado para manter
   em sincronia. A central completa, com busca e o JSON-LD FAQPage das 50
   perguntas, fica em /perguntas-frequentes. */
const FaqSection = () => {
  // A primeira pergunta já nasce aberta: mostra de cara que há resposta ali,
  // em vez de uma lista de títulos fechados que parece um índice vazio.
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-12 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,22rem)_1fr] gap-10 lg:gap-16 items-start">

          <FadeIn className="lg:sticky lg:top-32">
            <SectionLabel>Dúvidas Frequentes</SectionLabel>
            <SectionTitle>Perguntas que as famílias mais nos fazem</SectionTitle>
            <p className="text-text-soft leading-relaxed mb-8 text-pretty">
              Reunimos aqui, em linguagem direta, o que costuma pesar na decisão de contratar um plano funerário. Se a sua dúvida não estiver na lista, fale com a gente — atendemos a qualquer hora.
            </p>
            <a
              href={`tel:${PHONE_E164}`}
              className="inline-flex items-center gap-3 min-h-[44px] px-5 rounded-2xl bg-primary text-white font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-colors"
            >
              <Phone size={18} aria-hidden="true" />
              <span className="tabular">{PHONE}</span>
            </a>
          </FadeIn>

          <FadeIn delay={0.1}>
            <dl className="divide-y divide-gray-100 border-y border-gray-100">
              {HOME_FAQ.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.id}>
                    <dt>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-resposta-${item.id}`}
                        className="w-full flex items-start justify-between gap-6 text-left py-5 min-h-[44px] group"
                      >
                        <span className={`font-serif text-lg md:text-xl leading-snug transition-colors ${isOpen ? 'text-primary' : 'text-text-main group-hover:text-primary'}`}>
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`shrink-0 mt-1 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-primary border-primary text-white rotate-45' : 'border-gray-200 text-primary group-hover:border-primary'}`}
                        >
                          <Plus size={16} />
                        </span>
                      </button>
                    </dt>
                    {/* Todas as respostas ficam no HTML (o buscador lê as oito);
                        abrir e fechar é só CSS — ver .accordion-panel. */}
                    <dd id={`faq-resposta-${item.id}`} className="accordion-panel" data-open={isOpen}>
                      <div>
                        <div className="pb-6 pr-12 space-y-3 text-text-soft leading-relaxed text-pretty">
                          {item.answer.split('\n\n').map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    </dd>
                  </div>
                );
              })}
            </dl>
            <a
              href="/perguntas-frequentes"
              className="mt-6 inline-flex items-center gap-2 min-h-[48px] font-bold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
            >
              Ver todas as perguntas
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};

export default FaqSection;
