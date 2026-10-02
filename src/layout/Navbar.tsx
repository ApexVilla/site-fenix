import { Fragment, useEffect, useRef, useState } from 'react';
import { Phone, Menu, X, ArrowRight, Instagram, Facebook, LifeBuoy } from 'lucide-react';
import { LOGO_SRC, LOGO_SRCSET_PNG, LOGO_SRCSET_WEBP } from '../ui';
import { PHONE, PHONE_E164, SOCIAL, UNITS } from '../data/site';
import { useRoute } from '../router';
import { GUIA_PATH, HEADER_LINKS } from '../components/conversao/links';

/**
 * Barra do topo — a mesma na home e nas páginas internas.
 *
 * `home`: na home os itens que têm seção na própria página são âncoras locais
 * (#plans) e o item da seção em leitura fica aceso; nas páginas internas eles
 * levam à página inteira do assunto (/planos). Em ambos os casos a barra
 * começa transparente sobre uma faixa escura (o hero da home, o cabeçalho das
 * páginas internas) e fica branca ao rolar.
 *
 * Dois caminhos, separados de propósito:
 *  - urgência — "Falecimento agora? Ligue 24h": escuro com filete dourado,
 *    sempre visível (inclusive no celular), liga para o plantão;
 *  - comercial — "Inscrição Digital": o botão azul de sempre.
 */

/** Botão de urgência. O mesmo desenho sobre o hero escuro e sobre a barra branca. */
const UrgencyCall = ({ compact = false }: { compact?: boolean }) => (
  <a
    href={`tel:${PHONE_E164}`}
    data-evento="clique_telefone"
    data-unidade={UNITS[0].id}
    data-contexto="urgencia"
    data-origem="cabecalho"
    className={`inline-flex items-center gap-2.5 min-h-[48px] rounded-2xl bg-footer-dark border border-gold/60 text-white shadow-md transition-colors hover:bg-footer hover:border-gold-light ${compact ? 'px-3' : 'px-4'}`}
  >
    <Phone size={compact ? 16 : 18} className="text-gold-light shrink-0" aria-hidden="true" />
    <span className="flex flex-col leading-tight text-left">
      <span className="text-[0.68rem] font-bold text-gold-light whitespace-nowrap">Falecimento agora?</span>
      <span className="text-sm font-black whitespace-nowrap">
        Ligue 24h
        {!compact && <span className="hidden xl:inline tabular font-bold"> · {PHONE}</span>}
      </span>
    </span>
  </a>
);

const Navbar = ({ home = false }: { home?: boolean }) => {
  const { path } = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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
    const sections = HEADER_LINKS
      .map((l) => (l.hash ? document.getElementById(l.hash.slice(1)) : null))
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

  // Esc fecha o menu do celular e devolve o foco ao botão que o abriu.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMobileOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const links = HEADER_LINKS.map((l) => {
    const local = home && l.hash ? l.hash : null;
    const pagePath = l.path.split('#')[0];
    return {
      name: l.name,
      href: local ?? l.path,
      // Na home acende a seção em leitura; nas páginas internas, a área do site.
      active: local
        ? activeSection === local.slice(1)
        : !home && pagePath !== '/' && (path === pagePath || path.startsWith(`${pagePath}/`)),
      current: (local ? 'true' : 'page') as 'true' | 'page',
      children: l.children,
      childActive: Boolean(l.children?.some((c) => c.path === path)),
    };
  });
  const solid = scrolled || mobileOpen;

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${solid ? 'navbar-scrolled bg-white/95 backdrop-blur-md shadow-md py-3' : 'on-dark bg-transparent py-5'}`}>
      {/* Barra de progresso de leitura: animação CSS ligada à rolagem (index.css) */}
      <div className="scroll-progress" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 flex justify-between items-center gap-2">
        <a href={home ? '#home' : '/'} aria-label="Fênix Funerária — voltar ao início" className="flex flex-col items-center justify-center group transition-transform active:scale-95 shrink-0">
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

        <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Navegação principal">
          {links.map((l) => {
            const linkClass = `text-sm transition-colors relative py-3 after:content-[''] after:absolute after:bottom-1.5 after:left-0 after:h-px after:bg-current after:transition-[width] after:duration-300 hover:after:w-full ${l.active || l.childActive ? 'after:w-full' : 'after:w-0'} ${
              scrolled
                ? l.active || l.childActive ? 'text-primary font-bold' : 'text-text-soft font-medium hover:text-primary'
                : l.active || l.childActive ? 'text-white font-bold' : 'text-white/85 font-medium hover:text-white'
            }`;
            const anchor = (
              <a href={l.href} aria-current={l.active ? l.current : undefined} className={linkClass}>
                {l.name}
              </a>
            );
            if (!l.children) return <Fragment key={l.name}>{anchor}</Fragment>;
            // Painel das unidades: abre no passar do mouse E no foco do
            // teclado (focus-within) — nada depende só de hover.
            return (
              <div key={l.name} className="relative group/sub">
                {anchor}
                <ul aria-label="Páginas das unidades" className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-64 invisible opacity-0 group-hover/sub:visible group-hover/sub:opacity-100 group-focus-within/sub:visible group-focus-within/sub:opacity-100 transition-opacity">
                  {l.children.map((c, ci) => (
                    <li key={c.path} className={`bg-white shadow-volumetric border-x border-gray-100 ${ci === 0 ? 'rounded-t-2xl border-t pt-2' : ''} ${ci === l.children!.length - 1 ? 'rounded-b-2xl border-b pb-2' : ''}`}>
                      <a
                        href={c.path}
                        aria-current={c.path === path ? 'page' : undefined}
                        className="flex items-center min-h-[44px] px-5 text-sm font-bold text-text-main hover:text-primary hover:bg-bg-light"
                      >
                        {c.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {/* Urgência: numa funerária o telefone é o produto, e quem perdeu
              alguém agora não pode ter de procurar o número. */}
          <UrgencyCall />

          <div className={`hidden 2xl:flex items-center gap-3 border-l pl-3 ${scrolled ? 'border-gray-200' : 'border-white/20'}`}>
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className={`w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:text-white hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] ${scrolled ? 'text-text-soft bg-black/5 hover:bg-none border border-gray-200' : 'text-white/85 bg-white/10 hover:bg-none border border-white/10'}`} aria-label="Instagram da Fênix Funerária">
              <Instagram size={16} aria-hidden="true" />
            </a>
            <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className={`w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:text-white hover:bg-[#1877F2] ${scrolled ? 'text-text-soft bg-black/5 border border-gray-200' : 'text-white/85 bg-white/10 border border-white/10'}`} aria-label="Facebook da Fênix Funerária">
              <Facebook size={16} className="fill-current" aria-hidden="true" />
            </a>
          </div>

          {/* Comercial: separado da urgência pelo desenho (azul, arredondado). */}
          <a
            href="/inscricao"
            className={`inline-flex items-center min-h-[48px] px-6 rounded-full text-sm font-bold whitespace-nowrap transition-all btn-shimmer active:scale-95 ${
              scrolled ? 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20' : 'bg-white/15 text-white border border-white/25 hover:bg-white/25 shadow-lg'
            }`}
          >
            Inscrição Digital
          </a>
        </nav>

        {/* Celular e tablet: urgência + botão do menu */}
        <div className="lg:hidden flex items-center gap-2">
          <UrgencyCall compact />
          <button
            ref={menuButtonRef}
            type="button"
            className={`w-12 h-12 shrink-0 flex items-center justify-center rounded-xl transition-colors ${solid ? 'text-primary bg-primary/5' : 'text-white bg-white/10'}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
          >
            {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* O menu fica sempre no HTML (o `aria-controls` do botão precisa do alvo,
          e os links existem para quem lê a página sem JavaScript); `hidden` o
          tira da tela, do Tab e do leitor de tela enquanto está fechado. A
          altura máxima deixa a barra fixa de contato visível embaixo. */}
      <nav
        id="menu-mobile"
        aria-label="Menu"
        hidden={!mobileOpen}
        className="lg:hidden bg-white border-t border-gray-100 animate-menu-in max-h-[calc(100dvh-9.5rem)] overflow-y-auto overscroll-contain"
      >
        <div className="px-5 pt-3 pb-6 flex flex-col">
          {links.map((l, i) => (
            <div key={l.name} className="border-b border-gray-100">
              <a
                href={l.href}
                aria-current={l.active ? l.current : undefined}
                style={{ animationDelay: `${i * 0.04}s` }}
                onClick={() => setMobileOpen(false)}
                className={`animate-slide-in font-bold text-lg min-h-[52px] flex items-center justify-between hover:text-primary transition-colors ${l.active ? 'text-primary' : 'text-text-main'}`}
              >
                {l.name}
                <ArrowRight size={16} className="text-text-soft" aria-hidden="true" />
              </a>
              {l.children && (
                <ul className="pb-2 pl-4">
                  {l.children.map((c) => (
                    <li key={c.path}>
                      <a
                        href={c.path}
                        aria-current={c.path === path ? 'page' : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center min-h-[48px] text-base hover:text-primary ${c.path === path ? 'text-primary font-bold' : 'text-text-soft'}`}
                      >
                        {c.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <a
            href={GUIA_PATH}
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex items-center gap-3 min-h-[56px] px-4 py-3 rounded-2xl bg-primary/5 border border-primary/10 text-primary font-bold leading-snug"
          >
            <LifeBuoy size={20} className="shrink-0" aria-hidden="true" />
            O que fazer quando alguém falece
          </a>

          <a
            href="/inscricao"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 min-h-[56px] px-6 rounded-2xl bg-primary text-white font-bold shadow-lg shadow-primary/20"
          >
            Inscrição Digital <ArrowRight size={18} aria-hidden="true" />
          </a>

          <div className="mt-5 flex justify-center gap-4 pt-5 border-t border-gray-100">
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform" aria-label="Instagram da Fênix Funerária">
              <Instagram size={20} aria-hidden="true" />
            </a>
            <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform" aria-label="Facebook da Fênix Funerária">
              <Facebook size={20} className="fill-current" aria-hidden="true" />
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
