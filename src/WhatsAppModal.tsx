import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, MapPin, MessageSquare, ArrowRight } from 'lucide-react';
import { UNITS } from './data/site';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  baseMessage?: string;
  type?: 'contact' | 'proposal' | 'registration';
  registrationData?: string; // Pre-formatted message for registration
}

// Os números vêm de src/data/site.ts; aqui só a cor de cada cartão.
const UNIT_COLORS: Record<string, string> = {
  aparecida: 'from-primary to-secondary',
  catalao: 'from-gold to-gold-light',
  ipameri: 'from-secondary to-accent',
};

const UNIT_CONTACTS = UNITS.map((u) => ({
  id: u.id,
  name: u.city,
  role: u.label,
  number: u.whatsapp,
  registrationNumber: u.whatsappInscricao,
  color: UNIT_COLORS[u.id],
}));

const TITLE_ID = 'whatsapp-modal-title';

export default function WhatsAppModal({
  isOpen,
  onClose,
  baseMessage = 'Olá, gostaria de obter mais informações sobre os planos Fênix.',
  type = 'contact',
  registrationData = ''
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

  const handleSelectUnit = (unit: typeof UNIT_CONTACTS[0]) => {
    let finalNumber = type === 'registration' ? unit.registrationNumber : unit.number;
    let text = '';

    if (type === 'registration') {
      // For registration, we append the unit information and use pre-formatted details
      text = registrationData.replace('🦅 *FÊNIX - NOVO CADASTRO DE CLIENTE*', `🦅 *FÊNIX - NOVO CADASTRO DE CLIENTE* (${unit.name.toUpperCase()})`);
    } else if (type === 'proposal') {
      text = baseMessage + `\n\n📍 *Unidade de preferência:* ${unit.name}`;
    } else {
      text = `Olá! Gostaria de falar com o atendimento da unidade de *${unit.name}*. \n\n${baseMessage}`;
    }

    const url = `https://wa.me/${finalNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    onClose();
  };

  // Portal para o <body>: o modal é `position: fixed`, e um ancestral com
  // transform ou contenção (os blocos que animam ao rolar, por exemplo) o
  // prenderia à própria caixa em vez de deixá-lo cobrir a tela.
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-auto">
      {/* Backdrop */}
      <div onClick={onClose} className="animate-fade-in absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal Content */}
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={TITLE_ID}
        className="animate-pop-in relative w-full max-w-md bg-white rounded-[2.5rem] p-8 shadow-volumetric border border-gray-100 overflow-hidden z-10"
      >
        {/* Background glow decorator */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gold/5 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button: área de toque mínima de 44x44px (antes ~36px) */}
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-full hover:bg-gray-100 text-text-soft hover:text-text-main transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label="Fechar modal"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-whatsapp/10 text-whatsapp flex items-center justify-center mx-auto mb-4">
            <MessageSquare size={24} />
          </div>
          <h3 id={TITLE_ID} className="text-2xl font-serif text-text-main font-bold">Falar no WhatsApp</h3>
          <p className="text-text-soft text-sm mt-1">
            Selecione qual unidade Fênix você deseja contatar:
          </p>
        </div>

        {/* Unit Buttons */}
        <div className="space-y-4">
          {UNIT_CONTACTS.map((unit) => (
            <button
              key={unit.id}
              onClick={() => handleSelectUnit(unit)}
              className="w-full flex items-center justify-between p-4 rounded-2xl border border-gray-100 hover:border-primary/20 bg-white hover:bg-primary/5 transition-all group hover:shadow-sm text-left"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${unit.color} text-white flex items-center justify-center shrink-0 shadow-sm`}>
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-text-main text-sm group-hover:text-primary transition-colors">
                    {unit.name}
                  </h4>
                  {/* 10px é abaixo do tamanho mínimo recomendado de legibilidade; o
                      contraste de text-soft em branco (~5:1) já passa AA, mas o
                      texto minúsculo por si só prejudica leitura — subimos para xs */}
                  <span className="text-xs font-black uppercase text-text-soft tracking-wider">
                    {unit.role}
                  </span>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-bg-light group-hover:bg-primary/10 text-text-soft group-hover:text-primary flex items-center justify-center transition-colors">
                <ArrowRight size={16} />
              </div>
            </button>
          ))}
        </div>

        {/* Note */}
        <p className="text-xs text-center text-text-soft mt-6 uppercase tracking-wider font-bold">
          Atendimento Funerário 24 Horas
        </p>
      </div>
    </div>,
    document.body,
  );
}
