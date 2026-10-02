import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { FadeIn, SectionLabel, SectionTitle } from '../ui';
import { PLANS, formatMoney, formatPrice } from '../data/site';
import { PLAN_PATHS } from '../components/conversao/links';

/* Os planos (preço, adesão, itens) vêm de src/data/site.ts.

   Cada cartão tem dois caminhos: "Solicitar Proposta" leva ao formulário da
   home já com o plano escolhido (o evento `fenix:plano` avisa o formulário) e
   "Ver detalhes do plano" abre a página do plano. */
const escolherPlano = (id: string) => {
  window.dispatchEvent(new CustomEvent('fenix:plano', { detail: id }));
};

const Plans = () => {
  return (
    <section id="plans" className="py-12 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <SectionLabel>Prevenção e Cuidado</SectionLabel>
            <SectionTitle>Planos Funerários</SectionTitle>
            <p className="text-text-soft text-lg">Garantir a tranquilidade da sua família no futuro é um ato de amor no presente.</p>
          </FadeIn>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch max-w-5xl mx-auto">
          {PLANS.map((plan, i) => {
            const color = plan.highlight ? 'border-t-gold' : 'border-t-secondary';
            return (
            <FadeIn key={plan.id} delay={i * 0.1}>
              <div
                className={`relative p-7 sm:p-10 rounded-[3rem] border ${color} border-t-[5px] h-full flex flex-col transition-[transform,box-shadow] duration-500 hover:-translate-y-3 ${plan.highlight ? 'on-dark bg-primary text-white shadow-volumetric' : 'bg-white border-gray-100 shadow-premium'
                }`}>
                {plan.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 badge-popular z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
                    <Star size={11} fill="currentColor" aria-hidden="true" />
                    Mais escolhido
                  </div>
                )}
                <h3 className={`text-3xl font-serif mb-3 ${plan.highlight ? 'text-white' : 'text-text-main'}`}>{plan.name}</h3>
                <p className={`text-base mb-8 ${plan.highlight ? 'text-white/85' : 'text-text-soft'}`}>Adesão: {formatMoney(plan.adesao)}</p>
                {/* A caixa de preço precisa de tratamento por variante: o
                    branco translúcido só tem contraste sobre o cartão azul. */}
                <div className={`mb-8 p-6 rounded-2xl border ${plan.highlight ? 'bg-white/10 border-white/15' : 'bg-bg-light border-gray-100'}`}>
                  <span className="text-5xl font-bold tracking-tight tabular-nums">{formatPrice(plan.price)}</span>
                  <span className={`text-base ml-1 ${plan.highlight ? 'text-white/85' : 'text-text-soft'}`}>/mês</span>
                </div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-4">
                      <div className={`shrink-0 mt-1 w-5 h-5 rounded-full flex items-center justify-center ${plan.highlight ? 'bg-gold/20 text-gold' : 'bg-secondary/10 text-secondary'}`}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                      </div>
                      <span className={`text-base ${plan.highlight ? 'text-white/90' : 'text-text-soft'}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  onClick={() => escolherPlano(plan.id)}
                  data-evento={`clique_proposta_plano_${plan.id}`}
                  data-contexto={`plano-${plan.id}`}
                  data-origem="home-planos"
                  className={`w-full py-5 rounded-2xl font-bold text-lg text-center transition-all btn-shimmer active:scale-95 shadow-lg block ${plan.highlight ? 'bg-white text-primary hover:bg-bg-light shadow-white/10' : 'bg-primary text-white hover:bg-primary-dark shadow-primary/20'
                  }`}>
                  Solicitar Proposta<span className="sr-only"> do {plan.name}</span>
                </a>
                <a
                  href={PLAN_PATHS[plan.id]}
                  className={`mt-3 inline-flex items-center justify-center gap-2 min-h-[48px] rounded-2xl font-bold underline underline-offset-4 decoration-1 transition-colors ${plan.highlight ? 'text-white decoration-white/50 hover:decoration-white' : 'text-primary decoration-primary/40 hover:decoration-primary'}`}
                >
                  Ver detalhes do {plan.name}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </FadeIn>
            );
          })}
        </div>
        <p className="text-center mt-10">
          <a href="/planos/comparativo" className="inline-flex items-center gap-2 min-h-[48px] px-2 text-primary font-bold underline underline-offset-4 decoration-primary/40 hover:decoration-primary">
            Comparar os dois planos lado a lado
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
};

export default Plans;
