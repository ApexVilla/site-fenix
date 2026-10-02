import { SITE_URL, UNITS, type Unit } from '../../data/site';
import { ORGANIZATION_ID, WEBSITE_ID, type JsonLd } from '../../jsonld';

/**
 * Apoio das páginas de serviço e do guia de urgência: links de contato e
 * dados estruturados. Só dados e funções puras — nada de React aqui.
 */

/** Páginas das unidades (criadas em src/pages/funeraria-*.page.tsx). */
export const UNIT_PATHS: Record<Unit['id'], string> = {
  aparecida: '/funeraria-aparecida-de-goiania',
  catalao: '/funeraria-catalao',
  ipameri: '/funeraria-ipameri',
};

/** Link direto do WhatsApp, com a mensagem do contexto já escrita. */
export const whatsappLink = (number: string, message: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export interface FaqItem {
  question: string;
  /** Texto puro; parágrafos separados por "\n\n" (o mesmo texto vai para o FAQPage). */
  answer: string;
}

interface ServiceInput {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  /** Cidades além do estado de Goiás (ex.: Brasília, no translado). */
  extraCities?: readonly string[];
}

/** Bloco `Service` de uma página de serviço. */
export function serviceJsonLd({ path, name, serviceType, description, extraCities = [] }: ServiceInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}${path}#service`,
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    inLanguage: 'pt-BR',
    provider: { '@id': ORGANIZATION_ID },
    isPartOf: { '@id': WEBSITE_ID },
    areaServed: [
      { '@type': 'State', name: 'Goiás' },
      ...extraCities.map((city) => ({ '@type': 'City', name: city })),
    ],
    availableChannel: {
      '@type': 'ServiceChannel',
      name: 'Plantão 24 horas',
      servicePhone: UNITS.map((unit) => ({
        '@type': 'ContactPoint',
        name: `Plantão 24h — ${unit.city}`,
        telephone: unit.phones[0].tel,
        contactType: 'atendimento funerário 24 horas',
        availableLanguage: 'Portuguese',
      })),
    },
  };
}
