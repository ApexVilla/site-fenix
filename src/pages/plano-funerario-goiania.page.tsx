import { ArrowRight } from 'lucide-react';
import PageShell, { Prose } from '../layout/PageShell';
import { PLANS, SITE_NAME, SITE_URL } from '../data/site';
import { ORGANIZATION_ID, faqJsonLd } from '../jsonld';
import type { RouteMeta } from '../seo';
import {
  ADESAO,
  GUIDE_PATH,
  LOWEST_PRICE,
  MATRIZ,
  PLANS_SENTENCE,
  PLAN_PATHS,
  UNIT_PATHS,
  fullAddress,
  transladoOf,
  webPageJsonLd,
  type PageFaq,
} from '../components/unidades/dados';
import { FaqBlock, H2, PlanCards, UnitContactCard } from '../components/unidades/pecas';

/**
 * Landing para quem busca plano funerário em Goiânia.
 *
 * Regra desta página: a Fênix NÃO tem unidade em Goiânia. O atendimento é
 * feito pela matriz, em Aparecida de Goiânia (região metropolitana). Não
 * escreva "nossa loja em Goiânia" nem prometa tempo de chegada.
 */

const PATH = '/plano-funerario-goiania';
const plantao = MATRIZ.phones[0];
const WHATSAPP_MESSAGE = `Olá! Moro em Goiânia e quero saber mais sobre o plano funerário da ${SITE_NAME}.`;

export const route: RouteMeta = {
  title: `Plano funerário em Goiânia desde ${LOWEST_PRICE}/mês | Fênix`,
  description: `Plano funerário para quem mora em Goiânia, a partir de ${LOWEST_PRICE} por mês. Atendimento 24h pela matriz da Fênix, em Aparecida de Goiânia.`,
  breadcrumb: 'Plano funerário em Goiânia',
  keywords: 'plano funerário Goiânia, plano funerário Aparecida de Goiânia, funerária 24 horas Goiás, sala de velório Aparecida de Goiânia',
  sitemap: { priority: 0.9, changefreq: 'monthly' },
};

const FAQ: PageFaq[] = [
  {
    question: `A ${SITE_NAME} tem unidade em Goiânia?`,
    answer: `Não. A ${SITE_NAME} não tem unidade em Goiânia. A matriz fica em Aparecida de Goiânia, na região metropolitana: ${fullAddress(MATRIZ)}. É a matriz que atende as famílias de Goiânia.`,
    link: { label: `Unidade de ${MATRIZ.city}`, href: UNIT_PATHS.aparecida },
  },
  {
    question: 'Moro em Goiânia. Como faço o plano?',
    answer: `Você pode preencher a Inscrição Digital no site e concluir a adesão pelo WhatsApp, sem sair de casa. Se preferir, vá até a matriz, em Aparecida de Goiânia. Os planos são ${PLANS_SENTENCE}, com taxa de adesão de ${ADESAO}.`,
    link: { label: 'Fazer a Inscrição Digital', href: '/inscricao' },
  },
  {
    question: 'Para qual número ligo se o falecimento for em Goiânia?',
    answer: `Ligue para o plantão da matriz: ${plantao.display}. O telefone atende 24 horas por dia, todos os dias. A equipe orienta a família por telefone e explica os próximos passos.`,
    link: { label: 'O que fazer quando alguém falece', href: GUIDE_PATH },
  },
  {
    question: 'A sala de velório do plano fica em Goiânia?',
    answer:
      'Os planos Fênix e Ametista incluem sala de velório em Aparecida de Goiânia/Goiânia. O plantão informa a disponibilidade da sala e combina o horário do velório com a família.',
    link: { label: 'Sala de velório', href: '/servicos/sala-de-velorio' },
  },
];

export const jsonLd = [
  webPageJsonLd(PATH, 'Plano funerário em Goiânia'),
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}${PATH}#servico`,
    name: 'Plano funerário para quem mora em Goiânia',
    serviceType: 'Plano de assistência funerária familiar',
    provider: { '@id': ORGANIZATION_ID },
    areaServed: { '@type': 'City', name: 'Goiânia' },
    offers: PLANS.map((plan) => ({
      '@type': 'Offer',
      name: plan.name,
      description: plan.summary,
      price: plan.price.toFixed(2),
      priceCurrency: 'BRL',
      url: `${SITE_URL}${PLAN_PATHS[plan.id]}`,
    })),
  },
  faqJsonLd(FAQ, PATH),
];

const linkClass = 'inline-flex items-center gap-2 min-h-[48px] font-bold text-primary underline underline-offset-4 decoration-primary/35 hover:decoration-current';

export default function PlanoFunerarioGoiania() {
  return (
    <PageShell
      eyebrow="Goiânia e Aparecida de Goiânia"
      title="Plano funerário em Goiânia"
      lead={`Para quem mora em Goiânia: planos a partir de ${LOWEST_PRICE} por mês, com atendimento 24 horas pela matriz da ${SITE_NAME}, em Aparecida de Goiânia.`}
      cta={{
        title: 'Quer fazer o plano ou tirar uma dúvida?',
        text: 'Ligue para o plantão da matriz ou chame no WhatsApp. A equipe explica os planos com calma, sem compromisso.',
        whatsappMessage: WHATSAPP_MESSAGE,
      }}
    >
      <Prose className="max-w-3xl">
        <h2>Plano funerário para quem mora em Goiânia</h2>
        <p>
          Quem procura um plano funerário em Goiânia pode contar com a {SITE_NAME}. É importante dizer com clareza: <strong>não temos unidade em Goiânia</strong>. A nossa matriz fica
          em <a href={UNIT_PATHS.aparecida}>Aparecida de Goiânia</a>, cidade vizinha, na região metropolitana. É a matriz que atende as famílias de Goiânia.
        </p>
        <p>
          O plano existe para que a família não precise resolver custos e burocracia em um momento de dor. O titular pode incluir até 7 dependentes.
        </p>
      </Prose>

      <section aria-labelledby="goiania-planos" className="mt-14 md:mt-20">
        <H2 id="goiania-planos">Planos e valores</H2>
        <p className="max-w-3xl text-text-main text-[1.0625rem] leading-relaxed mb-8">
          São dois planos. Os dois incluem remoção, urna, cortejo, ornamentação e sala de velório em Aparecida de Goiânia/Goiânia. A taxa de adesão é de {ADESAO}.
        </p>
        <PlanCards />
        <ul className="mt-8 flex flex-col sm:flex-row flex-wrap gap-x-8 gap-y-1">
          {[
            { label: 'Comparar os dois planos', href: '/planos/comparativo' },
            { label: 'Fazer a Inscrição Digital', href: '/inscricao' },
            { label: 'Pedir uma proposta', href: '/#contact' },
          ].map((l) => (
            <li key={l.href}>
              <a href={l.href} className={linkClass}>
                {l.label}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Prose className="max-w-3xl mt-14 md:mt-20">
        <h2>O que muda de um plano para o outro</h2>
        <ul>
          {PLANS.map((plan) => (
            <li key={plan.id}>
              <a href={PLAN_PATHS[plan.id]}>{plan.name}</a>: {transladoOf(plan)}.
            </li>
          ))}
          <li>O Plano Ametista inclui ainda preparação do corpo (tanatopraxia), roupa e coroa de flores.</li>
        </ul>
        <p>
          Translado é o transporte entre cidades. Ele pesa na escolha de quem mora em Goiânia e tem família no interior. Veja como funciona o{' '}
          <a href="/servicos/translado-funerario">translado funerário</a>.
        </p>

        <h2>Carência e benefícios em vida</h2>
        <p>
          O serviço funerário tem carência de 90 dias. Por isso o plano é feito com antecedência, e não na hora da necessidade. Os descontos em clínicas e dentistas conveniados valem
          logo depois da primeira mensalidade paga.
        </p>

        <h2>Como contratar morando em Goiânia</h2>
        <ol>
          <li>
            Preencha a <a href="/inscricao">Inscrição Digital</a> com os dados do titular e dos dependentes.
          </li>
          <li>Conclua a adesão pelo WhatsApp com a matriz, em Aparecida de Goiânia.</li>
          <li>Se preferir o atendimento presencial, vá até a matriz, em Aparecida de Goiânia. O endereço está logo abaixo.</li>
        </ol>

        <h2>Sala de velório em Aparecida de Goiânia</h2>
        <p>
          Os planos Fênix e Ametista incluem sala de velório em Aparecida de Goiânia/Goiânia, com velas, flores ornamentais, castiçais, suporte e paramentos. O horário é combinado com a
          família no atendimento. Para saber a disponibilidade da sala, fale com o plantão. Veja mais em <a href="/servicos/sala-de-velorio">sala de velório</a>.
        </p>

        <h2>Falecimento em Goiânia: o que fazer</h2>
        <p>
          Ligue para o plantão da matriz:{' '}
          <a href={`tel:${plantao.tel}`} data-evento="clique_telefone" data-unidade={MATRIZ.id} className="tabular whitespace-nowrap">
            {plantao.display}
          </a>
          . O telefone atende 24 horas por dia, todos os dias. A equipe orienta a família por telefone, providencia a remoção e cuida da documentação necessária.
        </p>
        <p>
          O passo a passo está no guia <a href={GUIDE_PATH}>o que fazer quando alguém falece</a>.
        </p>
      </Prose>

      <section aria-labelledby="goiania-matriz" className="mt-14 md:mt-20">
        <H2 id="goiania-matriz">Quem atende Goiânia: a matriz, em Aparecida de Goiânia</H2>
        <div className="max-w-xl">
          <UnitContactCard unit={MATRIZ} heading="h3" pageLink id="goiania" />
        </div>
      </section>

      <section aria-labelledby="goiania-faq" className="max-w-3xl mt-14 md:mt-20">
        <H2 id="goiania-faq">Perguntas de quem mora em Goiânia</H2>
        <FaqBlock items={FAQ} more={{ label: 'Em quais cidades a Fênix Funerária atende?', href: '/perguntas-frequentes#cidades-atendidas' }} />
      </section>
    </PageShell>
  );
}
