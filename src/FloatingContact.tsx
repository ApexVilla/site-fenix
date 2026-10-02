import { WhatsAppIcon } from './ui';
import { useRoute } from './router';
import { contextoDaRota } from './components/conversao/links';
import WhatsAppLink from './components/conversao/WhatsAppLink';

/**
 * Botão flutuante do WhatsApp — só no computador e no tablet (≥ 768 px).
 * No celular o lugar dele é da barra fixa "Ligar 24h · WhatsApp"
 * (components/conversao/BarraContato.tsx): dois botões flutuando sobre o mesmo
 * canto disputariam o toque e cobririam o conteúdo.
 *
 * É um link de verdade para o WhatsApp da matriz; com o JavaScript no ar, abre
 * o seletor de unidade.
 */
const FloatingContact = () => {
  const { path } = useRoute();
  const { contexto, unidade } = contextoDaRota(path);

  return (
    <div className="hidden md:flex fixed bottom-8 right-8 z-[100] flex-col items-end gap-3 pointer-events-none">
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
            <div className="bg-white px-4 py-2 rounded-xl shadow-xl border border-primary/5 text-primary text-sm font-bold flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-whatsapp animate-pulse" />
              Dúvidas? Fale conosco 24h
              <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[6px] border-l-white" />
            </div>
          </div>

          {/* Anéis de pulso: param sozinhos para quem pediu menos movimento
              (regra de prefers-reduced-motion em index.css). */}
          <div className="absolute inset-0 rounded-full bg-whatsapp/20 animate-pulse-ring" />
          <div className="absolute inset-0 rounded-full bg-whatsapp/10 animate-pulse-ring [animation-delay:1s]" />

          <WhatsAppLink
            contexto={contexto}
            unidade={unidade}
            origem="botao-flutuante"
            aria-label="Falar com a Fênix Funerária pelo WhatsApp"
            className="relative w-16 h-16 bg-whatsapp text-white rounded-full flex items-center justify-center shadow-xl shadow-whatsapp/30 hover:shadow-2xl hover:shadow-whatsapp/40 hover:scale-110 hover:rotate-[5deg] active:scale-90 transition-all z-10 cursor-pointer pointer-events-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <WhatsAppIcon size={32} />
          </WhatsAppLink>
        </div>
      </div>
    </div>
  );
};

export default FloatingContact;
