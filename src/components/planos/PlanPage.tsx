import React from 'react';
import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import PageShell, { Prose } from '../../layout/PageShell';
import { WhatsAppIcon } from '../../ui';
import { UNITS, formatMoney, formatPrice, type Plan } from '../../data/site';
import PlanCtas, { PlanCtaBlock } from './PlanCtas';
import PlanFaq from './PlanFaq';
import {
  PLAN_PATHS,
  UNIT_PATHS,
  exclusiveFeatures,
  otherPlan,
  transladoOf,
  whatsappLink,
  whatsappMessage,
  type PageFaq,
} from './planData';

/**
 * Página de um plano (/planos/plano-fenix e /planos/plano-ametista).
 *
 * Preço, adesão e a lista de itens vêm de src/data/site.ts — a lista é
 * mostrada inteira e como está lá. O texto de cada plano (para quem é
 * indicado, translado, diferença para o outro) vem das props.
 */

export interface PlanPageProps {
  plan: Plan;
  title: string;
  lead: string;
  /** Parágrafos de "para quem é indicado" */
  audience: React.ReactNode;
  /** Parágrafos da seção de translado */
  translado: React.ReactNode;
  /** Parágrafos de "o que o outro plano tem de diferente" */
  difference: React.ReactNode;
  /** Serviços relacionados a este plano */
  services: readonly { label: string; href: string }[];
  faq: readonly PageFaq[];
  faqMore: { label: string; href: string };
}

const BLOG_LINKS = [
  { label: 'Plano funerário vale a pena? Prós e contras', href: '/blog/plano-funerario-vale-a-pena' },
  { label: 'Carência no plano funerário: o que é e como funciona', href: '/blog/carencia-plano-funerario' },
  { label: 'Quanto custa um funeral em Goiás?', href: '/blog/quanto-custa-um-funeral-em-goias' },
];

function Block({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-28">
      {children}
    </section>
  );
}

function LinkList({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-premium p-6 sm:p-7">
      <h3 className="font-serif text-xl text-text-main mb-2">{title}</h3>
      <ul className="divide-y divide-gray-100">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="flex items-center justify-between gap-4 min-h-[48px] py-3 font-bold text-primary hover:text-primary-dark transition-colors">
              {link.label}
              <ArrowRight size={16} aria-hidden="true" className="shrink-0 opacity-60" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PlanPage({ plan, title, lead, audience, translado, difference, services, faq, faqMore }: PlanPageProps) {
  const other = otherPlan(plan.id);
  const exclusive = exclusiveFeatures(plan);
  const message = whatsappMessage(plan);

  return (
    <PageShell eyebrow="Planos funerários" title={title} lead={lead} cta={false}>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_22rem] gap-10 lg:gap-14 items-start">
        {/* ===== RESUMO: preço, adesão e os três caminhos de contato ===== */}
        <aside aria-labelledby="resumo" className="lg:order-2 lg:sticky lg:top-28 bg-white rounded-3xl border border-gray-100 border-t-[5px] border-t-gold shadow-premium p-6 sm:p-8">
          {plan.highlight && (
            <p className="badge-popular inline-flex items-center gap-1.5 mb-4">
              <Star size={11} fill="currentColor" aria-hidden="true" />
              Mais escolhido
            </p>
          )}
          <h2 id="resumo" className="font-serif text-2xl text-text-main mb-4">
            {plan.name}
          </h2>
          <p className="mb-1">
            <span className="text-5xl font-bold tracking-tight tabular-nums text-primary">{formatPrice(plan.price)}</span>
            <span className="text-base ml-1 text-text-soft">/mês</span>
          </p>
          <p className="text-text-soft mb-6">
            Adesão: <span className="font-bold text-text-main tabular">{formatMoney(plan.adesao)}</span>
          </p>
          <ul className="space-y-2.5 mb-7 text-text-main">
            {[transladoOf(plan), 'Titular e até 7 dependentes', 'Plantão 24 horas, todos os dias'].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 size={18} aria-hidden="true" className="shrink-0 mt-1 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <PlanCtas plan={plan} origem="resumo" stacked />
        </aside>

        {/* ===== CONTEÚDO ===== */}
        <div className="lg:order-1 min-w-0 space-y-12 md:space-y-14">
          <Block id="para-quem">
            <Prose>
              <h2 id="para-quem">Para quem o {plan.name} é indicado</h2>
              {audience}
            </Prose>
          </Block>

          <Block id="itens">
            <Prose>
              <h2 id="itens">O que o {plan.name} inclui</h2>
              <p>
                Esta é a lista completa de itens do {plan.name}, do jeito que consta no plano. Uma mensalidade de{' '}
                <strong>{formatPrice(plan.price)}</strong> vale para o titular e para os dependentes.
              </p>
            </Prose>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 bg-white rounded-3xl border border-gray-100 shadow-premium p-6 sm:p-8">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-text-main">
                  <CheckCircle2 size={18} aria-hidden="true" className="shrink-0 mt-1 text-primary" />
                  <span>
                    {feature}
                    {exclusive.includes(feature) && (
                      <span className="block text-xs font-bold uppercase tracking-wide text-primary-dark">Só no {plan.name}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-text-soft">
              Tem dúvida sobre algum item da lista, ou sobre algo que não aparece nela? Pergunte à unidade antes de contratar: a equipe explica em poucos minutos.
            </p>
          </Block>

          <Block id="translado">
            <Prose>
              <h2 id="translado">O plano funerário cobre translado?</h2>
              {translado}
              <p>
                Entenda melhor em <a href="/servicos/translado-funerario">como funciona o translado funerário</a>.
              </p>
            </Prose>
          </Block>

          <Block id="dependentes">
            <Prose>
              <h2 id="dependentes">Plano funerário para a família: até 7 dependentes</h2>
              <p>
                O {plan.name} é um plano funerário com dependentes: a mesma mensalidade de {formatPrice(plan.price)} cobre o titular e até 7
                pessoas da família. Na Inscrição Digital você informa o nome e o parentesco de cada uma — cônjuge, filhos, pais, irmãos, netos,
                avós ou outro vínculo.
              </p>
              <p>
                As regras sobre quem pode ser dependente, limite de idade e inclusão de mais pessoas estão no contrato; a unidade confirma em
                poucos minutos, pelo telefone ou WhatsApp.
              </p>
            </Prose>
          </Block>

          <Block id="carencia">
            <Prose>
              <h2 id="carencia">Carência do {plan.name}</h2>
              <p>
                A carência do serviço funerário é de <strong>90 dias</strong>, contados a partir da adesão. Por isso o plano é contratado com
                antecedência, e não na hora da necessidade.
              </p>
              <p>
                Já os descontos em clínicas e dentistas valem logo depois do pagamento da primeira mensalidade. Veja mais em{' '}
                <a href="/blog/carencia-plano-funerario">carência no plano funerário: o que é e como funciona</a>.
              </p>
            </Prose>
          </Block>

          <Block id="beneficios">
            <Prose>
              <h2 id="beneficios">Benefícios em vida: clínicas e dentistas conveniados</h2>
              <p>
                O {plan.name} também serve para o dia a dia. Ele dá acesso a clínicas e dentistas conveniados, com descontos em exames,
                consultas e procedimentos. Não é plano de saúde: o benefício é o desconto na rede conveniada.
              </p>
              <p>
                A lista de parceiros é informada pela unidade responsável pelo seu plano. Antes de marcar a consulta, fale com a unidade e diga
                qual especialidade você procura.
              </p>
            </Prose>
          </Block>

          <Block id="preco">
            <Prose>
              <h2 id="preco">Quanto custa o plano funerário: preço mensal e adesão</h2>
              <p>
                O preço do {plan.name} é de <strong>{formatPrice(plan.price)} por mês</strong>. A adesão é de{' '}
                <strong>{formatMoney(plan.adesao)}</strong>, um valor do início do contrato, separado da mensalidade.
              </p>
              <p>
                Na Inscrição Digital você escolhe o dia de vencimento e a forma de pagamento da mensalidade. Reajuste, atraso, multa e
                cancelamento são condições do contrato; a unidade confirma cada uma em poucos minutos, antes de você assinar.
              </p>
            </Prose>
          </Block>

          <Block id="como-contratar">
            <Prose>
              <h2 id="como-contratar">Como contratar o {plan.name}</h2>
              <p>
                Há dois caminhos. Pela <a href="/inscricao">Inscrição Digital</a>, você preenche os dados do titular e dos dependentes aqui no
                site, em poucos minutos, e conclui a adesão pelo WhatsApp com a unidade de sua preferência. Se preferir, vá a uma das três
                unidades e faça a adesão com a nossa equipe.
              </p>
            </Prose>
            <ul className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {UNITS.map((unit) => (
                <li key={unit.id} className="bg-white rounded-3xl border border-gray-100 shadow-premium p-5 flex flex-col">
                  <h3 className="font-serif text-lg text-text-main leading-snug">
                    <a href={UNIT_PATHS[unit.id]} className="inline-flex items-center min-h-[48px] underline underline-offset-4 decoration-primary/35 hover:decoration-current">
                      {unit.city}
                    </a>
                  </h3>
                  <p className="text-sm text-text-soft mb-3">
                    {unit.label} · {unit.address}
                  </p>
                  <div className="mt-auto flex flex-col">
                    <a
                      href={`tel:${unit.phones[0].tel}`}
                      data-evento="clique_telefone"
                      data-unidade={unit.id}
                      data-contexto={`plano-${plan.id}`}
                      data-origem="como-contratar"
                      className="inline-flex items-center min-h-[48px] font-bold text-primary tabular hover:underline"
                    >
                      {unit.phones[0].label}: {unit.phones[0].display}
                    </a>
                    <a
                      href={whatsappLink(message, unit)}
                      target="_blank"
                      rel="noopener"
                      data-evento="clique_whatsapp"
                      data-unidade={unit.id}
                      data-contexto={`plano-${plan.id}`}
                      data-origem="como-contratar"
                      className="inline-flex items-center gap-2 min-h-[48px] font-bold text-primary hover:underline"
                    >
                      <WhatsAppIcon size={18} />
                      <span>
                        WhatsApp de {unit.city}
                        <span className="sr-only"> (abre em nova aba)</span>
                      </span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="outro-plano">
            <Prose>
              <h2 id="outro-plano">O que o {other.name} tem de diferente</h2>
              {difference}
              <p>
                Veja os dois lado a lado no <a href="/planos/comparativo">comparativo {plan.id === 'fenix' ? `${plan.name} × ${other.name}` : `${other.name} × ${plan.name}`}</a>{' '}
                ou conheça o <a href={PLAN_PATHS[other.id]}>{other.name}</a>.
              </p>
            </Prose>
          </Block>

          <PlanFaq title={`Perguntas sobre o ${plan.name}`} items={faq} more={faqMore} />

          <section aria-labelledby="leia-tambem" className="scroll-mt-28">
            <h2 id="leia-tambem" className="font-serif text-[1.6rem] sm:text-3xl text-text-main leading-tight tracking-[-0.01em] mb-6">
              Para continuar
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <LinkList
                title="Planos e unidades"
                links={[
                  { label: 'Comparativo dos planos', href: '/planos/comparativo' },
                  { label: other.name, href: PLAN_PATHS[other.id] },
                  ...UNITS.map((unit) => ({ label: `Unidade de ${unit.city}`, href: UNIT_PATHS[unit.id] })),
                ]}
              />
              <LinkList title="Serviços e leituras" links={[...services, ...BLOG_LINKS]} />
            </div>
          </section>
        </div>
      </div>

      <div className="mt-14 md:mt-20">
        <PlanCtaBlock
          plan={plan}
          title={`Quer contratar o ${plan.name}?`}
          text="Faça a Inscrição Digital em poucos minutos ou tire as dúvidas antes com a nossa equipe. O plantão atende 24 horas por dia, todos os dias."
        />
      </div>
    </PageShell>
  );
}
