import { ArrowRight, Phone } from 'lucide-react';
import { WhatsAppIcon } from '../../ui';
import { PHONE, PHONE_E164, PLANS, type Plan } from '../../data/site';
import { propostaEvento, whatsappLink, whatsappMessage } from './planData';

/**
 * Os três caminhos de contato das páginas de planos: Inscrição Digital,
 * telefone do plantão e WhatsApp.
 *
 * São links de verdade (funcionam sem JavaScript). O atributo `data-evento` é
 * lido pelo módulo de medição (src/analytics.ts): `clique_proposta_plano_<id>`,
 * `clique_telefone` e `clique_whatsapp`, com `data-contexto` (o plano) e
 * `data-origem` (a parte da página).
 */

const BASE =
  'inline-flex items-center justify-center gap-3 min-h-[52px] px-6 py-3 rounded-2xl font-bold text-center leading-tight transition-colors';

interface PlanCtasProps {
  /** Com plano: um botão de inscrição e mensagem do WhatsApp sobre ele. Sem plano: um botão por plano. */
  plan?: Plan;
  /** "dark" para usar sobre fundo azul */
  tone?: 'light' | 'dark';
  /** Onde o bloco está na página (`data-origem`, lido pela medição) */
  origem?: string;
  /** Botões empilhados (cartão estreito) ou lado a lado quando couber */
  stacked?: boolean;
  className?: string;
}

export default function PlanCtas({ plan, tone = 'light', origem, stacked = false, className = '' }: PlanCtasProps) {
  const dark = tone === 'dark';
  const contexto = plan ? `plano-${plan.id}` : 'planos';
  const primary = dark ? 'bg-white text-primary hover:bg-bg-light' : 'bg-primary text-white hover:bg-primary-dark';
  const outline = dark
    ? 'border-2 border-white/40 text-white hover:bg-white/10'
    : 'border-2 border-primary/25 text-primary bg-white hover:bg-bg-light';

  return (
    <div className={`flex flex-col gap-3 ${stacked ? '' : 'sm:flex-row sm:flex-wrap'} ${className}`}>
      {(plan ? [plan] : PLANS).map((p) => (
        <a key={p.id} href="/inscricao" data-evento={propostaEvento(p)} data-contexto={`plano-${p.id}`} data-origem={origem} className={`${BASE} ${primary}`}>
          {plan ? 'Fazer a Inscrição Digital' : `Inscrição Digital · ${p.name}`}
          <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
        </a>
      ))}
      <a href={`tel:${PHONE_E164}`} data-evento="clique_telefone" data-contexto={contexto} data-origem={origem} className={`${BASE} ${outline}`}>
        <Phone size={20} aria-hidden="true" className="shrink-0" />
        <span>
          Ligar para o plantão · <span className="tabular whitespace-nowrap">{PHONE}</span>
        </span>
      </a>
      <a
        href={whatsappLink(whatsappMessage(plan))}
        target="_blank"
        rel="noopener"
        data-evento="clique_whatsapp"
        data-contexto={contexto}
        data-origem={origem}
        className={`${BASE} bg-whatsapp text-text-main hover:brightness-105`}
      >
        <WhatsAppIcon size={22} />
        <span>
          Falar no WhatsApp<span className="sr-only"> (abre em nova aba)</span>
        </span>
      </a>
    </div>
  );
}

/** Bloco azul de encerramento da página, com os mesmos três caminhos. */
export function PlanCtaBlock({ plan, title, text }: { plan?: Plan; title: string; text: string }) {
  return (
    <section aria-labelledby="planos-cta" className="rounded-[2rem] bg-primary text-white px-6 py-10 md:px-12 md:py-14 shadow-volumetric">
      <div className="max-w-3xl">
        <h2 id="planos-cta" className="font-serif text-2xl sm:text-3xl md:text-4xl leading-tight mb-4 text-balance">
          {title}
        </h2>
        <p className="text-white/90 text-base md:text-lg leading-relaxed mb-8 text-pretty">{text}</p>
      </div>
      <PlanCtas plan={plan} tone="dark" origem="bloco-final" />
    </section>
  );
}
