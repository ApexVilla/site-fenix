import { useEffect, useState } from 'react';
import { Phone, Menu, X, ArrowRight, Instagram, Facebook } from 'lucide-react';
import { LOGO_SRC, LOGO_SRCSET_PNG, LOGO_SRCSET_WEBP } from '../ui';
import { NAV_LINKS, PHONE, PHONE_E164, SOCIAL } from '../data/site';

/**
 * Barra do topo — a mesma na home e nas páginas internas.
 *
 * `home`: na home os links de seção são âncoras locais (#plans) e o item da
 * seção em leitura fica aceso; nas páginas internas eles levam de volta à home
 * (/#plans). Em ambos os casos a barra começa transparente sobre uma faixa
 * escura (o hero da home, o cabeçalho das páginas internas) e fica branca ao
 * rolar.
 */
const Navbar = ({ home = false }: { home?: boolean }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Acende no menu a seção que está sendo lida. A margem recorta a viewport
  // até uma faixa central estreita — sem isso, seções curtas acendem duas
  // entradas ao mesmo tempo enquanto a página rola.
  useEffect(() => {
    if (!home) return;
    const sections = NAV_LINKS
      .map((l) => document.getElementById(l.hash.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [home]);

  const links = NAV_LINKS.map((l) => ({ name: l.name, id: l.hash.slice(1), href: (home ? '' : '/') + l.hash }));
  const solid = scrolled || mobileOpen;

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${solid ? 'navbar-scrolled bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      {/* Barra de progresso de leitura: animação CSS ligada à rolagem (index.css) */}
      <div className="scroll-progress" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-5 lg:px-8 flex justify-between items-center">
        <a href={home ? '#home' : '/'} aria-label="Fênix Funerária — voltar ao início" className="flex flex-col items-center justify-center group transition-transform active:scale-95">
          <picture>
            <source type="image/webp" srcSet={LOGO_SRCSET_WEBP} sizes="(min-width: 1024px) 80px, 64px" />
            <img
              src={LOGO_SRC}
              srcSet={LOGO_SRCSET_PNG}
              sizes="(min-width: 1024px) 80px, 64px"
              width={560}
              height={560}
              alt="Fênix Funerária"
              className={`w-auto object-contain transition-all duration-500 group-hover:scale-105 drop-shadow-[0_3px_10px_rgba(0,0,0,0.25)] ${solid ? 'h-12 md:h-14' : 'h-16 md:h-[4.5rem] lg:h-20'}`}
            />
          </picture>
          <span className={`text-[0.65rem] md:text-[0.75rem] font-black tracking-[0.4em] transition-colors uppercase pl-[0.4em] mt-1 ${solid ? 'text-text-soft' : 'text-white/90'}`}>
            Funerária
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
          {links.map(l => {
            const isActive = activeSection === l.id;
            return (
              <a
                key={l.name}
                href={l.href}
                aria-current={isActive ? 'true' : undefined}
                className={`text-sm transition-colors relative py-1 after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-current after:transition-[width] after:duration-300 hover:after:w-full ${isActive ? 'after:w-full' : 'after:w-0'} ${
                  scrolled
                    ? isActive ? 'text-primary font-bold' : 'text-text-soft font-medium hover:text-primary'
                    : isActive ? 'text-white font-bold' : 'text-white/80 font-medium hover:text-white'
                }`}
              >
                {l.name}
              </a>
            );
          })}

          {/* Numa funerária o telefone é o produto: precisa estar sempre à mão. */}
          <a
            href={`tel:${PHONE_E164}`}
            className={`hidden xl:flex flex-col justify-center leading-tight border-l pl-5 py-2 min-h-[44px] transition-colors ${scrolled ? 'border-gray-200' : 'border-white/20'}`}
          >
            <span className={`text-[0.6rem] font-black uppercase tracking-[0.18em] ${scrolled ? 'text-gold' : 'text-gold-light'}`}>
              Plantão 24 horas
            </span>
            <span className={`text-sm font-bold tabular-nums ${scrolled ? 'text-primary' : 'text-white'}`}>
              {PHONE}
            </span>
          </a>

          <div className={`flex items-center gap-3 border-l pl-3 ${scrolled ? 'border-gray-200' : 'border-white/20'}`}>
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className={`w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:text-white hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] ${scrolled ? 'text-text-soft bg-black/5 hover:bg-none border border-gray-200' : 'text-white/85 bg-white/10 hover:bg-none border border-white/10'}`} aria-label="Instagram">
              <Instagram size={16} />
            </a>
            <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className={`w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:text-white hover:bg-[#1877F2] ${scrolled ? 'text-text-soft bg-black/5 border border-gray-200' : 'text-white/85 bg-white/10 border border-white/10'}`} aria-label="Facebook">
              <Facebook size={16} className="fill-current" />
            </a>
          </div>

          <a href="/inscricao" className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all btn-shimmer active:scale-95 ${scrolled ? 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20' : 'bg-white/15 text-white backdrop-blur-md border border-white/25 hover:bg-white/25 shadow-lg'
            }`}>
            Inscrição Digital
          </a>
        </nav>

        <button
          className={`lg:hidden p-2 rounded-xl transition-colors ${solid ? 'text-primary bg-primary/5' : 'text-white bg-white/10'}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
          aria-controls="menu-mobile"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div id="menu-mobile" className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 overflow-hidden animate-menu-in">
          <div className="px-5 py-6 flex flex-col gap-2">
            {/* No celular, ligar é o caminho mais curto — vem antes do menu. */}
            <a
              href={`tel:${PHONE_E164}`}
              className="mb-4 flex items-center gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/10"
            >
              <span className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
                <Phone size={20} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[0.6rem] font-black uppercase tracking-[0.18em] text-gold">Plantão 24 horas</span>
                <span className="text-lg font-bold text-primary tabular-nums">{PHONE}</span>
              </span>
            </a>
            {links.map((l, i) => (
              <a
                key={l.name}
                href={l.href}
                style={{ animationDelay: `${i * 0.05}s` }}
                onClick={() => setMobileOpen(false)}
                className="animate-slide-in text-text-main font-bold text-lg py-3 flex items-center justify-between border-b border-gray-50 hover:text-primary transition-colors"
              >
                {l.name}
                <ArrowRight size={16} className="opacity-30" />
              </a>
            ))}
            <a
              href="/inscricao"
              style={{ animationDelay: '0.3s' }}
              onClick={() => setMobileOpen(false)}
              className="animate-rise-in mt-6 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-primary text-white font-bold shadow-xl shadow-primary/20"
            >
              Inscrição Digital <ArrowRight size={18} />
            </a>

            <div className="mt-6 flex justify-center gap-4 pt-6 border-t border-gray-100">
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform" aria-label="Facebook">
                <Facebook size={20} className="fill-current" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
