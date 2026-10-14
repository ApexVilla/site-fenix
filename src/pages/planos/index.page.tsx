import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import type { RouteMeta } from '../../seo';
import { faqJsonLd } from '../../jsonld';
import PageShell, { Prose } from '../../layout/PageShell';
import { PLANS, UNITS, formatMoney, formatPrice } from '../../data/site';
import { PlanCtaBlock } from '../../components/planos/PlanCtas';
import PlanFaq from '../../components/planos/PlanFaq';
import {
  PLAN_PATHS,
  UNIT_PATHS,
  exclusiveFeatures,
  getPlan,
  planListJsonLd,
  propostaEvento,
  transladoOf,
  type PageFaq,
} from '../../components/planos/planData';

const fenix = getPlan('fenix');
const ametista = getPlan('ametista');
const cheapest = PLANS.reduce((a, b) => (b.price < a.price ? b : a));
const priciest = PLANS.reduce((a, b) => (b.price > a.price ? b : a));
/** Itens que estão nos dois planos, na ordem de site.ts */
const common = fenix.features.filter((f) => ametista.features.includes(f));

export const route: RouteMeta = {
  title: 'Planos funerários em Goiás: preços e coberturas | Fênix',
  description: `Planos funerários em Goiás a partir de ${formatPrice(cheapest.price)} por mês, com até 7 dependentes, translado e descontos em clínicas. Compare o Plano Fênix e o Plano Ametista.`,
  breadcrumb: 'Planos',
  sitemap: { priority: 0.9, changefreq: 'monthly' },
  keywords:
    'plano funerário Goiás, plano funerário Aparecida de Goiânia, plano funerário preço, plano funerário mensal, plano funerário família, plano funerário com dependentes, quanto custa um plano funerário, plano funerário barato, plano funerário cobre translado',
};

const FAQ: readonly PageFaq[] = [
  {
    question: 'Qual é o plano funerário mais barato da Fênix?',
    answer: `É o ${cheapest.name}, de ${formatPrice(cheapest.price)} por mês, com adesão de ${formatMoney(cheapest.adesao)}. Ele cobre o titular e até 7 dependentes e inclui translado de até 280 km.\n\nO ${priciest.name} custa ${formatPrice(priciest.price)} por mês e tem cobertura maior: translado em todo o estado de Goiás e Brasília, tanatopraxia, roupa e coroa de flores.`,
  },
  {
    question: 'O preço do plano muda conforme o número de dependentes?',
    answer: `Não, até o limite do plano: a mensalidade de ${formatPrice(fenix.price)} (${fenix.name}) ou de ${formatPrice(ametista.price)} (${ametista.name}) cobre o titular e até 7 dependentes.\n\nSe a sua família tem mais de 7 pessoas, fale com a unidade antes de contratar. As condições para incluir mais gente estão no contrato, e a equipe confirma em poucos minutos.`,
  },
  {
    question: 'Plano funerário é a mesma coisa que seguro de vida ou plano de saúde?',
    answer:
      'Não. O plano funerário é uma prestação de serviço: quando a família precisa, a Fênix realiza os serviços que estão na lista do plano. Pagamento de indenização em dinheiro não aparece na lista de itens dos planos.\n\nTambém não é plano de saúde. Os benefícios em vida são descontos em clínicas e dentistas conveniados.',
  },
];

export const jsonLd = [planListJsonLd(), faqJsonLd(FAQ, '/planos')];

const H2 = 'font-serif text-[1.6rem] sm:text-3xl text-text-main leading-tight tracking-[-0.01em] text-balance';

export default function Planos() {
  return (
    <PageShell
      eyebrow="Prevenção e cuidado"
      title="Planos funerários em Goiás para toda a família"
      lead={`Dois planos, uma mensalidade para o titular e até 7 dependentes. O ${fenix.name} custa ${formatPrice(fenix.price)} por mês e o ${ametista.name}, ${formatPrice(ametista.price)} por mês.`}
      cta={false}
    >
      <div className="space-y-14 md:space-y-20">
        <Prose className="max-w-3xl">
          <p>
            A Fênix Funerária tem dois planos funerários em Goiás, com unidades em Aparecida de Goiânia, Catalão e Ipameri e plantão 24 horas.
            Você paga uma mensalidade fixa e, quando a família precisar, a Fênix assume os serviços previstos no plano. Ninguém precisa reunir
            dinheiro nem correr atrás de burocracia no momento mais difícil.
          </p>
          <p>
            Veja abaixo o preço e o que muda de um plano para o outro. Se preferir, vá direto ao{' '}
            <a href="/planos/comparativo">comparativo item a item</a>.
          </p>
        </Prose>

        {/* ===== OS DOIS PLANOS ===== */}
        <section aria-labelledby="os-planos" className="scroll-mt-28">
          <h2 id="os-planos" className={`${H2} mb-8`}>
            Plano funerário mensal: escolha entre Fênix e Ametista
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl">
            {PLANS.map((plan) => {
              const exclusive = exclusiveFeatures(plan);
              const highlights = [transladoOf(plan), ...exclusive];
              return (
                <article
                  key={plan.id}
                  aria-labelledby={`plano-${plan.id}`}
                  className={`flex flex-col bg-white rounded-3xl border border-gray-100 border-t-[5px] shadow-premium p-6 sm:p-8 ${
                    plan.highlight ? 'border-t-gold' : 'border-t-secondary'
                  }`}
                >
                  {plan.highlight && (
                    <p className="badge-popular self-start inline-flex items-center gap-1.5 mb-4">
                      <Star size={11} fill="currentColor" aria-hidden="true" />
                      Mais escolhido
                    </p>
                  )}
                  <h3 id={`plano-${plan.id}`} className="font-serif text-2xl sm:text-3xl text-text-main mb-4">
                    {plan.name}
                  </h3>
                  <p className="mb-1">
                    <span className="text-5xl font-bold tracking-tight tabular-nums text-primary">{formatPrice(plan.price)}</span>
                    <span className="text-base ml-1 text-text-soft">/mês</span>
                  </p>
                  <p className="text-text-soft mb-6">
                    Adesão: <span className="font-bold text-text-main tabular">{formatMoney(plan.adesao)}</span>
                  </p>
                  <ul className="space-y-3 mb-4 text-text-main">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 size={18} aria-hidden="true" className="shrink-0 mt-1 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-text-soft mb-8">
                    Mais os {common.length} itens que os dois planos têm em comum, listados <a href="#em-comum" className="font-bold text-primary underline underline-offset-4 decoration-primary/35">logo abaixo</a>.
                  </p>
                  <div className="mt-auto flex flex-col gap-3">
                    <a
                      href={PLAN_PATHS[plan.id]}
                      className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-2xl border-2 border-primary/25 text-primary font-bold text-center hover:bg-bg-light transition-colors"
                    >
                      Ver o {plan.name} completo <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
                    </a>
                    <a
                      href="/inscricao"
                      data-evento={propostaEvento(plan)}
                      data-contexto={`plano-${plan.id}`}
                      data-origem="cartao-plano"
                      className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-2xl bg-primary text-white font-bold text-center hover:bg-primary-dark transition-colors"
                    >
                      Fazer a Inscrição Digital
                      <span className="sr-only"> do {plan.name}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ===== O QUE É COMUM ===== */}
        <section id="em-comum" aria-labelledby="em-comum-titulo" className="scroll-mt-28">
          <h2 id="em-comum-titulo" className={`${H2} mb-3`}>
            O que os dois planos incluem
          </h2>
          <p className="text-text-soft max-w-3xl mb-6">
            Estes itens estão no {fenix.name} e no {ametista.name}, do jeito que constam nos planos.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 bg-white rounded-3xl border border-gray-100 shadow-premium p-6 sm:p-8 max-w-5xl">
            {common.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-text-main">
                <CheckCircle2 size={18} aria-hidden="true" className="shrink-0 mt-1 text-primary" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <Prose className="max-w-3xl">
          <h2 id="quanto-custa">Quanto custa um plano funerário na Fênix</h2>
          <p>
            O preço do plano funerário é de <strong>{formatPrice(fenix.price)} por mês</strong> no {fenix.name} e de{' '}
            <strong>{formatPrice(ametista.price)} por mês</strong> no {ametista.name}. Nos dois, a adesão é de {formatMoney(fenix.adesao)}, um valor do
            início do contrato, separado da mensalidade.
          </p>
          <p>
            Para ter uma ideia do que o plano evita, leia <a href="/blog/quanto-custa-um-funeral-em-goias">quanto custa um funeral em Goiás</a>{' '}
            e <a href="/blog/plano-funerario-vale-a-pena">se o plano funerário vale a pena</a>. Reajuste, atraso e cancelamento são condições
            do contrato; a unidade confirma cada uma em poucos minutos.
          </p>

          <h2 id="familia">Plano funerário para a família, com dependentes</h2>
          <p>
            Os dois são planos funerários com dependentes: uma única mensalidade cobre o titular e até 7 pessoas da família. As regras sobre
            quem pode ser dependente estão no contrato; a unidade confirma para o seu caso.
          </p>

          <h2 id="translado">O plano funerário cobre translado?</h2>
          <p>
            Sim, e é aqui que os planos mais se diferenciam. O {fenix.name} cobre translado de até 280 km. O {ametista.name} cobre até
            380 km rodados. Saiba mais em <a href="/servicos/translado-funerario">translado funerário</a>.
          </p>

          <h2 id="carencia">Carência e benefícios em vida</h2>
          <p>
            A carência do serviço funerário é de 90 dias, contados a partir da adesão. Os descontos em clínicas e dentistas conveniados valem
            logo depois do pagamento da primeira mensalidade. Entenda em{' '}
            <a href="/blog/carencia-plano-funerario">carência no plano funerário</a>.
          </p>

          <h2 id="como-contratar">Como contratar</h2>
          <p>
            Pela <a href="/inscricao">Inscrição Digital</a>, você preenche os dados do titular e dos dependentes em poucos minutos e conclui a
            adesão pelo WhatsApp. Se preferir o atendimento presencial, procure uma das unidades:
          </p>
          <ul>
            {UNITS.map((unit) => (
              <li key={unit.id}>
                <a href={UNIT_PATHS[unit.id]}>Fênix Funerária em {unit.city}</a> — {unit.address}
              </li>
            ))}
          </ul>
        </Prose>

        <div className="max-w-5xl">
          <PlanFaq
            title="Perguntas sobre os planos funerários"
            items={FAQ}
            more={{
              label: 'Veja "Quanto custa um plano funerário na Fênix?" e outras respostas nas perguntas frequentes',
              href: '/perguntas-frequentes#quanto-custa',
            }}
          />
        </div>

        <PlanCtaBlock
          title="Proteja a sua família hoje"
          text="Faça a Inscrição Digital em poucos minutos ou tire as dúvidas antes com a nossa equipe. O plantão atende 24 horas por dia, todos os dias."
        />
      </div>
    </PageShell>
  );
}
