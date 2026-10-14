import { PLANS, SITE_NAME, SITE_URL, UNITS, formatMoney, formatPrice, type Plan, type Unit } from '../../data/site';
import { ORGANIZATION_ID, WEBSITE_ID, type JsonLd } from '../../jsonld';
import type { RouteMeta } from '../../seo';

/**
 * Dados das páginas de unidade, da landing de Goiânia e da página de contato.
 *
 * Nenhum fato de negócio mora aqui: endereço, telefones, WhatsApp, fotos e
 * preços vêm de src/data/site.ts. Este arquivo só guarda o que é próprio das
 * páginas — a URL de cada unidade, os textos que mudam de uma cidade para a
 * outra e os dados estruturados.
 *
 * O que ainda depende de confirmação do cliente (coordenadas, horário
 * comercial, cidades vizinhas, sala de velório nas filiais) NÃO aparece nas
 * páginas: está listado em content/confirmar/unidades.md.
 */

export type UnitId = Unit['id'];

/* ========== URLS ========== */

export const UNIT_PATHS: Record<UnitId, string> = {
  aparecida: '/funeraria-aparecida-de-goiania',
  catalao: '/funeraria-catalao',
  ipameri: '/funeraria-ipameri',
};

export const PLAN_PATHS: Record<Plan['id'], string> = {
  fenix: '/planos/plano-fenix',
  ametista: '/planos/plano-ametista',
};

export const GUIDE_PATH = '/o-que-fazer-quando-alguem-falece';

export function getUnit(id: UnitId): Unit {
  const unit = UNITS.find((u) => u.id === id);
  if (!unit) throw new Error(`Unidade desconhecida: ${id}`);
  return unit;
}

export const MATRIZ = getUnit('aparecida');

/* ========== LINKS DE CONTATO ========== */

/** Link real do WhatsApp da unidade, com a mensagem já escrita citando a unidade. */
export function whatsappLink(unit: Unit, message = `Olá! Vim pelo site e quero falar com a unidade de ${unit.city} da ${SITE_NAME}.`) {
  return `https://wa.me/${unit.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** "Av. B, s/n - St. Araguaia, Aparecida de Goiânia - GO, CEP 74981-150" */
export const fullAddress = (unit: Unit) => `${unit.address}, ${unit.city} - GO, CEP ${unit.cep}`;

/** Nome da unidade como aparece no NAP — igual ao `name` do JSON-LD de src/jsonld.ts. */
export const unitName = (unit: Unit) => `${SITE_NAME} — ${unit.city}`;

/* ========== PREÇOS (sempre lidos de site.ts) ========== */

export const LOWEST_PRICE = formatPrice(Math.min(...PLANS.map((p) => p.price)));

/** "Plano Fênix (R$ 53 por mês) e Plano Ametista (R$ 85 por mês)" */
export const PLANS_SENTENCE = PLANS.map((p) => `${p.name} (${formatPrice(p.price)} por mês)`).join(' e ');

/** "R$ 150,00" — a adesão é a mesma nos dois planos. */
export const ADESAO = formatMoney(PLANS[0].adesao);

/** O item de translado de cada plano, como está escrito em site.ts. */
export const transladoOf = (plan: Plan) => plan.features.find((f) => f.startsWith('Translado')) ?? '';

/* ========== METADADOS DA ROTA ========== */

const TITLES: Record<UnitId, string> = {
  aparecida: 'Funerária em Aparecida de Goiânia 24h | Fênix Funerária',
  catalao: 'Funerária em Catalão 24 horas | Fênix Funerária',
  ipameri: 'Funerária em Ipameri 24 horas | Fênix Funerária',
};

const KEYWORDS: Record<UnitId, string> = {
  aparecida:
    'funerária Aparecida de Goiânia, funerária 24 horas Goiás, funerária plantão agora, funerária perto de mim, plano funerário Aparecida de Goiânia, sala de velório Aparecida de Goiânia',
  catalao: 'funerária Catalão, funerária 24 horas Goiás, funerária plantão agora, funerária perto de mim, plano funerário Catalão',
  ipameri: 'funerária Ipameri, funerária 24 horas Goiás, funerária plantão agora, funerária perto de mim, plano funerário Ipameri',
};

export function unitRoute(id: UnitId): RouteMeta {
  const unit = getUnit(id);
  return {
    title: TITLES[id],
    description: `Funerária em ${unit.city} com plantão 24 horas: ${unit.phones[0].display}. Endereço, telefones, WhatsApp e planos a partir de ${LOWEST_PRICE} por mês.`,
    breadcrumb: unit.city,
    keywords: KEYWORDS[id],
    ogImage: `/${unit.images[0]}.jpg`,
    ogImageAlt: `Unidade da ${SITE_NAME} em ${unit.city}, Goiás`,
    sitemap: { priority: 0.9, changefreq: 'monthly' },
  };
}

/* ========== PERGUNTAS DE CADA UNIDADE ========== */

export interface PageFaq {
  question: string;
  /** Texto puro — é o mesmo que vai para o JSON-LD (FAQPage). */
  answer: string;
  /** Link exibido depois da resposta (só na página; não entra no JSON-LD). */
  link?: { label: string; href: string };
}

const phonesSentence = (unit: Unit) => unit.phones.map((p) => `${p.label}: ${p.display}`).join('. ');

/** Perguntas próprias da unidade. Não repetem as de src/data/faqCentral.ts. */
export function unitFaq(unit: Unit): PageFaq[] {
  const matriz = unit.id === 'aparecida';
  return [
    {
      question: `Onde fica a ${SITE_NAME} em ${unit.city}?`,
      answer: `A unidade de ${unit.city} fica na ${fullAddress(unit)}. O botão "Como chegar" desta página abre o endereço no Google Maps.`,
    },
    {
      question: `A funerária de ${unit.city} atende de madrugada, no domingo e no feriado?`,
      answer: `Sim. O plantão da unidade de ${unit.city} atende 24 horas por dia, todos os dias. ${phonesSentence(unit)}.`,
      link: { label: 'O que fazer quando alguém falece', href: GUIDE_PATH },
    },
    {
      question: `Posso fazer o plano funerário na unidade de ${unit.city}?`,
      answer: `Pode. A equipe da unidade de ${unit.city} faz a adesão ao ${PLANS_SENTENCE}. A taxa de adesão é de ${ADESAO}. Se preferir, preencha a Inscrição Digital no site e conclua pelo WhatsApp da unidade.`,
      link: { label: 'Fazer a Inscrição Digital', href: '/inscricao' },
    },
    matriz
      ? {
          question: `A sala de velório do plano fica em ${unit.city}?`,
          answer:
            'Os planos Fênix e Ametista incluem sala de velório em Aparecida de Goiânia/Goiânia. Fale com o plantão para saber a disponibilidade da sala e combinar o horário do velório.',
          link: { label: 'Sala de velório', href: '/servicos/sala-de-velorio' },
        }
      : {
          question: `Onde é feito o velório em ${unit.city}?`,
          answer: `A sala de velório que consta nos planos fica em Aparecida de Goiânia/Goiânia. Para velórios em ${unit.city}, fale com o plantão da unidade: a equipe informa os locais disponíveis e ajuda a família a organizar a despedida.`,
          link: { label: 'Sala de velório', href: '/servicos/sala-de-velorio' },
        },
    {
      question: `A unidade de ${unit.city} atende pelo WhatsApp?`,
      answer: `Sim. O botão de WhatsApp desta página abre a conversa direto com a unidade de ${unit.city}. Em caso de falecimento, prefira ligar para o plantão: por telefone o atendimento começa na hora.`,
    },
  ];
}

/* ========== DADOS ESTRUTURADOS ========== */

/* Estes três auxiliares repetem os de src/jsonld.ts, que não são exportados.
   Se um dia forem, troque por import — o formato precisa continuar idêntico,
   porque os nós daqui usam os mesmos @id dos nós da home. */

/** "+556232830202" → "+55-62-3283-0202" */
function schemaPhone(e164: string) {
  const digits = e164.replace(/\D/g, '').slice(2);
  const rest = digits.slice(2);
  return `+55-${digits.slice(0, 2)}-${rest.slice(0, -4)}-${rest.slice(-4)}`;
}

const ALWAYS_OPEN = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  opens: '00:00',
  closes: '23:59',
};

function postalAddress(unit: Unit) {
  return {
    '@type': 'PostalAddress',
    streetAddress: unit.streetAddress,
    addressLocality: unit.city,
    addressRegion: 'GO',
    postalCode: unit.cep,
    addressCountry: 'BR',
  };
}

const PRICE_RANGE = (() => {
  const prices = PLANS.map((p) => p.price);
  return `R$ ${Math.min(...prices)} - R$ ${Math.max(...prices)} por mês`;
})();

/** @id de cada filial — o mesmo que a home usa em `department` (src/jsonld.ts). */
export const unitNodeId = (unit: Unit) => (unit.id === 'aparecida' ? ORGANIZATION_ID : `${SITE_URL}/#unidade-${unit.id}`);

const city = (name: string) => ({ '@type': 'City', name });

/**
 * FuneralHome da unidade.
 *
 * - Filiais: nó próprio, com o mesmo @id que a home declara em `department`,
 *   ligado à organização por `parentOrganization`.
 * - Matriz: ela JÁ É o nó da organização (`/#organization`, com o endereço da
 *   Av. B). Criar um segundo FuneralHome para o mesmo lugar seria um nó
 *   conflitante; por isso a página da matriz descreve o mesmo @id, com os
 *   mesmos nome, endereço e telefone, e aponta as filiais em `department`.
 *
 * Sem `geo` (não há coordenadas confirmadas) e sem `aggregateRating`.
 */
export function unitJsonLd(unit: Unit): JsonLd {
  const matriz = unit.id === 'aparecida';
  const pageUrl = `${SITE_URL}${UNIT_PATHS[unit.id]}`;

  const node: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FuneralHome',
    '@id': unitNodeId(unit),
    name: matriz ? SITE_NAME : unitName(unit),
    mainEntityOfPage: pageUrl,
    telephone: matriz ? schemaPhone(unit.phones[0].tel) : unit.phones.map((p) => schemaPhone(p.tel)),
    image: unit.images.map((name) => `${SITE_URL}/${name}.jpg`),
    priceRange: PRICE_RANGE,
    address: postalAddress(unit),
    hasMap: unit.map,
    openingHoursSpecification: ALWAYS_OPEN,
    areaServed: matriz ? [city(unit.city), city('Goiânia')] : [city(unit.city)],
  };

  if (matriz) {
    node.department = UNITS.filter((u) => u.id !== 'aparecida').map((u) => ({ '@id': unitNodeId(u) }));
  } else {
    node.url = pageUrl;
    node.parentOrganization = { '@type': 'FuneralHome', '@id': ORGANIZATION_ID, name: SITE_NAME, url: `${SITE_URL}/` };
  }
  return node;
}

/** Página que fala da organização sem criar um novo nó de empresa (landing de Goiânia, contato). */
export function webPageJsonLd(path: string, name: string, type: 'WebPage' | 'ContactPage' = 'WebPage'): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
  };
}
