import React from 'react';
import { ArrowRight, MapPin, Navigation, Phone } from 'lucide-react';
import { WhatsAppIcon } from '../../ui';
import { PLANS, formatPrice, type Unit } from '../../data/site';
import { ADESAO, PLAN_PATHS, UNIT_PATHS, type PageFaq, transladoOf, unitName, whatsappLink } from './dados';

/**
 * Peças das páginas de unidade, da landing de Goiânia e do contato.
 *
 * Todo link de contato leva `data-evento` + `data-unidade`: é por esses
 * atributos que o módulo de medição conta os cliques (telefone, WhatsApp,
 * "Como chegar"). Não os remova ao mexer no visual.
 */

/* Sem `justify-*`: cada uso escolhe o seu (duas classes de justify no mesmo elemento brigam). */
const BTN = 'inline-flex items-center gap-3 min-h-[52px] px-6 py-2 rounded-2xl font-bold transition-colors';

/* ========== TELEFONES ========== */

/** Todos os telefones da unidade, com rótulo. O primeiro é sempre o plantão 24h. */
export function PhoneLinks({ unit }: { unit: Unit }) {
  return (
    <ul className="space-y-3">
      {unit.phones.map((p, i) => (
        <li key={p.tel}>
          <a
            href={`tel:${p.tel}`}
            data-evento="clique_telefone"
            data-unidade={unit.id}
            className={`${BTN} w-full justify-start ${
              i === 0 ? 'bg-primary text-white hover:bg-primary-dark' : 'border-2 border-primary/20 bg-white text-primary hover:border-primary'
            }`}
          >
            <Phone size={20} aria-hidden="true" className="shrink-0" />
            <span className="leading-tight text-left">
              <span className={`block text-xs font-bold uppercase tracking-[0.12em] ${i === 0 ? 'text-white/85' : 'text-text-soft'}`}>{p.label}</span>
              <span className="tabular text-lg">{p.display}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ========== WHATSAPP E MAPA ========== */

export function WhatsAppLink({ unit, message, children, className = '' }: { unit: Unit; message?: string; children?: React.ReactNode; className?: string }) {
  return (
    <a
      href={whatsappLink(unit, message)}
      target="_blank"
      rel="noopener noreferrer"
      data-evento="clique_whatsapp"
      data-unidade={unit.id}
      className={`${BTN} justify-center bg-whatsapp text-text-main hover:brightness-105 ${className}`}
    >
      <WhatsAppIcon size={22} />
      <span>{children ?? `WhatsApp de ${unit.city}`}</span>
    </a>
  );
}

/** Abre o endereço no Google Maps, em nova aba. Sem mapa incorporado: nada de iframe nem imagem de terceiros. */
export function MapLink({ unit, className = '' }: { unit: Unit; className?: string }) {
  return (
    <a
      href={unit.map}
      target="_blank"
      rel="noopener noreferrer"
      data-evento="clique_como_chegar"
      data-unidade={unit.id}
      className={`${BTN} justify-center border-2 border-primary/20 bg-white text-primary hover:border-primary ${className}`}
    >
      <Navigation size={20} aria-hidden="true" />
      <span>
        Como chegar<span className="sr-only"> à unidade de {unit.city} (abre o Google Maps em nova aba)</span>
      </span>
    </a>
  );
}

/* ========== NOME, ENDEREÇO E TELEFONE (NAP) ========== */

/** Endereço em texto, igual ao de site.ts. */
export function UnitAddress({ unit }: { unit: Unit }) {
  return (
    <address className="not-italic flex items-start gap-3 text-text-main leading-relaxed">
      <MapPin size={20} aria-hidden="true" className="text-primary shrink-0 mt-1" />
      <span>
        {unit.address}
        <br />
        {unit.city} - GO
        <br />
        CEP: <span className="tabular">{unit.cep}</span>
      </span>
    </address>
  );
}

/**
 * Cartão completo de contato de uma unidade: nome, endereço, telefones,
 * WhatsApp e "Como chegar". `heading` escolhe o nível do título para manter a
 * hierarquia da página; `pageLink` acrescenta o link para a página da unidade.
 */
export function UnitContactCard({
  unit,
  heading: Heading = 'h2',
  pageLink = false,
  id,
}: {
  unit: Unit;
  heading?: 'h2' | 'h3';
  pageLink?: boolean;
  id?: string;
  key?: React.Key;
}) {
  const titleId = `${id ?? 'unidade'}-${unit.id}`;
  return (
    <section aria-labelledby={titleId} className="bg-white rounded-3xl border border-gray-100 shadow-premium p-6 sm:p-8 flex flex-col gap-6 h-full">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-text-soft mb-2">{unit.label} · Plantão 24 horas</p>
        <Heading id={titleId} className="font-serif text-2xl text-text-main leading-tight scroll-mt-28">
          {unitName(unit)}
        </Heading>
      </div>
      <UnitAddress unit={unit} />
      <PhoneLinks unit={unit} />
      <div className="flex flex-col gap-3 mt-auto">
        <WhatsAppLink unit={unit} className="w-full" />
        <MapLink unit={unit} className="w-full" />
        {pageLink && (
          <a href={UNIT_PATHS[unit.id]} className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 font-bold text-primary underline underline-offset-4 decoration-primary/35 hover:decoration-current">
            Ver a página da unidade de {unit.city}
            <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
          </a>
        )}
      </div>
    </section>
  );
}

/* ========== PLANOS ========== */

/** Os dois planos, com preço e translado lidos de site.ts, e link para a página de cada um. */
export function PlanCards({ heading: Heading = 'h3' }: { heading?: 'h3' | 'h4' }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {PLANS.map((plan) => (
        <div key={plan.id} className="bg-white rounded-3xl border border-gray-100 shadow-premium p-6 sm:p-8 flex flex-col gap-4">
          <Heading className="font-serif text-2xl text-text-main">{plan.name}</Heading>
          <p className="text-text-main">
            <span className="font-serif text-4xl text-primary tabular">{formatPrice(plan.price)}</span>
            <span className="text-text-soft"> por mês</span>
          </p>
          <ul className="space-y-2 text-text-main leading-relaxed list-disc pl-5 marker:text-primary">
            <li>{transladoOf(plan)}</li>
            <li>Até 7 dependentes</li>
            <li>{plan.features.find((f) => f.startsWith('Sala de velório'))}</li>
            <li>Taxa de adesão: {ADESAO}</li>
          </ul>
          <a href={PLAN_PATHS[plan.id]} className={`${BTN} justify-center mt-auto border-2 border-primary/20 bg-white text-primary hover:border-primary`}>
            Ver o {plan.name}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      ))}
    </div>
  );
}

/* ========== PERGUNTAS ========== */

/**
 * Perguntas da página, em <details>/<summary>: as respostas ficam no HTML e
 * abrem sem JavaScript. `more` é o link final para a central.
 */
export function FaqBlock({ items, more }: { items: readonly PageFaq[]; more: { label: string; href: string } }) {
  return (
    <div>
      <div className="space-y-3">
        {items.map((item) => (
          <details key={item.question} className="group bg-white rounded-2xl border border-gray-100 shadow-premium">
            <summary className="flex items-center justify-between gap-4 min-h-[56px] px-5 py-4 cursor-pointer font-bold text-text-main rounded-2xl list-none [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <span aria-hidden="true" className="shrink-0 text-2xl leading-none text-primary transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="px-5 pb-5 text-text-main leading-relaxed">
              <p>{item.answer}</p>
              {item.link && (
                <p className="mt-3">
                  <a href={item.link.href} className="inline-flex items-center min-h-[48px] font-bold text-primary underline underline-offset-4 decoration-primary/35 hover:decoration-current">
                    {item.link.label}
                  </a>
                </p>
              )}
            </div>
          </details>
        ))}
      </div>
      <p className="mt-6">
        <a href={more.href} className="inline-flex items-center gap-2 min-h-[48px] font-bold text-primary underline underline-offset-4 decoration-primary/35 hover:decoration-current">
          {more.label}
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </p>
    </div>
  );
}

/* ========== TÍTULO DE SEÇÃO ========== */

export function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="font-serif text-[1.6rem] sm:text-3xl text-text-main leading-tight tracking-[-0.01em] text-balance mb-5 scroll-mt-28">
      {children}
    </h2>
  );
}
