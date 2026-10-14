import { PLANS, SITE_URL, UNITS, formatMoney, formatPrice, type Plan, type Unit } from '../../data/site';
import { ORGANIZATION_ID, type JsonLd } from '../../jsonld';

/**
 * Dados derivados para as páginas de planos (/planos, /planos/plano-fenix,
 * /planos/plano-ametista, /planos/comparativo).
 *
 * Nada aqui acrescenta item, preço ou regra: tudo é lido de PLANS, em
 * src/data/site.ts. Este módulo só organiza a lista (o que é comum, o que é
 * translado, o que só um plano tem) para a tela e para o JSON-LD.
 */

export type PlanId = Plan['id'];

export const PLAN_PATHS: Record<PlanId, string> = {
  fenix: '/planos/plano-fenix',
  ametista: '/planos/plano-ametista',
};

export const UNIT_PATHS: Record<Unit['id'], string> = {
  aparecida: '/funeraria-aparecida-de-goiania',
  catalao: '/funeraria-catalao',
  ipameri: '/funeraria-ipameri',
};

export function getPlan(id: PlanId): Plan {
  const plan = PLANS.find((p) => p.id === id);
  if (!plan) throw new Error(`Plano desconhecido: ${id}`);
  return plan;
}

export const otherPlan = (id: PlanId): Plan => getPlan(id === 'fenix' ? 'ametista' : 'fenix');

/* ========== LEITURA DA LISTA DE ITENS ========== */

const TRANSLADO = /^Translado\s+/i;

const isTranslado = (feature: string) => TRANSLADO.test(feature);

/** Item de translado do plano, como está em site.ts ("Translado até 280,00 KM"). */
export const transladoOf = (plan: Plan) => plan.features.find(isTranslado) ?? '';

/** Só o alcance, com inicial maiúscula ("Até 280,00 KM"). */
function transladoReach(plan: Plan) {
  const reach = transladoOf(plan).replace(TRANSLADO, '');
  return reach.charAt(0).toUpperCase() + reach.slice(1);
}

/** Itens que este plano tem e o outro não (o translado fica de fora: os dois têm, com alcances diferentes). */
export function exclusiveFeatures(plan: Plan): string[] {
  const other = otherPlan(plan.id);
  return plan.features.filter((f) => !isTranslado(f) && !other.features.includes(f));
}

/* ========== TABELA COMPARATIVA ========== */

export interface ComparisonRow {
  label: string;
  /** `true`/`false` = incluído ou não; texto = valor do item naquele plano */
  values: Record<PlanId, boolean | string>;
  /** A linha é diferente entre os planos */
  differs: boolean;
  /** Plano que tem o item sozinho (quando só um tem) */
  onlyIn?: PlanId;
}

/** Linhas do comparativo, na ordem do plano mais completo. Geradas de PLANS. */
export function comparisonRows(): ComparisonRow[] {
  const fenix = getPlan('fenix');
  const ametista = getPlan('ametista');
  const rows: ComparisonRow[] = [
    {
      label: 'Mensalidade',
      values: { fenix: `${formatPrice(fenix.price)}/mês`, ametista: `${formatPrice(ametista.price)}/mês` },
      differs: fenix.price !== ametista.price,
    },
    {
      label: 'Adesão',
      values: { fenix: formatMoney(fenix.adesao), ametista: formatMoney(ametista.adesao) },
      differs: fenix.adesao !== ametista.adesao,
    },
  ];

  // O plano com mais itens dita a ordem; o que só o outro tiver entra no fim.
  const [base, rest] = ametista.features.length >= fenix.features.length ? [ametista, fenix] : [fenix, ametista];
  const ordered = [...base.features, ...rest.features.filter((f) => !isTranslado(f) && !base.features.includes(f))];

  for (const feature of ordered) {
    if (isTranslado(feature)) {
      const values = { fenix: transladoReach(fenix), ametista: transladoReach(ametista) };
      rows.push({ label: 'Translado', values, differs: values.fenix !== values.ametista });
      continue;
    }
    const inFenix = fenix.features.includes(feature);
    const inAmetista = ametista.features.includes(feature);
    rows.push({
      label: feature,
      values: { fenix: inFenix, ametista: inAmetista },
      differs: inFenix !== inAmetista,
      onlyIn: inFenix === inAmetista ? undefined : inFenix ? 'fenix' : 'ametista',
    });
  }
  return rows;
}

/* ========== WHATSAPP ========== */

/** Mensagem que já vai escrita no WhatsApp. Sem plano: pedido geral. */
export const whatsappMessage = (plan?: Plan) =>
  plan ? `Olá! Quero saber mais sobre o ${plan.name}.` : 'Olá! Quero saber mais sobre os planos funerários da Fênix.';

/** Link direto para o WhatsApp de uma unidade (padrão: matriz). O número vem de site.ts. */
export const whatsappLink = (message: string, unit: Unit = UNITS[0]) =>
  `https://wa.me/${unit.whatsapp}?text=${encodeURIComponent(message)}`;

/** Valor do atributo `data-evento` do botão de inscrição de cada plano (lido pelo módulo de medição). */
export const propostaEvento = (plan: Plan) => `clique_proposta_plano_${plan.id}`;

/* ========== PERGUNTAS DA PÁGINA ========== */

export interface PageFaq {
  question: string;
  /** Texto puro; parágrafos separados por "\n\n" */
  answer: string;
}

/* ========== JSON-LD ========== */

/**
 * Service + Offer de um plano. A mensalidade vai como UnitPriceSpecification
 * por mês; a adesão, como uma segunda especificação de preço, com nome.
 * Sem AggregateRating nem Review.
 */
export function planJsonLd(plan: Plan): JsonLd {
  const url = `${SITE_URL}${PLAN_PATHS[plan.id]}`;
  const price = plan.price.toFixed(2);

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#plano`,
    name: plan.name,
    serviceType: plan.serviceType,
    description: plan.summary,
    url,
    provider: { '@id': ORGANIZATION_ID },
    offers: {
      '@type': 'Offer',
      '@id': `${url}#oferta`,
      name: plan.name,
      url,
      description: `Mensalidade de ${formatMoney(plan.price)}. Taxa de adesão de ${formatMoney(plan.adesao)}, cobrada à parte da mensalidade.`,
      price,
      priceCurrency: 'BRL',
      availability: 'https://schema.org/InStock',
      seller: { '@id': ORGANIZATION_ID },
      priceSpecification: [
        {
          '@type': 'UnitPriceSpecification',
          name: 'Mensalidade',
          price,
          priceCurrency: 'BRL',
          unitCode: 'MON',
          unitText: 'mês',
          billingDuration: 1,
          billingIncrement: 1,
          referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
        },
        {
          '@type': 'PriceSpecification',
          name: 'Taxa de adesão',
          description: 'Valor do início do contrato, separado da mensalidade.',
          price: plan.adesao.toFixed(2),
          priceCurrency: 'BRL',
        },
      ],
    },
  };
}

/** Lista dos planos, para a página /planos (os detalhes de cada um ficam na página do plano). */
export function planListJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_URL}/planos#lista`,
    name: 'Planos funerários da Fênix Funerária',
    numberOfItems: PLANS.length,
    itemListElement: PLANS.map((plan, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: plan.name,
      url: `${SITE_URL}${PLAN_PATHS[plan.id]}`,
    })),
  };
}
