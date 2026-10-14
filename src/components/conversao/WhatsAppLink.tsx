import React, { useEffect, useState } from 'react';
import WhatsAppModal from '../../WhatsAppModal';
import { whatsappUrl, type ContextoWhatsApp, type UnidadeId } from './whatsapp';

/**
 * Botão de WhatsApp que é, antes de tudo, um link de verdade.
 *
 *   <WhatsAppLink contexto="plano-ametista" className="...">Falar no WhatsApp</WhatsAppLink>
 *   <WhatsAppLink unidade="catalao" contexto="unidade">WhatsApp de Catalão</WhatsAppLink>
 *
 * O HTML do build sai com `<a href="https://wa.me/…">` apontando para a matriz
 * (ou para a unidade informada): funciona sem JavaScript — que neste site só
 * chega depois da primeira pintura — e é rastreável. Com o JavaScript no ar, o
 * clique abre o seletor de unidade, a não ser que a unidade já esteja definida.
 *
 * Há um único seletor para o site todo: o `<WhatsAppHost />`, montado no App.
 */

interface Pedido {
  contexto: ContextoWhatsApp;
  texto?: string;
}

let abrirSeletor: ((pedido: Pedido) => void) | null = null;

/** Abre o seletor de unidade. Devolve `false` se ainda não há seletor na página. */
export function abrirWhatsApp(pedido: Pedido): boolean {
  if (!abrirSeletor) return false;
  abrirSeletor(pedido);
  return true;
}

/** Seletor de unidade do site. Uma instância só, no App. */
export function WhatsAppHost() {
  const [pedido, setPedido] = useState<Pedido | null>(null);

  useEffect(() => {
    abrirSeletor = setPedido;
    return () => {
      abrirSeletor = null;
    };
  }, []);

  return (
    <WhatsAppModal
      isOpen={pedido !== null}
      onClose={() => setPedido(null)}
      contexto={pedido?.contexto}
      baseMessage={pedido?.texto}
      type="direct"
    />
  );
}

export interface WhatsAppLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> {
  /** Escolhe a mensagem pronta (padrão: "geral") */
  contexto?: ContextoWhatsApp;
  /** Com a unidade definida o link vai direto para ela, sem seletor */
  unidade?: UnidadeId;
  /** Mensagem própria, no lugar da mensagem do contexto */
  texto?: string;
  /** Onde o botão está (barra fixa, rodapé, bloco de contato…), para a medição */
  origem?: string;
}

export default function WhatsAppLink({ contexto = 'geral', unidade, texto, origem, onClick, children, ...rest }: WhatsAppLinkProps) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || unidade) return;
    // Ctrl/Cmd/Shift + clique e botão do meio: o navegador abre o link como está.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (abrirWhatsApp({ contexto, texto })) event.preventDefault();
  };

  return (
    <a
      {...rest}
      href={whatsappUrl({ unidade, contexto, texto })}
      target="_blank"
      rel="noopener noreferrer"
      data-evento={unidade ? 'clique_whatsapp' : 'abrir_whatsapp'}
      data-unidade={unidade}
      data-contexto={contexto}
      data-origem={origem}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
