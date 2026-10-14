import React from 'react';
import { ArrowRight, Check, ChevronDown, Phone } from 'lucide-react';
import { PLANS, UNITS, formatPrice, type Plan } from '../../data/site';
import { WhatsAppIcon } from '../../ui';
import { whatsappLink, type FaqItem } from './schema';

/**
 * Blocos das páginas de serviço e do guia de urgência.
 *
 * Tudo aqui sai completo no HTML do build: não há estado, efeito nem animação.
 * Os links de contato levam `data-evento` (e `data-contexto`), lidos pelo módulo
 * de medição.
 */

/** Título de seção fora do <Prose> (mesma escala dos blocos abaixo). */
export const H2 = 'font-serif text-2xl sm:text-3xl text-text-main leading-tight';
/** Link de texto fora do <Prose>. */
export const TEXT_LINK = 'font-bold text-primary underline underline-offset-4 decoration-primary/35 hover:decoration-current';

/* ========== PLANTÃO 24H: TELEFONES E WHATSAPP ========== */

interface PlantaoBlockProps {
  /** id do título (precisa ser único na página) */
  id: string;
  title: string;
  text?: React.ReactNode;
  /** Mensagem que já vai escrita no WhatsApp */
  whatsappMessage: string;
  /** Vai em `data-contexto` dos links (ex.: "urgencia") */
  contexto: string;
  /** Texto pequeno abaixo dos botões */
  note?: React.ReactNode;
}

/**
 * Os três plantões como botões `tel:` grandes, cada um com o WhatsApp da
 * unidade ao lado. Alvos de toque de 64 px de altura.
 */
export function PlantaoBlock({ id, title, text, whatsappMessage, contexto, note }: PlantaoBlockProps) {
  return (
    <section aria-labelledby={id} className="rounded-3xl bg-white border border-primary/15 shadow-premium p-4 sm:p-7">
      <h2 id={id} className={`${H2} px-1`}>{title}</h2>
      {text && <p className="mt-2 px-1 text-text-main/80 leading-relaxed">{text}</p>}

      <ul className="mt-5 space-y-3">
        {UNITS.map((unit) => {
          const plantao = unit.phones[0];
          return (
            <li key={unit.id} className="flex gap-2">
              <a
                href={`tel:${plantao.tel}`}
                data-evento="clique_telefone"
                data-contexto={contexto}
                data-unidade={unit.id}
                className="flex-1 min-w-0 flex items-center gap-3 min-h-[64px] px-3 sm:px-5 py-2 rounded-2xl bg-primary text-white hover:bg-primary-dark transition-colors"
              >
                <Phone size={20} aria-hidden="true" className="shrink-0" />
                <span className="flex flex-col min-w-0 leading-tight">
                  <span className="text-[0.8125rem] text-white/85">
                    <span className="sr-only">Ligar para o plantão 24 horas de </span>
                    {unit.city}
                  </span>
                  <span className="text-lg sm:text-xl font-bold tabular whitespace-nowrap">{plantao.display}</span>
                </span>
              </a>
              <a
                href={whatsappLink(unit.whatsapp, whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                data-evento="clique_whatsapp"
                data-contexto={contexto}
                data-unidade={unit.id}
                aria-label={`WhatsApp da unidade de ${unit.city}`}
                className="shrink-0 flex flex-col items-center justify-center gap-1 min-h-[64px] w-[72px] sm:w-[104px] rounded-2xl bg-whatsapp text-text-main text-[0.6875rem] sm:text-xs font-bold hover:brightness-105 transition"
              >
                <WhatsAppIcon size={24} />
                <span aria-hidden="true">WhatsApp</span>
              </a>
            </li>
          );
        })}
      </ul>

      {note && <p className="mt-4 px-1 text-sm text-text-soft leading-relaxed">{note}</p>}
    </section>
  );
}

/* ========== EM QUAL PLANO ESTÁ INCLUÍDO ========== */

export interface PlanInclusion {
  plan: Plan['id'];
  included: boolean;
  /** Etiqueta curta (ex.: "Incluído", "Até 280 km") */
  label: string;
  text: string;
}

const PLAN_PATHS: Record<Plan['id'], string> = {
  fenix: '/planos/plano-fenix',
  ametista: '/planos/plano-ametista',
};

/** Dois cartões, um por plano, com preço vindo de `site.ts` e link para a página do plano. */
export function PlanCards({ items }: { items: readonly PlanInclusion[] }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {items.map((item) => {
        const plan = PLANS.find((p) => p.id === item.plan)!;
        return (
          <li key={plan.id} className="flex flex-col rounded-3xl bg-white border border-gray-100 shadow-premium p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-serif text-xl text-text-main">{plan.name}</h3>
              <p className="text-sm text-text-soft whitespace-nowrap">
                <span className="font-bold text-primary tabular">{formatPrice(plan.price)}</span>/mês
              </p>
            </div>
            <p
              className={`mt-4 self-start inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${
                item.included ? 'bg-primary/10 text-primary' : 'bg-bg-light text-text-soft'
              }`}
            >
              {item.included && <Check size={16} aria-hidden="true" />}
              {item.label}
            </p>
            <p className="mt-3 text-text-main/80 leading-relaxed flex-grow">{item.text}</p>
            <a
              href={PLAN_PATHS[plan.id]}
              className="mt-4 inline-flex items-center gap-2 min-h-[48px] font-bold text-primary underline underline-offset-4 decoration-primary/35 hover:decoration-current"
            >
              Ver o {plan.name} <ArrowRight size={16} aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/* ========== LISTA DE LINKS ========== */

export interface RelatedLink {
  label: string;
  href: string;
  /** Linha de apoio, opcional */
  hint?: string;
}

export function LinkList({ id, title, links }: { id: string; title: string; links: readonly RelatedLink[] }) {
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className={H2}>{title}</h2>
      <ul className="mt-4 rounded-3xl bg-white border border-gray-100 shadow-premium divide-y divide-gray-100 px-5">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="flex items-center justify-between gap-4 min-h-[56px] py-3 text-text-main hover:text-primary transition-colors"
            >
              <span>
                <span className="block font-bold">{link.label}</span>
                {link.hint && <span className="block text-sm text-text-soft">{link.hint}</span>}
              </span>
              <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-primary/60" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ========== PERGUNTAS DA PÁGINA ========== */

interface PageFaqProps {
  id: string;
  title: string;
  items: readonly FaqItem[];
  /** Link para a pergunta relacionada na central */
  more: { label: string; href: string };
}

/** Perguntas próprias da página, em <details>: as respostas estão no HTML mesmo fechadas. */
export function PageFaq({ id, title, items, more }: PageFaqProps) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className={H2}>{title}</h2>
      <div className="mt-4 rounded-3xl bg-white border border-gray-100 shadow-premium divide-y divide-gray-100">
        {items.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex items-center justify-between gap-4 min-h-[56px] px-5 py-4 font-bold text-text-main cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-primary transition-transform group-open:rotate-180" />
            </summary>
            <div className="px-5 pb-5 space-y-3 text-text-main/80 leading-relaxed">
              {item.answer.split('\n\n').map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </details>
        ))}
      </div>
      <p className="mt-4">
        <a
          href={more.href}
          className="inline-flex items-center gap-2 min-h-[48px] font-bold text-primary underline underline-offset-4 decoration-primary/35 hover:decoration-current"
        >
          {more.label} <ArrowRight size={16} aria-hidden="true" />
        </a>
      </p>
    </section>
  );
}
