import { PLANS, UNITS, formatPrice, type Unit } from '../../data/site';

/**
 * Links de WhatsApp do site — fonte única.
 *
 *   whatsappUrl({ contexto: 'plano-ametista' })
 *   whatsappUrl({ unidade: 'catalao', contexto: 'unidade' })
 *   whatsappUrl({ unidade: 'ipameri', texto: 'Mensagem escrita pela página' })
 *
 * Devolve sempre um `https://wa.me/<número>?text=<mensagem>` — um link de
 * verdade, que funciona sem JavaScript e que a medição (src/analytics.ts)
 * reconhece. Os números vêm de src/data/site.ts; nada é repetido aqui.
 */

export type UnidadeId = Unit['id'];

/** De onde a pessoa está falando: decide a mensagem que já vai escrita. */
export type ContextoWhatsApp = 'geral' | 'plano-fenix' | 'plano-ametista' | 'urgencia' | 'unidade';

/** A matriz é o destino padrão quando a pessoa ainda não escolheu unidade. */
export const UNIDADE_PADRAO: UnidadeId = 'aparecida';

export const unidadePorId = (id: UnidadeId = UNIDADE_PADRAO): Unit => UNITS.find((u) => u.id === id) ?? UNITS[0];

const plano = (id: 'fenix' | 'ametista') => {
  const p = PLANS.find((x) => x.id === id)!;
  return `${p.name} (${formatPrice(p.price)}/mês)`;
};

/** Mensagem que já vai escrita na conversa, por contexto. */
export function mensagemWhatsApp(contexto: ContextoWhatsApp = 'geral', unidade?: UnidadeId): string {
  switch (contexto) {
    case 'plano-fenix':
      return `Olá! Vim pelo site da Fênix Funerária e gostaria de uma proposta do ${plano('fenix')}.`;
    case 'plano-ametista':
      return `Olá! Vim pelo site da Fênix Funerária e gostaria de uma proposta do ${plano('ametista')}.`;
    case 'urgencia':
      return 'Olá. Houve um falecimento na família e preciso de atendimento funerário agora.';
    case 'unidade':
      return `Olá! Vim pelo site e gostaria de falar com a unidade da Fênix Funerária em ${unidadePorId(unidade).city}.`;
    default:
      return 'Olá! Vim pelo site da Fênix Funerária e gostaria de mais informações sobre os planos.';
  }
}

export interface WhatsAppUrlOptions {
  /** Unidade que recebe a conversa (padrão: matriz, Aparecida de Goiânia) */
  unidade?: UnidadeId;
  /** Escolhe a mensagem pronta (padrão: "geral") */
  contexto?: ContextoWhatsApp;
  /** Mensagem própria da página; quando presente, substitui a do contexto */
  texto?: string;
  /** "inscricao" usa o número que recebe as inscrições digitais da unidade */
  canal?: 'atendimento' | 'inscricao';
}

export function whatsappUrl({ unidade, contexto = 'geral', texto, canal = 'atendimento' }: WhatsAppUrlOptions = {}): string {
  const u = unidadePorId(unidade);
  const numero = canal === 'inscricao' ? u.whatsappInscricao : u.whatsapp;
  const mensagem = texto ?? mensagemWhatsApp(contexto, u.id);
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}
