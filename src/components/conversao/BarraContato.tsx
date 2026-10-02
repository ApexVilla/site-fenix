import { Phone } from 'lucide-react';
import { WhatsAppIcon } from '../../ui';
import { useRoute } from '../../router';
import { contextoDaRota } from './links';
import { unidadePorId } from './whatsapp';
import WhatsAppLink from './WhatsAppLink';

/**
 * Barra fixa do celular (até 767 px): "Ligar 24h" e "WhatsApp", em todas as
 * páginas. No computador ela não existe — lá fica o botão flutuante.
 *
 * - Sai no HTML do build, com altura fixa, e o espaço dela é reservado por CSS
 *   (`padding-bottom` do body, ver "BARRA DE CONTATO" em index.css): não cobre
 *   o fim da página nem desloca nada quando o JavaScript chega.
 * - Os dois botões são links de verdade: funcionam antes de o JavaScript
 *   carregar. Com ele no ar, o WhatsApp abre o seletor de unidade.
 * - Na página de uma unidade, os dois botões falam com aquela unidade.
 */
export default function BarraContato() {
  const { path } = useRoute();
  const { contexto, unidade } = contextoDaRota(path);
  const plantao = unidadePorId(unidade).phones[0];

  return (
    <aside className="barra-contato" aria-label="Atendimento rápido">
      <a
        href={`tel:${plantao.tel}`}
        data-evento="clique_telefone"
        data-unidade={unidadePorId(unidade).id}
        data-contexto={contexto}
        data-origem="barra-fixa"
        className="barra-contato__botao bg-primary text-white active:bg-primary-dark"
      >
        <Phone size={20} aria-hidden="true" />
        Ligar 24h
      </a>
      <WhatsAppLink
        contexto={contexto}
        unidade={unidade}
        origem="barra-fixa"
        className="barra-contato__botao bg-whatsapp text-text-main active:brightness-95"
      >
        <WhatsAppIcon size={22} />
        WhatsApp
      </WhatsAppLink>
    </aside>
  );
}
