import type { ImageName } from '../SmartImage';

/**
 * Fonte única dos dados de negócio da Fênix Funerária.
 *
 * Telefones, endereços, unidades e planos são lidos daqui pela interface, pelo
 * JSON-LD (src/jsonld.ts) e pelas meta tags (src/seo.ts). Mudou um telefone ou
 * um preço? Mude só aqui — o resto do site e os dados estruturados seguem.
 *
 * Nada neste arquivo é estimativa: são os dados que já estavam publicados no
 * site. Não acrescente preço, cobertura ou regra contratual sem confirmação.
 */

export const SITE_URL = 'https://fenixfuneraria.com';
export const SITE_NAME = 'Fênix Funerária';
export const SLOGAN = 'Sua amiga certa nas horas incertas';

/** Plantão 24 horas da matriz — o telefone principal do site. */
export const PHONE = '(62) 3283-0202';
export const PHONE_E164 = '+556232830202';

export const SOCIAL = {
  instagram: 'https://www.instagram.com/fenixfunerariaoficial?igsh=NnBldWkxdDN4eGxo',
  /** Versão sem parâmetro de rastreio, usada no `sameAs` dos dados estruturados. */
  instagramCanonical: 'https://www.instagram.com/fenixfunerariaoficial',
  facebook: 'https://www.facebook.com/share/1DAGKTBw4a/',
} as const;

/** Autorização do Ministério da Justiça. */
export const CERTIFICATE = '07/001/98';

/* ========== UNIDADES ========== */

export interface UnitPhone {
  /** Ex.: "Plantão 24h" ou "Comercial" */
  label: string;
  /** Como aparece na tela */
  display: string;
  /** Formato E.164 para o link tel: */
  tel: string;
}

export interface Unit {
  /** Identificador estável (âncoras, @id do JSON-LD, modal do WhatsApp) */
  id: 'aparecida' | 'catalao' | 'ipameri';
  city: string;
  label: 'Matriz' | 'Filial';
  /** Endereço como aparece na tela */
  address: string;
  /** Endereço por extenso, usado nos dados estruturados */
  streetAddress: string;
  cep: string;
  /** O primeiro telefone é sempre o plantão da unidade */
  phones: readonly UnitPhone[];
  images: readonly ImageName[];
  /** Link "Como chegar" */
  map: string;
  /** WhatsApp de atendimento (só dígitos, com DDI) */
  whatsapp: string;
  /** WhatsApp que recebe as inscrições digitais */
  whatsappInscricao: string;
}

export const UNITS: readonly Unit[] = [
  {
    id: 'aparecida',
    city: 'Aparecida de Goiânia',
    label: 'Matriz',
    address: 'Av. B, s/n - St. Araguaia',
    streetAddress: 'Av. B, s/n - Setor Araguaia',
    cep: '74981-150',
    phones: [{ label: 'Plantão 24h', display: '(62) 3283-0202', tel: '+556232830202' }],
    images: ['unidades/aparecida-1', 'unidades/aparecida-2'],
    map: 'https://www.google.com/maps/search/?api=1&query=Av.+B,+Setor+Araguaia,+Aparecida+de+Goi%C3%A2nia+-+GO,+74981-150',
    whatsapp: '556295382038',
    whatsappInscricao: '556281611010',
  },
  {
    id: 'catalao',
    city: 'Catalão',
    label: 'Filial',
    address: 'R. Margarida Silva, 48 - Elias Safatle',
    streetAddress: 'R. Margarida Silva, 48 - Elias Safatle',
    cep: '75701-000',
    phones: [
      { label: 'Plantão 24h', display: '(64) 99965-4683', tel: '+5564999654683' },
      { label: 'Comercial', display: '(64) 99224-3622', tel: '+5564992243622' },
    ],
    images: ['unidades/catalao'],
    map: 'https://www.google.com/maps/search/?api=1&query=R.+Margarida+Silva,+48,+Elias+Safatle,+Catal%C3%A3o+-+GO,+75701-000',
    whatsapp: '5564992243622',
    whatsappInscricao: '5564992243622',
  },
  {
    id: 'ipameri',
    city: 'Ipameri',
    label: 'Filial',
    address: 'R. Vitorino Benvinhati, 30 - Dom Vital',
    streetAddress: 'R. Vitorino Benvinhati, 30 - Dom Vital',
    cep: '75780-000',
    phones: [
      { label: 'Plantão 24h', display: '(64) 99283-9592', tel: '+5564992839592' },
      { label: 'Fixo', display: '(64) 3491-3702', tel: '+556434913702' },
      { label: 'Administrativo', display: '(62) 99828-5678', tel: '+5562998285678' },
    ],
    images: ['unidades/ipameri'],
    map: 'https://www.google.com/maps/search/?api=1&query=R.+Vitorino+Benvinhati,+30,+Dom+Vital,+Ipameri+-+GO,+75780-000',
    whatsapp: '5562998285678',
    whatsappInscricao: '5562998285678',
  },
];

/* ========== PLANOS ========== */

export interface Plan {
  id: 'fenix' | 'ametista';
  name: string;
  /** Mensalidade em reais */
  price: number;
  /** Taxa de adesão em reais */
  adesao: number;
  /** Itens do plano, na ordem em que aparecem no cartão */
  features: readonly string[];
  /** O plano em destaque ("Mais escolhido") */
  highlight: boolean;
  /** Resumo usado nos dados estruturados (Offer) */
  summary: string;
  serviceType: string;
}

const COMMON_FEATURES = [
  'Remoção do corpo',
  'Urna (Caixão)',
  'Cortejo',
  'Tule Nylon',
  'Velas para velório',
  'Flores ornamentais',
  'Sala de velório (Aparecida/Goiânia)',
  'Castiçais, Suporte, Paramentos',
  'Invol',
] as const;

const COMMON_TAIL = [
  'Clínicas e Dentistas Conveniados: descontos em exames, consultas e procedimentos',
  'Você pode ter 07 dependentes',
  'Carência: 90 dias (funerário), imediato (médico/odonto após 1ª mensalidade paga)',
] as const;

export const PLANS: readonly Plan[] = [
  {
    id: 'fenix',
    name: 'Plano Fênix',
    price: 53,
    adesao: 150,
    features: [...COMMON_FEATURES, 'Translado até 280,00 KM', ...COMMON_TAIL],
    highlight: false,
    summary:
      'Plano funerário familiar com até 7 dependentes, remoção, urna, ornamentação, cortejo, sala de velório, translado de até 280 km e rede de clínicas e dentistas conveniados.',
    serviceType: 'Plano de assistência funerária familiar',
  },
  {
    id: 'ametista',
    name: 'Plano Ametista',
    price: 85,
    adesao: 150,
    features: [
      ...COMMON_FEATURES,
      'Translado até 380 km rodados',
      'Preparação do corpo (Tanatopraxia/Embalsamamento)',
      'Terno masculino/Roupa feminina',
      'Coroa de Flores',
      'Kit lanche',
      ...COMMON_TAIL,
    ],
    highlight: true,
    summary:
      'Plano funerário completo com até 7 dependentes, translado de até 380 km, preparação do corpo (tanatopraxia), vestuário, coroa de flores, kit lanche e rede de clínicas e dentistas conveniados.',
    serviceType: 'Plano de assistência funerária familiar completo',
  },
];

/** "R$ 53" */
export const formatPrice = (value: number) => `R$ ${value}`;
/** "R$ 150,00" */
export const formatMoney = (value: number) =>
  `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/* ========== NÚMEROS DA CASA ========== */

export const STATS = {
  anos: 20,
  pessoasAtendidas: 170000,
  unidades: UNITS.length,
} as const;

/* ========== NAVEGAÇÃO ========== */

/** Seções da home, compartilhadas entre barra do topo, menu e rodapé. */
export const NAV_LINKS = [
  { name: 'Planos', hash: '#plans' },
  { name: 'Coberturas', hash: '#coverage' },
  { name: 'Sobre Nós', hash: '#about' },
  { name: 'Unidades', hash: '#units' },
  { name: 'Dúvidas', hash: '#faq' },
  { name: 'Contato', hash: '#contact' },
] as const;
