import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, MapPin, MessageSquare, ArrowRight, Phone } from 'lucide-react';
import { PHONE, PHONE_E164, UNITS, type Unit } from './data/site';
import { whatsappUrl, type ContextoWhatsApp } from './components/conversao/whatsapp';

/**
 * Seletor de unidade do WhatsApp.
 *
 * Cada unidade é um link de verdade (`<a href="https://wa.me/…">`), com a
 * mensagem já escrita — abre em nova aba, pode ser copiado ou aberto com o
 * botão do meio, e a medição (src/analytics.ts) conta o clique com a unidade.
 *
 * `type` decide a mensagem:
 *  - "direct"        a mensagem do `contexto` (ou `baseMessage`, se houver), sem acréscimos
 *  - "contact"       `baseMessage` precedida de "gostaria de falar com a unidade X"
 *  - "proposal"      `baseMessage` (o formulário preenchido) + unidade de preferência
 *  - "registration"  `registrationData` (a inscrição digital), no número de inscrições
 */
interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  baseMessage?: string;
  type?: 'contact' | 'proposal' | 'registration' | 'direct';
  registrationData?: string; // Pre-formatted message for registration
  /** Mensagem pronta por contexto (geral, plano, urgência…), usada quando não há `baseMessage` */
  contexto?: ContextoWhatsApp;
  /** Chamado quando a pessoa escolhe uma unidade (o link abre em seguida) */
  onSelect?: (unit: Unit, url: string) => void;
}

// Os números vêm de src/data/site.ts; aqui só a cor de cada cartão.
const UNIT_COLORS: Record<string, string> = {
  aparecida: 'from-primary to-secondary',
  catalao: 'from-gold to-gold-light',
  ipameri: 'from-secondary to-accent',
};

const TITLE_ID = 'whatsapp-modal-title';
const MENSAGEM_PADRAO = 'Olá, gostaria de obter mais informações sobre os planos Fênix.';

export default function WhatsAppModal({
  isOpen,
  onClose,
  baseMessage,
  type = 'contact',
  registrationData = '',
  contexto = 'geral',
  onSelect,
}: WhatsAppModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  // Guarda o elemento que tinha foco antes de abrir, para devolvê-lo ao fechar
  // (essencial para quem navega por teclado não "perder o lugar" na página).
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    // Trava o scroll do body enquanto o modal está aberto.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      // Focus trap simples: mantém Tab/Shift+Tab circulando dentro do modal.
      if (event.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const urlFor = (unit: Unit): string => {
    if (type === 'registration') {
      // For registration, we append the unit information and use pre-formatted details
      const texto = registrationData.replace('🦅 *FÊNIX - NOVO CADASTRO DE CLIENTE*', `🦅 *FÊNIX - NOVO CADASTRO DE CLIENTE* (${unit.city.toUpperCase()})`);
      return whatsappUrl({ unidade: unit.id, canal: 'inscricao', texto });
    }
    if (type === 'proposal') {
      return whatsappUrl({ unidade: unit.id, texto: `${baseMessage ?? MENSAGEM_PADRAO}\n\n📍 *Unidade de preferência:* ${unit.city}` });
    }
    if (type === 'direct') {
      return whatsappUrl({ unidade: unit.id, contexto, texto: baseMessage });
    }
    return whatsappUrl({
      unidade: unit.id,
      texto: `Olá! Gostaria de falar com o atendimento da unidade de *${unit.city}*. \n\n${baseMessage ?? MENSAGEM_PADRAO}`,
    });
  };

  const eventoContexto = type === 'registration' ? 'inscricao' : type === 'proposal' ? 'proposta' : contexto;

  // Portal para o <body>: o modal é `position: fixed`, e um ancestral com
  // transform ou contenção (os blocos que animam ao rolar, por exemplo) o
  // prenderia à própria caixa em vez de deixá-lo cobrir a tela.
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-auto">
      {/* Backdrop */}
      <div onClick={onClose} className="animate-fade-in absolute inset-0 bg-black/60" />

      {/* Modal Content */}
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={TITLE_ID}
        className="animate-pop-in relative w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto bg-white rounded-[2rem] p-6 sm:p-8 shadow-volumetric border border-gray-100 z-10"
      >
        {/* Fechar: alvo de toque de 48 px */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 w-12 h-12 flex items-center justify-center rounded-full hover:bg-gray-100 text-text-soft hover:text-text-main transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label="Fechar"
        >
          <X size={20} aria-hidden="true" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-whatsapp/10 text-whatsapp flex items-center justify-center mx-auto mb-4">
            <MessageSquare size={24} aria-hidden="true" />
          </div>
          <h2 id={TITLE_ID} className="text-2xl font-serif text-text-main font-bold">Falar no WhatsApp</h2>
          <p className="text-text-soft text-sm mt-1">
            Escolha a unidade da Fênix com que você quer falar:
          </p>
        </div>

        {/* Unidades — cada uma é um link para a conversa */}
        <ul className="space-y-3">
          {UNITS.map((unit) => {
            const url = urlFor(unit);
            return (
              <li key={unit.id}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-evento="clique_whatsapp"
                  data-unidade={unit.id}
                  data-contexto={eventoContexto}
                  data-origem="seletor"
                  onClick={() => {
                    onSelect?.(unit, url);
                    // Fecha depois de o navegador seguir o link.
                    setTimeout(onClose, 0);
                  }}
                  className="w-full flex items-center justify-between gap-3 min-h-[64px] p-4 rounded-2xl border border-gray-200 hover:border-primary/30 bg-white hover:bg-primary/5 transition-colors group text-left"
                >
                  <span className="flex items-center gap-3">
                    <span className={`w-10 h-10 rounded-xl bg-gradient-to-br ${UNIT_COLORS[unit.id]} text-white flex items-center justify-center shrink-0 shadow-sm`}>
                      <MapPin size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-bold text-text-main text-base group-hover:text-primary transition-colors">
                        {unit.city}
                      </span>
                      <span className="block text-xs font-black uppercase text-text-soft tracking-wider">
                        {unit.label}
                      </span>
                    </span>
                  </span>
                  <span className="w-8 h-8 rounded-full bg-bg-light group-hover:bg-primary/10 text-text-soft group-hover:text-primary flex items-center justify-center transition-colors shrink-0">
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Quem está com pressa não deve depender de mensagem: o plantão atende por telefone. */}
        <a
          href={`tel:${PHONE_E164}`}
          data-evento="clique_telefone"
          data-unidade={UNITS[0].id}
          data-origem="seletor"
          className="mt-5 flex items-center justify-center gap-2 min-h-[48px] rounded-2xl text-sm text-text-soft hover:text-primary transition-colors"
        >
          <Phone size={16} className="text-primary shrink-0" aria-hidden="true" />
          <span>Urgência? Ligue para o plantão 24h: <strong className="text-primary tabular whitespace-nowrap">{PHONE}</strong></span>
        </a>
      </div>
    </div>,
    document.body,
  );
}
