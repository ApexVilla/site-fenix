import React, { useState } from 'react';
import WhatsAppModal from './WhatsAppModal';
import { WhatsAppIcon } from './ui';

const FloatingContact = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-3 pointer-events-none">
        {/* Entra 2 s depois da página, por CSS: não disputa atenção com o hero. */}
        <div className="animate-float-in pointer-events-auto">
          <div className="relative group">
            {/* Tooltip: aria-hidden porque a informação já é lida via aria-label do
                botão; ainda assim exibimos no foco por teclado (group-focus-within)
                para dar o mesmo reforço visual que o hover dá ao mouse. */}
            <div
              aria-hidden="true"
              className="absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap"
            >
              <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-xl border border-primary/5 text-primary text-sm font-bold flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-whatsapp animate-pulse" />
                Dúvidas? Fale conosco 24h
                <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[6px] border-l-white/90" />
              </div>
            </div>

            {/* Anéis de pulso: param sozinhos para quem pediu menos movimento
                (regra de prefers-reduced-motion em index.css). */}
            <div className="absolute inset-0 rounded-full bg-whatsapp/20 animate-pulse-ring" />
            <div className="absolute inset-0 rounded-full bg-whatsapp/10 animate-pulse-ring [animation-delay:1s]" />

            {/* Main Button */}
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Falar com a Fênix Funerária pelo WhatsApp"
              className="relative w-16 h-16 bg-whatsapp text-white rounded-full flex items-center justify-center shadow-xl shadow-whatsapp/30 hover:shadow-2xl hover:shadow-whatsapp/40 hover:scale-110 hover:rotate-[5deg] active:scale-90 transition-all z-10 cursor-pointer pointer-events-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
            >
              <WhatsAppIcon size={32} />
            </button>
          </div>
        </div>
      </div>

      <WhatsAppModal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
        baseMessage="Olá, gostaria de receber mais informações sobre os planos Fênix."
        type="contact"
      />
    </>
  );
};

export default FloatingContact;
