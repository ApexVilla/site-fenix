import { MapPin, Phone, Instagram, Facebook } from 'lucide-react';
import { WhatsAppIcon } from '../ui';
import { CERTIFICATE, SLOGAN, SOCIAL, UNITS } from '../data/site';
import { FOOTER_COLUMNS, UNIT_PATHS } from '../components/conversao/links';
import { DEPOIMENTOS } from '../components/conversao/depoimentos';
import { whatsappUrl } from '../components/conversao/whatsapp';
import { GA4_ID, META_PIXEL_ID } from '../analytics';
import { pedirPreferencias } from '../consentimento';

/* O rodapé é o mapa do site: todas as páginas, em colunas (planos, serviços,
   ajuda, unidades). O cabeçalho fica com poucos itens; quem procura algo
   específico — e o buscador — encontra aqui.

   `home`: na home os links para seções da própria página são âncoras locais
   (#about); nas páginas internas eles voltam para a home (/#about). */

const linkClass =
  'flex items-center gap-2 min-h-[48px] md:min-h-0 md:py-1.5 hover:text-gold-light transition-colors group';

const Footer = ({ home = false }: { home?: boolean }) => {
  const prefix = home ? '' : '/';
  const institucional = [
    { name: 'Início', path: home ? '#home' : '/' },
    { name: 'Sobre nós', path: `${prefix}#about` },
    { name: 'Coberturas dos planos', path: `${prefix}#coverage` },
    // Some junto com a seção quando não há depoimentos (ver depoimentos.ts).
    ...(DEPOIMENTOS.length ? [{ name: 'Depoimentos', path: `${prefix}#testimonials` }] : []),
  ];
  const columns = FOOTER_COLUMNS.map((c) => (c.title === 'Ajuda' ? { ...c, links: [...c.links, ...institucional] } : c));

  return (
    <footer className="bg-footer text-footer-body pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr_1.45fr] gap-x-6 gap-y-12 lg:gap-x-10 mb-16">
          <div className="col-span-2 lg:col-span-1">
            <div className="mb-5">
              <span className="font-serif font-bold text-3xl text-white">Fênix</span>
              <span className="block text-[0.6rem] font-bold tracking-[0.2em] uppercase text-footer-muted mt-1">Funerária</span>
            </div>
            <p className="font-serif italic text-gold-light mb-5">“{SLOGAN}”</p>
            <p className="text-footer-body leading-relaxed mb-6 pr-4">
              Oferecendo dignidade, respeito e serenidade nos momentos mais delicados da vida por mais de 20 anos. Nossa missão é cuidar com humanidade.
            </p>
            <div className="flex gap-4 mb-6">
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] text-white flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-transparent hover:scale-110 shadow-md" aria-label="Instagram da Fênix Funerária">
                <Instagram size={20} aria-hidden="true" />
              </a>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 hover:bg-[#1877F2] text-white flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-transparent hover:scale-110 shadow-md" aria-label="Facebook da Fênix Funerária">
                <Facebook size={20} className="fill-current" aria-hidden="true" />
              </a>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 inline-block">
              <p className="text-[11px] text-footer-muted uppercase tracking-[0.2em] font-bold mb-1">Autorização Ministério da Justiça</p>
              <p className="text-sm font-serif text-gold-light">Certificado N° {CERTIFICATE}</p>
            </div>
          </div>

          {columns.map((column, i) => (
            <nav key={column.title} aria-labelledby={`rodape-coluna-${i}`} className={column.title === 'Ajuda' ? 'col-span-2 sm:col-span-1' : ''}>
              <h2 id={`rodape-coluna-${i}`} className="font-sans tracking-wider text-white font-bold mb-4 md:mb-6 text-sm uppercase">{column.title}</h2>
              <ul className={`text-sm md:space-y-1.5 ${column.title === 'Ajuda' ? 'grid grid-cols-2 gap-x-6 sm:block' : ''}`}>
                {column.links.map((l) => (
                  <li key={l.path}>
                    <a href={l.path} className={linkClass}>
                      <span aria-hidden="true" className="hidden md:block w-1.5 h-1.5 shrink-0 rounded-full bg-white/10 group-hover:bg-gold-light transition-colors" />
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 lg:col-span-1">
            <h2 className="font-sans tracking-wider text-white font-bold mb-4 md:mb-6 text-sm uppercase">Unidades</h2>
            {/* Cada unidade com o seu próprio plantão e o seu WhatsApp: no
                rodapé de uma funerária, o telefone certo tem de estar ao lado
                do endereço certo — um número único para três cidades atrasa
                o socorro. */}
            <ul className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6 text-sm">
              {UNITS.map((u) => {
                const plantao = u.phones[0];
                return (
                  <li key={u.id} className="flex items-start gap-3">
                    <MapPin size={16} className="text-gold-light shrink-0 mt-4 md:mt-1" aria-hidden="true" />
                    <div className="min-w-0">
                      <a href={UNIT_PATHS[u.id]} className="flex items-center min-h-[48px] md:min-h-0 md:py-0.5 text-white font-bold hover:text-gold-light transition-colors">
                        {u.city}{u.label === 'Matriz' ? ' (Matriz)' : ''}
                      </a>
                      <p>{u.address}</p>
                      <a
                        href={`tel:${plantao.tel}`}
                        data-evento="clique_telefone"
                        data-unidade={u.id}
                        data-origem="rodape"
                        className="flex items-center gap-2 min-h-[48px] md:min-h-0 md:py-1 md:mt-1 text-gold-light hover:text-white transition-colors"
                      >
                        <Phone size={14} className="shrink-0" aria-hidden="true" />
                        <span className="tabular">{plantao.display}</span>
                        <span className="text-footer-muted text-xs">· {plantao.label.toLowerCase()}</span>
                      </a>
                      <a
                        href={whatsappUrl({ unidade: u.id, contexto: 'unidade' })}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-evento="clique_whatsapp"
                        data-unidade={u.id}
                        data-contexto="unidade"
                        data-origem="rodape"
                        className="flex items-center gap-2 min-h-[48px] md:min-h-0 md:py-1 text-gold-light hover:text-white transition-colors"
                      >
                        <WhatsAppIcon size={14} />
                        <span>WhatsApp<span className="sr-only"> da unidade de {u.city}</span></span>
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          {/* O ano vem do relógio de quem visita; o HTML do build pode ter sido gerado no ano anterior. */}
          <p suppressHydrationWarning>© {new Date().getFullYear()} Fênix Funerária LTDA. Todos os direitos reservados.</p>
          <div className="flex gap-x-6 flex-wrap justify-center md:justify-end">
            <a href="/privacidad" className="flex items-center min-h-[48px] md:min-h-0 md:py-2 hover:text-white transition-colors">Privacidade</a>
            <a href="/terms" className="flex items-center min-h-[48px] md:min-h-0 md:py-2 hover:text-white transition-colors">Termos</a>
            <a href="/exclusao" className="flex items-center min-h-[48px] md:min-h-0 md:py-2 hover:text-white transition-colors">Exclusão de Dados</a>
            {(GA4_ID || META_PIXEL_ID) && (
              <button type="button" onClick={pedirPreferencias} className="flex items-center min-h-[48px] md:min-h-0 md:py-2 hover:text-white transition-colors cursor-pointer">
                Preferências de cookies
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
