import { PHONE_E164, PLANS, SITE_NAME, SITE_URL, SLOGAN, SOCIAL, UNITS, type Unit } from './data/site';

/**
 * Dados estruturados (JSON-LD).
 *
 * Tudo aqui é montado a partir de src/data/site.ts e emitido no HTML estático
 * pelo prerender — o buscador lê sem executar JavaScript. Cada página exporta
 * os seus blocos em `jsonLd` (ver src/routes.tsx); a trilha de navegação
 * (BreadcrumbList) é gerada sozinha a partir dos metadados da rota.
 */

export type JsonLd = Record<string, unknown>;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** "+556232830202" → "+55-62-3283-0202" */
function schemaPhone(e164: string) {
  const digits = e164.replace(/\D/g, '').slice(2);
  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);
  return `+55-${ddd}-${rest.slice(0, -4)}-${rest.slice(-4)}`;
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

function department(unit: Unit): JsonLd {
  return {
    '@type': 'FuneralHome',
    '@id': `${SITE_URL}/#unidade-${unit.id}`,
    name: `${SITE_NAME} — ${unit.city}`,
    parentOrganization: { '@id': ORGANIZATION_ID },
    telephone: unit.phones.map((p) => schemaPhone(p.tel)),
    image: `${SITE_URL}/${unit.images[0]}.jpg`,
    address: postalAddress(unit),
    hasMap: unit.map,
    openingHoursSpecification: ALWAYS_OPEN,
  };
}

/** Identidade da empresa: alimenta o painel de conhecimento e a busca local. */
export function organizationJsonLd(): JsonLd {
  const [matriz, ...filiais] = UNITS;
  const prices = PLANS.map((p) => p.price);

  return {
    '@context': 'https://schema.org',
    '@type': 'FuneralHome',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: `${SITE_NAME} ${matriz.city}`,
    slogan: SLOGAN,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
    image: `${SITE_URL}/og-image.jpg`,
    description:
      'Planos funerários familiares com atendimento humanizado 24 horas em Goiás. Mais de 20 anos de história, com unidades próprias em Aparecida de Goiânia, Catalão e Ipameri.',
    telephone: schemaPhone(PHONE_E164),
    priceRange: `R$ ${Math.min(...prices)} - R$ ${Math.max(...prices)} por mês`,
    currenciesAccepted: 'BRL',
    knowsLanguage: 'pt-BR',
    address: postalAddress(matriz),
    hasMap: matriz.map,
    areaServed: [
      { '@type': 'State', name: 'Goiás' },
      ...['Aparecida de Goiânia', 'Goiânia', 'Catalão', 'Ipameri', 'Brasília'].map((name) => ({ '@type': 'City', name })),
    ],
    openingHoursSpecification: ALWAYS_OPEN,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'atendimento funerário 24 horas',
      telephone: schemaPhone(PHONE_E164),
      availableLanguage: 'Portuguese',
      areaServed: 'BR',
      hoursAvailable: ALWAYS_OPEN,
    },
    sameAs: [SOCIAL.instagramCanonical, SOCIAL.facebook],
    department: filiais.map(department),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Planos Funerários Fênix',
      itemListElement: PLANS.map((plan) => ({
        '@type': 'Offer',
        name: plan.name,
        description: plan.summary,
        price: plan.price.toFixed(2),
        priceCurrency: 'BRL',
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: plan.price.toFixed(2),
          priceCurrency: 'BRL',
          unitText: 'mês',
          billingDuration: 1,
          billingIncrement: 1,
        },
        itemOffered: {
          '@type': 'Service',
          name: plan.name,
          serviceType: plan.serviceType,
          provider: { '@id': ORGANIZATION_ID },
        },
      })),
    },
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: 'pt-BR',
    publisher: { '@id': ORGANIZATION_ID },
  };
}

/**
 * FAQPage. Passe o caminho da página: o @id precisa ser único por página, e as
 * perguntas não devem se repetir entre páginas.
 */
export function faqJsonLd(items: readonly { question: string; answer: string }[], path = '/'): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${path === '/' ? '/' : path}#faq`,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(crumbs: readonly { name: string; path: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === '/' ? '/' : c.path}`,
    })),
  };
}
