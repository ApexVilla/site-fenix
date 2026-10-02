import { MapPin, Phone, Instagram, Facebook } from 'lucide-react';
import CommercialPartner from '../CommercialPartner';
import { CERTIFICATE, NAV_LINKS, SLOGAN, SOCIAL, UNITS } from '../data/site';

/* `home`: na home os links de seção são âncoras locais (#plans); nas páginas
   internas eles voltam para a home (/#plans). */
const Footer = ({ home = false }: { home?: boolean }) => {
  const prefix = home ? '' : '/';
  const links = [
    { name: 'Início', href: home ? '#home' : '/' },
    ...NAV_LINKS.map((l) => ({ name: l.name, href: prefix + l.hash })),
    { name: 'Depoimentos', href: `${prefix}#testimonials` },
  ];

  return (
    <footer className="bg-footer text-footer-body pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-5">
              <span className="font-serif font-bold text-3xl text-white">Fênix</span>
              <span className="block text-[0.6rem] font-bold tracking-[0.2em] uppercase text-footer-muted mt-1">Funerária</span>
            </div>
            <p className="font-serif italic text-gold-light mb-5">“{SLOGAN}”</p>
            <p className="text-footer-body leading-relaxed mb-6 pr-4">
              Oferecendo dignidade, respeito e serenidade nos momentos mais delicados da vida por mais de 20 anos. Nossa missão é cuidar com humanidade.
            </p>
            <div className="flex gap-4 mb-6">
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] text-white flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-transparent hover:scale-110 shadow-md" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#1877F2] text-white flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-transparent hover:scale-110 shadow-md" aria-label="Facebook">
                <Facebook size={20} className="fill-current" />
              </a>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 inline-block">
              <p className="text-[11px] text-footer-muted uppercase tracking-[0.2em] font-bold mb-1">Autorização Ministério da Justiça</p>
              <p className="text-sm font-serif text-gold-light">Certificado N° {CERTIFICATE}</p>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Links Rápidos</h3>
            <ul className="space-y-3 text-sm">
              {links.map(l => (
                <li key={l.name}>
                  <a href={l.href} className="hover:text-gold-light transition-colors flex items-center gap-2 group py-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-gold-light transition-colors" />
                    {l.name}
                  </a>
                </li>
              ))}
              <li>
                <a href="/inscricao" className="hover:text-gold-light transition-colors flex items-center gap-2 group py-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary group-hover:bg-gold-light transition-colors" />
                  Inscrição Digital
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Nossos Serviços</h3>
            <ul className="space-y-3 text-sm">
              {['Assistência 24h', 'Planos Familiares', 'Translado por cobertura', 'Tanatopraxia (Ônix)', 'Ornamentação', 'Clínicas e Dentistas Conveniados'].map(s => (
                <li key={s} className="flex items-center gap-2 py-1">
                  <div className="w-1 h-1 rounded-full bg-white/20" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Nossas Unidades</h3>
            {/* Cada unidade com o seu próprio plantão: no rodapé de uma
                funerária, o telefone certo tem de estar ao lado do endereço
                certo — um número único para três cidades atrasa o socorro. */}
            <div className="space-y-5 text-sm">
              {UNITS.map((u) => {
                const plantao = u.phones[0];
                return (
                  <div key={u.city} className="flex items-start gap-3">
                    <MapPin size={16} className="text-gold-light shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-white font-bold text-xs mb-0.5">
                        {u.city}{u.label === 'Matriz' ? ' (Matriz)' : ''}
                      </p>
                      <p>{u.address}</p>
                      <a
                        href={`tel:${plantao.tel}`}
                        className="inline-flex items-center gap-1.5 mt-1 py-1 text-gold-light hover:text-white transition-colors"
                      >
                        <Phone size={13} className="shrink-0" aria-hidden="true" />
                        <span className="tabular">{plantao.display}</span>
                        <span className="text-footer-muted text-[0.7rem]">· {plantao.label.toLowerCase()}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mb-8 border-t border-white/10 pt-6">
          <CommercialPartner inverse />
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          {/* O ano vem do relógio de quem visita; o HTML do build pode ter sido gerado no ano anterior. */}
          <p suppressHydrationWarning>© {new Date().getFullYear()} Fênix Funerária LTDA. Todos os direitos reservados.</p>
          <div className="flex gap-6 flex-wrap justify-center md:justify-end">
            <a href="/privacidad" className="hover:text-white transition-colors py-2">Privacidade</a>
            <a href="/terms" className="hover:text-white transition-colors py-2">Termos</a>
            <a href="/exclusao" className="hover:text-white transition-colors py-2">Exclusão de Dados</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
