import React, { useState, useEffect, useCallback, useRef, useMemo, lazy, Suspense } from 'react';
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import {
  Phone, MapPin, Clock, Heart, ShieldCheck, Globe, FileText, Users,
  CheckCircle2, Star, Menu, X, ArrowRight, Send, ChevronLeft, ChevronRight,
  Flower2, Truck, Home, BookOpen, Award, HandHeart, Crown, Sparkles,
  ClipboardCheck, Instagram, Facebook, Plus, BadgeCheck, Landmark, HelpCircle
} from 'lucide-react';
import SmartImage, { type ImageName } from './SmartImage';
import FloatingContact from './FloatingContact.tsx';
import WhatsAppModal from './WhatsAppModal.tsx';
import { FAQ } from './faq';
import { useSeo, PHONE, PHONE_E164, type ViewKey } from './seo';
import { ASSET_VERSION } from './imagePlaceholders';

// Rotas secundárias entram por code splitting: quem chega pela home não baixa
// o formulário de inscrição — de longe o maior componente do site — nem as
// páginas jurídicas, que quase ninguém abre.
const InscricaoDigital = lazy(() => import('./InscricaoDigital.tsx'));
const PrivacyPolicy = lazy(() => import('./PrivacyPolicy.tsx'));
const TermsOfService = lazy(() => import('./TermsOfService.tsx'));
const DataDeletion = lazy(() => import('./DataDeletion.tsx'));

/* ========== VOCABULÁRIO DE MOVIMENTO ========== */

/* Duas curvas para o site inteiro. Um conjunto pequeno e repetido é o que
   separa uma animação sóbria de uma colcha de retalhos: tudo desacelera com
   o mesmo tempo, então o movimento vira ritmo em vez de ruído. */
// O logotipo tem nome de arquivo fixo e o servidor o entrega com cache de 30
// dias. A impressão digital gerada pelo pipeline de imagens muda a URL junto com
// a arte — sem ela, quem já visitou o site continua vendo o logotipo antigo por
// semanas, mesmo depois do deploy. Gerada em scripts/build-images.py.
const LOGO_SRC = `/logo-280.png?v=${ASSET_VERSION}`;
const LOGO_SRCSET_PNG = `/logo-280.png?v=${ASSET_VERSION} 280w, /logo.png?v=${ASSET_VERSION} 560w`;
const LOGO_SRCSET_WEBP = `/logo-280.webp?v=${ASSET_VERSION} 280w, /logo.webp?v=${ASSET_VERSION} 560w`;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_SOFT = [0.21, 0.47, 0.32, 0.98] as const;

/* ========== UTILITY COMPONENTS ========== */

const FadeIn: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = '' }) => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, filter: 'blur(6px)' }}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: EASE_SOFT }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* Etiqueta de seção: filete + versalete. O filete dá um ponto de partida para
   o olho e evita que o texto miúdo pareça solto acima do título. */
const SectionLabel: React.FC<{ children: React.ReactNode; tone?: 'light' | 'dark' }> = ({ children, tone = 'light' }) => (
  <span className={`inline-flex items-center gap-3 font-bold tracking-[0.22em] uppercase text-[0.7rem] mb-5 ${tone === 'dark' ? 'text-gold-light' : 'text-secondary'}`}>
    <span aria-hidden="true" className={`h-px w-8 ${tone === 'dark' ? 'bg-gold-light/50' : 'bg-secondary/40'}`} />
    {children}
  </span>
);

const SectionTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-serif text-text-main mb-5 leading-[1.15] tracking-[-0.015em] text-balance ${className}`}>{children}</h2>
);

/* Counter hook */
function useCounter(target: number, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(!startOnView);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!startOnView) return;
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); obs.disconnect(); } }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [startOnView]);

  useEffect(() => {
    if (!started) return;
    let rafId: number;
    let startTime: number | null = null;
    // Desaceleração exponencial: rápido no início, pousa suave no valor final
    const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      setCount(Math.round(target * easeOutExpo(progress)));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, target, duration]);

  return { count, ref };
}

/* WhatsApp SVG */
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

/* ========== NAVBAR ========== */

/* Âncoras da navegação, compartilhadas entre barra do topo, menu e rodapé. */
const NAV_LINKS = [
  { name: 'Planos', href: '#plans' },
  { name: 'Coberturas', href: '#coverage' },
  { name: 'Sobre Nós', href: '#about' },
  { name: 'Unidades', href: '#units' },
  { name: 'Dúvidas', href: '#faq' },
  { name: 'Contato', href: '#contact' },
];

const Navbar = ({ navigateTo }: { navigateTo: (path: string, view: ViewKey) => void }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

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
    const sections = NAV_LINKS
      .map((l) => document.getElementById(l.href.slice(1)))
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
  }, []);

  const links = NAV_LINKS;

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${(scrolled || mobileOpen) ? 'navbar-scrolled bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <div className="max-w-7xl mx-auto px-5 lg:px-8 flex justify-between items-center">
        <a href="#home" aria-label="Fênix Funerária — voltar ao início" className="flex flex-col items-center justify-center group transition-transform active:scale-95">
          <picture>
            <source type="image/webp" srcSet={LOGO_SRCSET_WEBP} sizes="(min-width: 1024px) 80px, 64px" />
            <img
              src={LOGO_SRC}
              srcSet={LOGO_SRCSET_PNG}
              sizes="(min-width: 1024px) 80px, 64px"
              width={560}
              height={560}
              alt="Fênix Funerária"
              className={`w-auto object-contain transition-all duration-500 group-hover:scale-105 drop-shadow-[0_3px_10px_rgba(0,0,0,0.25)] ${(scrolled || mobileOpen) ? 'h-12 md:h-14' : 'h-16 md:h-[4.5rem] lg:h-20'}`}
            />
          </picture>
          <span className={`text-[0.65rem] md:text-[0.75rem] font-black tracking-[0.4em] transition-colors uppercase pl-[0.4em] mt-1 ${(scrolled || mobileOpen) ? 'text-text-soft' : 'text-white/90'}`}>
            Funerária
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
          {links.map(l => {
            const isActive = activeSection === l.href.slice(1);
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
            <a href="https://www.instagram.com/fenixfunerariaoficial?igsh=NnBldWkxdDN4eGxo" target="_blank" rel="noopener noreferrer" className={`w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:text-white hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] ${scrolled ? 'text-text-soft bg-black/5 hover:bg-none border border-gray-200' : 'text-white/85 bg-white/10 hover:bg-none border border-white/10'}`} aria-label="Instagram">
              <Instagram size={16} />
            </a>
            <a href="https://www.facebook.com/share/1DAGKTBw4a/" target="_blank" rel="noopener noreferrer" className={`w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:text-white hover:bg-[#1877F2] ${scrolled ? 'text-text-soft bg-black/5 border border-gray-200' : 'text-white/85 bg-white/10 border border-white/10'}`} aria-label="Facebook">
              <Facebook size={16} className="fill-current" />
            </a>
          </div>

          <a href="/inscricao" onClick={(e) => { e.preventDefault(); navigateTo('/inscricao', 'registration'); }} className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all btn-shimmer active:scale-95 ${scrolled ? 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20' : 'bg-white/15 text-white backdrop-blur-md border border-white/25 hover:bg-white/25 shadow-lg'
            }`}>
            Inscrição Digital
          </a>
        </nav>

        <button className={`lg:hidden p-2 rounded-xl transition-colors ${(scrolled || mobileOpen) ? 'text-primary bg-primary/5' : 'text-white bg-white/10'}`} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0, y: -20 }} 
            animate={{ opacity: 1, height: 'auto', y: 0 }} 
            exit={{ opacity: 0, height: 0, y: -20 }} 
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 overflow-hidden"
          >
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
                <motion.a 
                  key={l.name} 
                  href={l.href} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMobileOpen(false)} 
                  className="text-text-main font-bold text-lg py-3 flex items-center justify-between border-b border-gray-50 hover:text-primary transition-colors"
                >
                  {l.name}
                  <ArrowRight size={16} className="opacity-30" />
                </motion.a>
              ))}
              <motion.a 
                href="/inscricao" 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                onClick={(e) => { e.preventDefault(); setMobileOpen(false); navigateTo('/inscricao', 'registration'); }} 
                className="mt-6 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-primary text-white font-bold shadow-xl shadow-primary/20"
              >
                Inscrição Digital <ArrowRight size={18} />
              </motion.a>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mt-6 flex justify-center gap-4 pt-6 border-t border-gray-100"
              >
                <a href="https://www.instagram.com/fenixfunerariaoficial?igsh=NnBldWkxdDN4eGxo" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="https://www.facebook.com/share/1DAGKTBw4a/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform" aria-label="Facebook">
                  <Facebook size={20} className="fill-current" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

/* ========== HERO ========== */

const Hero = () => {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 300]);
  const textY = useTransform(scrollY, [0, 600], [0, -80]);
  const textOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax Background — é a imagem de LCP, por isso carrega com prioridade */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 will-change-transform">
        <SmartImage
          name="assets/hero-bg"
          alt=""
          priority
          sizes="100vw"
          className="w-full h-[130%]"
          imgClassName="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Véu de leitura. A foto de céu é clara justamente no centro, onde fica
          o texto — sem escurecer essa faixa, o branco e o dourado perdem
          contraste e o título some no fundo. Escurecer também assenta o tom:
          um azul mais profundo lê como sóbrio, não como banco de imagens. */}
      <div className="absolute inset-0 bg-primary/25 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-primary/25 to-primary/75 z-[1]" />

      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        <div className="absolute -top-20 right-[10%] w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[20%] left-[5%] w-[250px] h-[250px] bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="absolute bottom-0 left-0 w-full z-[2]">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-[60px] md:h-[100px]">
          <path d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,80 1440,60 L1440,120 L0,120 Z" fill="#F4F8FD" />
        </svg>
      </div>

      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 max-w-5xl mx-auto px-5 lg:px-8 text-center pt-28 pb-16 md:pt-40 md:pb-24 mt-0">
        <span className="inline-flex items-center gap-2 py-1.5 px-3 sm:py-2 sm:px-5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-bold tracking-wider sm:tracking-[0.22em] uppercase mb-8 shadow-xl">
          <BadgeCheck size={14} className="text-gold-light shrink-0" aria-hidden="true" />
          Atendimento humanizado 24h · Todas as religiões
        </span>
        {/* Os atrasos aqui são curtos de propósito. O texto do hero é o elemento
            de LCP: enquanto ele está em opacity 0, o Google conta como página
            ainda não carregada. Medido no site publicado, a cascata antiga
            (0,4s / 0,6s / 0,8s) empurrava o LCP em cerca de 1,4s sobre a foto,
            que já estava pronta. O escalonamento continua visível — só que em
            centésimos, não em meios segundos. */}
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }} className="text-[1.9rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.25rem] font-serif text-white leading-[1.06] tracking-[-0.02em] text-balance mb-6">
          Apoio completo nos momentos mais <strong className="text-gold font-normal italic">difíceis</strong>.
        </motion.h1>

        {/* Slogan da casa — vem do selo oficial da Fênix, não é texto de marketing. */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="font-serif italic text-gold-light text-lg sm:text-2xl md:text-[1.75rem] tracking-wide mb-8 drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)]"
        >
          “Sua amiga certa nas horas incertas”
        </motion.p>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-sm sm:text-base md:text-xl text-white font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] max-w-3xl mx-auto mb-12 leading-relaxed text-pretty">
          Planos funerários a partir de <strong className="text-gold-light font-semibold">R$ 53 por mês</strong>, com até 7 dependentes e assistência 24 horas em Goiás. Sua família protegida por quem cuida de famílias goianas há mais de 20 anos.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.28 }} className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-10">
          <a 
            href="#plans" 
            className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white text-primary border border-white/20 font-bold hover:bg-gradient-to-r hover:from-gold hover:to-gold-light hover:text-primary-dark hover:border-gold-light transition-all duration-500 shadow-[0_10px_30px_rgba(255,255,255,0.15)] hover:shadow-[0_10px_30px_rgba(201,169,110,0.35)] btn-shimmer flex items-center justify-center gap-3 group active:scale-95"
          >
            Conheça Nossos Planos <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform" />
          </a>
          <a href="#contact" className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-transparent border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2 active:scale-95">
            Fale Conosco
          </a>
        </motion.div>

        <motion.div 
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                delayChildren: 0.4,
                staggerChildren: 0.12
              }
            }
          }}
          initial="hidden"
          animate="visible"
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mt-10"
        >
          {[
            { icon: <Users size={16} className="text-gold-light" />, label: "+170 mil pessoas atendidas" },
            { icon: <MapPin size={16} className="text-gold-light" />, label: "3 unidades próprias em Goiás" },
            // Credencial oficial: num setor em que a confiança é tudo, ela vale
            // mais do que qualquer adjetivo — por isso sobe para a primeira dobra.
            { icon: <Landmark size={16} className="text-gold-light" />, label: "Autorizada pelo Ministério da Justiça" }
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { y: 25, opacity: 0, scale: 0.9 },
                visible: { y: 0, opacity: 1, scale: 1 }
              }}
              whileHover={{ 
                scale: 1.05, 
                backgroundColor: "rgba(255,255,255,0.12)",
                borderColor: "rgba(255,255,255,0.25)"
              }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="flex items-center gap-2 px-3 py-1.5 sm:px-5 sm:py-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white/90 text-xs sm:text-sm font-medium shadow-xl shadow-black/5 cursor-default transition-all duration-300"
            >
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10">
                {item.icon}
              </div>
              <span>{item.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div className="hidden lg:flex flex-col items-center gap-1 absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 z-10" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}>
        <div className="flex flex-col items-center gap-1">
          <span className="text-[0.6rem] tracking-[0.2em] uppercase">Rolar</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
};

/* ========== DIFFERENTIALS ========== */

const UnitImagesCarousel = () => {
  const images = useMemo(
    () => [
      { name: 'unidades/aparecida-1' as const, alt: 'Fachada da unidade matriz da Fênix Funerária em Aparecida de Goiânia' },
      { name: 'unidades/aparecida-2' as const, alt: 'Estrutura interna da unidade da Fênix Funerária em Aparecida de Goiânia' },
      { name: 'unidades/catalao' as const, alt: 'Unidade da Fênix Funerária em Catalão, Goiás' },
      { name: 'unidades/ipameri' as const, alt: 'Unidade da Fênix Funerária em Ipameri, Goiás' },
    ],
    []
  );
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="w-full h-full relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className="absolute inset-0"
        >
          <SmartImage
            name={images[current].name}
            alt={images[current].alt}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-4 right-4 flex gap-1 z-20 pointer-events-none">
        {images.map((_, idx) => (
          <div
            key={idx}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${current === idx ? 'bg-gold-light w-3' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
};

const Differentials = () => {
  const items = [
    { icon: <Clock size={24} />, title: 'Atendimento 24h', desc: 'Estamos sempre aqui. Dia, noite, feriados — você nunca estará sozinho.', image: 'assets/diff_24h' as const, alt: 'Equipe da Fênix Funerária de plantão durante a madrugada', accent: 'from-primary to-secondary' },
    { icon: <Heart size={24} />, title: 'Planos Acessíveis', desc: 'Proteção que cabe no bolso, com planos a partir de R$ 53/mês para toda a família.', image: 'assets/diff_plans' as const, alt: 'Família reunida analisando as opções de plano funerário', accent: 'from-gold to-gold-light' },
    { icon: <Globe size={24} />, title: 'Todas as Religiões', desc: 'Respeitamos cada crença e tradição. Católicos, evangélicos, espíritas e todas as fés.', image: 'assets/diff_religions' as const, alt: 'Símbolos de diferentes religiões representando o respeito a todas as crenças', accent: 'from-secondary to-accent' },
    { icon: <ShieldCheck size={24} />, title: 'Suporte Completo', desc: 'Cuidamos de tudo com carinho — da documentação ao acolhimento da sua família.', image: 'assets/diff_support' as const, alt: 'Atendente da Fênix acolhendo um familiar durante o atendimento', accent: 'from-primary to-secondary' },
    { icon: <Truck size={24} />, title: 'Cobertura Ampla', desc: 'Translado conforme o plano: Fênix até 280 km, Ônix todo Goiás e Brasília.', image: 'assets/diff_coverage' as const, alt: 'Veículo de translado da Fênix Funerária em estrada de Goiás', accent: 'from-gold to-gold-light' },
    { icon: <HandHeart size={24} />, title: 'Respeito e Dignidade', desc: 'Cada família é única. Tratamos cada despedida com o amor que ela merece.', image: 'assets/diff_dignity' as const, alt: 'Sala de velório da Fênix preparada com ornamentação floral', accent: 'from-secondary to-accent' },
  ];

  return (
    <section className="py-12 md:py-24 bg-bg-light section-pattern overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <SectionLabel>Nossos Diferenciais</SectionLabel>
            <SectionTitle>Por que escolher a <span className="italic text-primary">Fênix</span>?</SectionTitle>
            <p className="text-text-soft text-lg">Mais do que um serviço, oferecemos acolhimento. Porque nos momentos difíceis, cada detalhe importa.</p>
          </FadeIn>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <motion.div 
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-premium group h-full overflow-hidden transition-shadow duration-500 flex flex-col"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10 opacity-70 group-hover:opacity-40 transition-opacity duration-300" />
                  {item.title === 'Atendimento 24h' ? (
                    <UnitImagesCarousel />
                  ) : (
                    <SmartImage
                      name={item.image}
                      alt={item.alt}
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  )}
                  <div className="absolute bottom-4 left-4 z-20 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/95 text-primary flex items-center justify-center shadow-md">
                      {item.icon}
                    </div>
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between relative">
                  <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${item.accent} opacity-60 group-hover:opacity-100 transition-opacity`} />
                  <div className="pl-3">
                    <h3 className="text-lg font-serif text-text-main mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-text-soft text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ========== PLANS ========== */

const Plans = () => {
  const plans = [
    {
      name: 'Plano Fênix', price: 'R$ 53', period: '/mês',
      desc: 'Adesão: R$ 150,00',
      features: [
        'Remoção do corpo',
        'Urna (Caixão)',
        'Cortejo',
        'Tule Nylon',
        'Velas para velório',
        'Flores ornamentais',
        'Sala de velório (Aparecida/Goiânia)',
        'Castiçais, Suporte, Paramentos',
        'Invol',
        'Translado até 280,00 KM',
        'Clínicas e Dentistas Conveniados: descontos em exames, consultas e procedimentos',
        'Você pode ter 07 dependentes',
        'Carência: 90 dias (funerário), imediato (médico/odonto após 1ª mensalidade paga)'
      ],
      highlight: false, color: 'border-t-secondary'
    },
    {
      name: 'Plano Ônix', price: 'R$ 68', period: '/mês',
      desc: 'Adesão: R$ 150,00',
      features: [
        'Remoção do corpo',
        'Urna (Caixão)',
        'Cortejo',
        'Tule Nylon',
        'Velas para velório',
        'Flores ornamentais',
        'Sala de velório (Aparecida/Goiânia)',
        'Castiçais, Suporte, Paramentos',
        'Invol',
        'Translado todo estado de Goiás e Brasília',
        'Preparação do corpo (Tanatopraxia/Embalsamamento)',
        'Terno masculino/Roupa feminina',
        'Coroa de Flores',
        'Clínicas e Dentistas Conveniados: descontos em exames, consultas e procedimentos',
        'Você pode ter 07 dependentes',
        'Carência: 90 dias (funerário), imediato (médico/odonto após 1ª mensalidade paga)'
      ],
      highlight: true, color: 'border-t-gold'
    }
  ];

  return (
    <section id="plans" className="py-12 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <SectionLabel>Prevenção e Cuidado</SectionLabel>
            <SectionTitle>Planos Funerários</SectionTitle>
            <p className="text-text-soft text-lg">Garantir a tranquilidade da sua família no futuro é um ato de amor no presente.</p>
          </FadeIn>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <motion.div 
                whileHover={{ y: -12 }}
                className={`relative p-10 rounded-[3rem] border ${plan.color} border-t-[5px] h-full flex flex-col transition-shadow duration-500 ${plan.highlight ? 'bg-primary text-white shadow-volumetric' : 'bg-white border-gray-100 shadow-premium'
                }`}>
                {plan.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 badge-popular z-10 inline-flex items-center gap-1.5">
                    <Star size={11} fill="currentColor" aria-hidden="true" />
                    Mais escolhido
                  </div>
                )}
                <h3 className={`text-3xl font-serif mb-3 ${plan.highlight ? 'text-white' : 'text-text-main'}`}>{plan.name}</h3>
                <p className={`text-base mb-8 ${plan.highlight ? 'text-white/85' : 'text-text-soft'}`}>{plan.desc}</p>
                {/* A caixa de preço precisa de tratamento por variante: o
                    branco translúcido só tem contraste sobre o cartão azul. */}
                <div className={`mb-8 p-6 rounded-2xl border ${plan.highlight ? 'bg-white/10 border-white/15' : 'bg-bg-light border-gray-100'}`}>
                  <span className="text-5xl font-bold tracking-tight tabular-nums">{plan.price}</span>
                  <span className={`text-base ml-1 ${plan.highlight ? 'text-white/75' : 'text-text-soft'}`}>{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-4">
                      <div className={`shrink-0 mt-1 w-5 h-5 rounded-full flex items-center justify-center ${plan.highlight ? 'bg-gold/20 text-gold' : 'bg-secondary/10 text-secondary'}`}>
                        <CheckCircle2 size={14} />
                      </div>
                      <span className={`text-base ${plan.highlight ? 'text-white/90' : 'text-text-soft'}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`w-full py-5 rounded-2xl font-bold text-lg text-center transition-all btn-shimmer active:scale-95 shadow-lg block ${plan.highlight ? 'bg-white text-primary hover:bg-bg-light shadow-white/10' : 'bg-primary text-white hover:bg-primary-dark shadow-primary/20'
                  }`}>
                  Solicitar Proposta
                </a>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ========== HOW IT WORKS ========== */

const HowItWorks = () => {
  const steps = [
    { num: '01', title: 'Escolha o Plano', desc: 'Selecione o plano ideal para sua família entre nossas opções.', icon: <BookOpen size={24} /> },
    { num: '02', title: 'Cadastre-se', desc: 'Preencha seus dados e dos dependentes de forma simples e rápida.', icon: <FileText size={24} /> },
    { num: '03', title: 'Receba seu Cartão', desc: 'Você recebe o cartão de identificação do plano em sua casa.', icon: <Award size={24} /> },
    { num: '04', title: 'Esteja Protegido', desc: 'Acione a equipe 24h conforme as coberturas do plano contratado.', icon: <ShieldCheck size={24} /> },
  ];

  return (
    <section className="py-12 md:py-20 bg-bg-light">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <FadeIn>
            <SectionLabel>Simples e Rápido</SectionLabel>
            <SectionTitle>Como Funciona</SectionTitle>
            <p className="text-text-soft">Em poucos passos sua família já está protegida.</p>
          </FadeIn>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <FadeIn key={i} delay={i * 0.12}>
              <div className="text-center relative">
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center mx-auto mb-5 shadow-lg shadow-primary/20">
                  {s.icon}
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-secondary/30 to-transparent" />
                )}
                <span className="text-xs font-bold text-gold tracking-wider">PASSO {s.num}</span>
                <h3 className="text-lg font-serif text-text-main mt-2 mb-2">{s.title}</h3>
                <p className="text-text-soft text-sm leading-relaxed">{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ========== ABOUT ========== */

const About = () => {
  const c1 = useCounter(20, 2000);
  // Soma das três unidades: Aparecida, Catalão e Ipameri
  const c2 = useCounter(170000, 2200);
  const c3 = useCounter(3, 2000);

  return (
    <section id="about" className="py-12 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <FadeIn>
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-[3rem] transform -rotate-1 z-0 transition-transform group-hover:rotate-1 duration-700" />
              <SmartImage
                name="assets/family"
                alt="Família reunida, representando as famílias goianas acompanhadas pela Fênix Funerária"
                sizes="(min-width: 1024px) 600px, 100vw"
                className="relative z-10 w-full h-[500px] rounded-[3rem] shadow-volumetric"
                imgClassName="w-full h-full object-cover"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="absolute -bottom-8 -right-8 bg-white/90 backdrop-blur-md p-7 rounded-[2.5rem] shadow-volumetric z-20 border border-primary/5" 
                ref={c1.ref}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20"><Award size={28} /></div>
                  <div>
                    <div className="font-serif text-4xl text-primary font-bold leading-none">{c1.count}+</div>
                    <p className="text-sm text-text-soft font-bold mt-1 uppercase tracking-wider">Anos de História</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <SectionLabel>Nossa Essência</SectionLabel>
            <SectionTitle className="text-2xl sm:text-4xl lg:text-5xl">Compromisso com a <span className="italic text-primary">serenidade</span> e o <span className="italic text-primary">respeito</span>.</SectionTitle>
            <p className="text-text-soft mb-6 text-sm sm:text-lg leading-relaxed">
              Há mais de 20 anos, a Fênix Funerária acolhe famílias com carinho, dignidade e profissionalismo. Sabemos que cada despedida é única, e por isso tratamos cada família como se fosse a nossa.
            </p>
            <p className="text-text-soft mb-10 text-sm sm:text-lg leading-relaxed">
              Nossa equipe cuida de todos os trâmites com delicadeza, para que você tenha espaço e tranquilidade nos momentos mais difíceis. Estamos aqui como um ombro amigo — sempre.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-10 p-8 bg-bg-light rounded-[2.5rem] shadow-inner shadow-gray-200/50">
              <div className="text-center" ref={c2.ref}>
                <div className="font-serif text-3xl md:text-4xl text-primary font-bold">{c2.count.toLocaleString('pt-BR')}+</div>
                <p className="text-xs text-text-soft font-bold mt-2 uppercase tracking-tight leading-tight">Pessoas<br />atendidas</p>
              </div>
              <div className="text-center" ref={c3.ref}>
                <div className="font-serif text-3xl md:text-4xl text-primary font-bold">{c3.count}</div>
                <p className="text-xs text-text-soft font-bold mt-2 uppercase tracking-tighter">Unidades</p>
              </div>
              <div className="text-center">
                <div className="font-serif text-3xl md:text-4xl text-primary font-bold">24h</div>
                <p className="text-xs text-text-soft font-bold mt-2 uppercase tracking-tighter">Plantão</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Atendimento Humanizado', 'Transparência Total', 'Ética Profissional', 'Estrutura Acolhedora'].map((v, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-2xl border border-gray-50 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-text-main text-sm font-bold">{v}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

/* ========== NOSSAS UNIDADES ========== */

interface UnitPhone {
  /** Ex.: "Plantão 24h" ou "Comercial" */
  label: string;
  /** Como aparece na tela */
  display: string;
  /** Formato E.164 para o link tel: */
  tel: string;
}

interface Unit {
  city: string;
  label: string;
  address: string;
  cep: string;
  phones: readonly UnitPhone[];
  images: readonly ImageName[];
  map: string;
}

const UnitCard = ({ unit, delay }: { unit: Unit; delay: number; key?: React.Key }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const images = unit.images;

  // Alterna as fotos automaticamente quando a unidade tem mais de uma
  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [images.length]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentIdx((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <FadeIn delay={delay}>
      <motion.div 
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="bg-white rounded-[2rem] overflow-hidden shadow-premium border border-gray-50 group h-full flex flex-col"
      >
        <div className="relative h-56 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="absolute inset-0"
            >
              <SmartImage
                name={images[currentIdx]}
                alt={`Unidade da Fênix Funerária em ${unit.city}, Goiás — foto ${currentIdx + 1} de ${images.length}`}
                sizes="(min-width: 768px) 400px, 100vw"
                className="w-full h-full"
                imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/75 to-transparent pointer-events-none" />
          
          <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold rounded-full pointer-events-none shadow-sm">{unit.label}</span>
          <h3 className="absolute bottom-4 left-5 text-white font-serif text-2xl drop-shadow-lg pointer-events-none">{unit.city}</h3>

          {images.length > 1 && (
            <>
              {/* Setas de navegação. Ficam visíveis no toque e no teclado —
                  só aparecer no hover deixaria o carrossel inoperante no
                  celular, que é de onde vem a maior parte do acesso. */}
              <button
                onClick={handlePrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 shadow-md backdrop-blur-sm"
                aria-label={`Ver foto anterior da unidade de ${unit.city}`}
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 shadow-md backdrop-blur-sm"
                aria-label={`Ver próxima foto da unidade de ${unit.city}`}
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>

              {/* Indicadores de posição */}
              <div className="absolute bottom-4 right-5 flex gap-1.5 pointer-events-none">
                {images.map((_: any, idx: number) => (
                  <div
                    key={idx}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${currentIdx === idx ? 'bg-gold-light w-3' : 'bg-white/60'}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
        <div className="p-6 flex flex-col gap-4 flex-grow justify-between">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-text-soft text-sm leading-relaxed">{unit.address}<br/>CEP: {unit.cep}</p>
            </div>
            {unit.phones.map((p) => (
              <a
                key={p.tel}
                href={`tel:${p.tel}`}
                className="flex items-center gap-3 min-h-[44px] -my-1 py-1 rounded-lg text-text-soft hover:text-primary transition-colors"
              >
                <Phone size={18} className="text-primary shrink-0" aria-hidden="true" />
                <span className="text-sm leading-tight">
                  <span className="block text-[0.65rem] font-black uppercase tracking-[0.14em] text-gold">{p.label}</span>
                  <span className="tabular">{p.display}</span>
                </span>
              </a>
            ))}
          </div>
          <a
            href={unit.map}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-primary/15 bg-primary/5 text-primary text-sm font-bold hover:bg-primary hover:text-white transition-colors"
          >
            Como chegar
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </FadeIn>
  );
};

/* Unidades — fonte única para a seção "Nossas Unidades" e para o rodapé. */
const UNITS: readonly Unit[] = [
  {
    city: 'Aparecida de Goiânia',
    label: 'Matriz',
    address: 'Av. B, s/n - St. Araguaia',
    cep: '74981-150',
    phones: [{ label: 'Plantão 24h', display: '(62) 3283-0202', tel: '+556232830202' }] as const,
    images: ['unidades/aparecida-1', 'unidades/aparecida-2'] as const,
    map: 'https://www.google.com/maps/search/?api=1&query=Av.+B,+Setor+Araguaia,+Aparecida+de+Goi%C3%A2nia+-+GO,+74981-150',
  },
  {
    city: 'Catalão',
    label: 'Filial',
    address: 'R. Margarida Silva, 48 - Elias Safatle',
    cep: '75701-000',
    phones: [
      { label: 'Plantão 24h', display: '(64) 99965-4683', tel: '+5564999654683' },
      { label: 'Comercial', display: '(64) 99224-3622', tel: '+5564992243622' },
    ] as const,
    images: ['unidades/catalao'] as const,
    map: 'https://www.google.com/maps/search/?api=1&query=R.+Margarida+Silva,+48,+Elias+Safatle,+Catal%C3%A3o+-+GO,+75701-000',
  },
  {
    city: 'Ipameri',
    label: 'Filial',
    address: 'R. Vitorino Benvinhati, 30 - Dom Vital',
    cep: '75780-000',
    phones: [
      { label: 'Plantão 24h', display: '(64) 99283-9592', tel: '+5564992839592' },
      { label: 'Fixo', display: '(64) 3491-3702', tel: '+556434913702' },
      { label: 'Administrativo', display: '(62) 99828-5678', tel: '+5562998285678' },
    ] as const,
    images: ['unidades/ipameri'] as const,
    map: 'https://www.google.com/maps/search/?api=1&query=R.+Vitorino+Benvinhati,+30,+Dom+Vital,+Ipameri+-+GO,+75780-000',
  },
];

const Units = () => {
  return (
    <section id="units" className="py-12 md:py-24 bg-bg-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <SectionLabel>Presença Regional</SectionLabel>
            <SectionTitle>Nossas <span className="italic text-primary">Unidades</span></SectionTitle>
            <p className="text-text-soft text-lg">Estamos perto de você, com 3 unidades no interior de Goiás para atender sua família com todo cuidado.</p>
          </FadeIn>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {UNITS.map((u, i) => (
            <UnitCard key={i} unit={u} delay={i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
};
/* ========== TESTIMONIALS ========== */

const Testimonials = () => {
  const testimonials = [
    { text: 'Em um momento de tanta dor, a equipe da Fênix foi um verdadeiro anjo. Cuidaram de tudo com delicadeza e profissionalismo que nos trouxe muita paz.', author: 'Maria Aparecida', city: 'Aparecida de Goiânia, GO' },
    { text: 'A transparência e o respeito com que fomos tratados fizeram toda a diferença. A estrutura é impecável e o atendimento verdadeiramente humanizado.', author: 'José Carlos Mendes', city: 'Catalão, GO' },
    { text: 'Não precisamos nos preocupar com nenhuma burocracia. Resolveram tudo de forma rápida e discreta, permitindo que focássemos na nossa despedida.', author: 'Ana Paula Ferreira', city: 'Ipameri, GO' },
    { text: 'A Fênix nos acolheu como família. O suporte durante todo o processo foi fundamental para nossa tranquilidade. Recomendo de coração.', author: 'Roberto Santos', city: 'Goiânia, GO' },
  ];

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, [paused, testimonials.length]);

  return (
    <section id="testimonials" className="py-12 md:py-20 bg-bg-light">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <FadeIn>
            <SectionLabel>Depoimentos</SectionLabel>
            <SectionTitle>Palavras de quem confia em nós</SectionTitle>
          </FadeIn>
        </div>

        <div className="max-w-3xl mx-auto" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 relative min-h-[250px]">
            <div className="absolute top-6 left-8 text-5xl text-primary/10 font-serif">"</div>
            <AnimatePresence mode="wait">
              <motion.div key={current} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.5 }}>
                <div className="flex gap-1 text-gold mb-5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                {/* blockquote + cite: é a marcação correta para depoimento e
                    ajuda o buscador a entender o texto como citação, não como
                    conteúdo próprio da página. */}
                <blockquote className="text-text-main text-lg md:text-xl italic leading-relaxed mb-8 font-light text-pretty">
                  “{testimonials[current].text}”
                </blockquote>
                <div className="flex items-center gap-3">
                  <div aria-hidden="true" className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                    {testimonials[current].author.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </div>
                  <cite className="not-italic">
                    <span className="block font-bold text-text-main text-sm">{testimonials[current].author}</span>
                    <span className="block text-text-soft text-xs">{testimonials[current].city}</span>
                  </cite>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-text-soft hover:text-primary hover:border-primary transition-colors"
              aria-label="Ver depoimento anterior"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <div className="flex">
              {testimonials.map((_, i) => (
                /* O ponto é pequeno por design, mas o botão que o contém tem
                   44px — o alvo de toque não pode ter o tamanho do desenho. */
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="w-11 h-11 flex items-center justify-center group"
                  aria-label={`Ver depoimento ${i + 1} de ${testimonials.length}`}
                  aria-current={i === current ? 'true' : undefined}
                >
                  <span className={`h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-primary w-7' : 'bg-gray-300 w-2.5 group-hover:bg-gray-400'}`} />
                </button>
              ))}
            </div>
            <button
              onClick={() => setCurrent(c => (c + 1) % testimonials.length)}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-text-soft hover:text-primary hover:border-primary transition-colors"
              aria-label="Ver próximo depoimento"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ========== COVERAGE ========== */

const Coverage = () => {
  const items = [
    { icon: <Crown size={30} />, name: 'Urna / Caixão', color: '#1B4F8A' }, // Primary Blue
    { icon: <Truck size={30} />, name: 'Traslado', color: '#C9A96E' }, // Gold
    { icon: <Home size={30} />, name: 'Sala de Velório', color: '#10B981' }, // Green
    { icon: <Heart size={30} />, name: 'Tanatopraxia', color: '#1B4F8A' },
    { icon: <FileText size={30} />, name: 'Castiçais e Paramentos', color: '#C9A96E' },
    { icon: <Clock size={30} />, name: 'Carência Reduzida', color: '#10B981' },
    { icon: <Flower2 size={30} />, name: 'Coroa de Flores', color: '#1B4F8A' },
    { icon: <Sparkles size={30} />, name: 'Paramentação', color: '#C9A96E' },
    { icon: <ClipboardCheck size={30} />, name: 'Clínicas Conveniadas', color: '#10B981' },
    { icon: <HandHeart size={30} />, name: 'Atendimento Humanizado', color: '#1B4F8A' },
  ];

  const innerRef = React.useRef<HTMLDivElement>(null);
  const sectionRef = React.useRef<HTMLElement>(null);
  const rotationY = React.useRef(0);
  const isDragging = React.useRef(false);
  const isManual = React.useRef(false);
  const dragStartX = React.useRef(0);
  const baseRotation = React.useRef(0);

  /* A rotação contínua é uma animação CSS (ver .services-3d-inner em index.css).
     Antes ela era um loop de requestAnimationFrame que reescrevia o transform a
     cada quadro — 60 execuções de JavaScript por segundo, no mesmo thread que
     responde aos cliques do usuário. Em CSS o compositor cuida disso na GPU e o
     thread principal fica livre.

     O JavaScript só assume o transform quando o usuário toma o controle
     (arraste ou setas); a partir daí a classe --manual desliga a animação. */
  const SPIN_DURATION_MS = 40000;

  /* O anel só gira enquanto está na tela. Sem isto a animação roda o tempo
     inteiro — inclusive com a seção fora de vista, e mesmo com a aba em segundo
     plano —, o que num celular é bateria gasta para desenhar o que ninguém está
     vendo. Pausar não perde o ângulo: `animation-play-state: paused` congela o
     currentTime que o arraste manual usa para retomar de onde parou. */
  useEffect(() => {
    const anel = innerRef.current;
    const secao = sectionRef.current;
    if (!anel || !secao) return;
    // Observa a seção, não o anel: o anel vive num contexto 3D e a caixa que ele
    // reporta ao observador não corresponde ao que está de fato visível.
    const observador = new IntersectionObserver(
      ([entrada]) => anel.classList.toggle('services-3d-inner--paused', !entrada.isIntersecting),
      { rootMargin: '150px' },
    );
    observador.observe(secao);
    return () => observador.disconnect();
  }, []);

  const applyTransform = () => {
    if (innerRef.current) {
      innerRef.current.style.transform = `perspective(1000px) rotateX(-4deg) rotateY(${rotationY.current}deg)`;
    }
  };

  /* Ângulo atual da animação CSS, lido pela Web Animations API. Pegar o valor
     daqui — e não do transform computado — evita forçar um recálculo de layout
     e dispensa desmontar a matriz 3D para achar o rotateY. */
  const currentCssAngle = () => {
    const anim = innerRef.current?.getAnimations?.()[0];
    const time = anim?.currentTime;
    if (time == null) return rotationY.current;
    return ((Number(time) % SPIN_DURATION_MS) / SPIN_DURATION_MS) * 360;
  };

  const takeManualControl = () => {
    if (isManual.current) return;
    rotationY.current = currentCssAngle();
    isManual.current = true;
    innerRef.current?.classList.add('services-3d-inner--manual');
    applyTransform();
  };

  const startDrag = (clientX: number) => {
    takeManualControl();
    isDragging.current = true;
    dragStartX.current = clientX;
    baseRotation.current = rotationY.current;
  };

  const moveDrag = (clientX: number) => {
    if (!isDragging.current) return;
    rotationY.current = baseRotation.current + (clientX - dragStartX.current) * 0.45;
    applyTransform();
  };

  const endDrag = () => {
    isDragging.current = false;
  };

  const step = (direction: 1 | -1) => {
    takeManualControl();
    rotationY.current += direction * (360 / items.length);
    applyTransform();
  };

  return (
    <section ref={sectionRef} id="coverage" className="py-12 md:py-24 services-3d-section overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <FadeIn>
            <SectionLabel tone="dark">Coberturas</SectionLabel>
            <SectionTitle className="text-white">Serviços Inclusos nos Planos</SectionTitle>
            <p className="text-slate-200">Todos os nossos planos incluem uma gama completa de serviços para que você não precise se preocupar com nada.</p>
          </FadeIn>
        </div>
        
        <div
          className="services-3d-wrapper cursor-grab active:cursor-grabbing relative"
          onMouseDown={(e) => startDrag(e.clientX)}
          onMouseMove={(e) => moveDrag(e.clientX)}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          onTouchStart={(e) => startDrag(e.touches[0].clientX)}
          onTouchMove={(e) => moveDrag(e.touches[0].clientX)}
          onTouchEnd={endDrag}
        >
          {/* O transform inicial fica por conta do CSS: definir aqui via style
              inline atrapalharia a troca entre animação e controle manual. */}
          <div
            ref={innerRef}
            className="services-3d-inner"
            aria-hidden="true"
            style={{ '--quantity': items.length } as React.CSSProperties}
          >
            {items.map((item, index) => (
              <div
                key={index}
                className="services-3d-card group"
                style={{
                  '--index': index,
                  '--border-hover-card': item.color
                } as React.CSSProperties}
              >
                {/* Icon wrapper - solid brand color background with white icon */}
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 shadow-sm"
                  style={{ 
                    backgroundColor: item.color, 
                    color: '#FFFFFF',
                    boxShadow: `0 4px 10px rgba(0, 0, 0, 0.1)`
                  }}
                >
                  {item.icon}
                </div>
                <h3 
                  className="font-sans font-bold text-xs md:text-sm leading-snug text-center text-[#1B4F8A]"
                >
                  {item.name}
                </h3>
              </div>
            ))}
          </div>

          {/* Controles manuais */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 sm:px-6 z-30 pointer-events-none">
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              className="w-11 h-11 rounded-full bg-primary/85 hover:bg-primary text-white flex items-center justify-center pointer-events-auto shadow-lg cursor-pointer transition-all hover:scale-105"
              aria-label="Ver cobertura anterior"
            >
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              className="w-11 h-11 rounded-full bg-primary/85 hover:bg-primary text-white flex items-center justify-center pointer-events-auto shadow-lg cursor-pointer transition-all hover:scale-105"
              aria-label="Ver próxima cobertura"
            >
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* O carrossel 3D é decorativo e ilegível para leitores de tela; a mesma
            lista aparece aqui em texto, visível para todos e indexável. */}
        <ul className="mt-10 flex flex-wrap justify-center gap-x-3 gap-y-2 max-w-4xl mx-auto">
          {items.map((item) => (
            <li
              key={item.name}
              className="px-4 py-2 rounded-full border border-white/15 bg-white/5 text-slate-200 text-xs sm:text-sm"
            >
              {item.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

/* ========== PERGUNTAS FREQUENTES ========== */

/* As mesmas perguntas existem como FAQPage (JSON-LD) no index.html, para que o
   buscador as leia sem depender do JavaScript. Ao editar um texto em src/faq.ts,
   atualize também aquele bloco. */
const FaqSection = () => {
  // A primeira pergunta já nasce aberta: mostra de cara que há resposta ali,
  // em vez de uma lista de títulos fechados que parece um índice vazio.
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-12 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,22rem)_1fr] gap-10 lg:gap-16 items-start">

          <FadeIn className="lg:sticky lg:top-32">
            <SectionLabel>Dúvidas Frequentes</SectionLabel>
            <SectionTitle>Perguntas que as famílias mais nos fazem</SectionTitle>
            <p className="text-text-soft leading-relaxed mb-8 text-pretty">
              Reunimos aqui, em linguagem direta, o que costuma pesar na decisão de contratar um plano funerário. Se a sua dúvida não estiver na lista, fale com a gente — atendemos a qualquer hora.
            </p>
            <a
              href={`tel:${PHONE_E164}`}
              className="inline-flex items-center gap-3 min-h-[44px] px-5 rounded-2xl bg-primary text-white font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-colors"
            >
              <Phone size={18} aria-hidden="true" />
              <span className="tabular">{PHONE}</span>
            </a>
          </FadeIn>

          <FadeIn delay={0.1}>
            <dl className="divide-y divide-gray-100 border-y border-gray-100">
              {FAQ.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.question}>
                    <dt>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-resposta-${i}`}
                        className="w-full flex items-start justify-between gap-6 text-left py-5 min-h-[44px] group"
                      >
                        <span className={`font-serif text-lg md:text-xl leading-snug transition-colors ${isOpen ? 'text-primary' : 'text-text-main group-hover:text-primary'}`}>
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`shrink-0 mt-1 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-primary border-primary text-white rotate-45' : 'border-gray-200 text-primary group-hover:border-primary'}`}
                        >
                          <Plus size={16} />
                        </span>
                      </button>
                    </dt>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.dd
                          id={`faq-resposta-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-12 text-text-soft leading-relaxed text-pretty">
                            {item.answer}
                          </p>
                        </motion.dd>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </dl>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};

/* ========== CONTACT ========== */

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    dependents: '',
    message: ''
  });
  const [isOpen, setIsOpen] = useState(false);
  const [formattedMsg, setFormattedMsg] = useState('');
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSend = () => {
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('Precisamos do seu nome e de um telefone para retornar o contato.');
      return;
    }
    setError('');

    const msg = `🦅 *FÊNIX - SOLICITAÇÃO DE PROPOSTA*
━━━━━━━━━━━━━━━━━━━━
👤 *Nome:* ${formData.name}
📞 *WhatsApp:* ${formData.phone}
📧 *E-mail:* ${formData.email || 'Não informado'}
📍 *Cidade:* ${formData.city || 'Não informada'}
👥 *Dependentes:* ${formData.dependents || '0'}
📝 *Mensagem:* ${formData.message || 'Sem observações'}
━━━━━━━━━━━━━━━━━━━━
🕒 _Gerado via site Fênix em ${new Date().toLocaleDateString('pt-BR')}_`;

    setFormattedMsg(msg);
    setIsOpen(true);
  };

  return (
    <section id="contact" className="py-12 md:py-20 bg-bg-light section-pattern">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <FadeIn>
            <SectionLabel>Fale Conosco</SectionLabel>
            <SectionTitle>Estamos aqui para ajudar</SectionTitle>
            <p className="text-text-soft mb-10 text-sm sm:text-base">Nossa equipe está disponível 24h por dia, 7 dias por semana. Entre em contato ou preencha o formulário para receber sua proposta.</p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><Phone size={22} /></div>
                <div>
                  <h3 className="font-bold text-text-main mb-1 text-base">Plantão 24h</h3>
                  {/* py-1 -my-1: sobe a altura tocável para 24px sem mexer no
                      espaçamento visual. Só o texto dava 19px — abaixo do mínimo
                      recomendado, e é o telefone do plantão. */}
                  <a href={`tel:${PHONE_E164}`} className="inline-block py-1 -my-1 text-text-soft hover:text-primary transition-colors tabular">{PHONE}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><MapPin size={22} /></div>
                <div>
                  <h3 className="font-bold text-text-main mb-1 text-base">Endereço</h3>
                  <p className="text-text-soft">Av. B, s/n - St. Araguaia<br />Aparecida de Goiânia - GO, 74981-150</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><Clock size={22} /></div>
                <div>
                  <h3 className="font-bold text-text-main mb-1 text-base">Horário</h3>
                  <p className="text-text-soft">Atendimento 24 horas<br />Todos os dias, inclusive feriados</p>
                </div>
              </div>
              
              <div className="pt-6 border-t border-gray-200/50">
                <p className="text-sm font-bold text-text-main mb-3">Conecte-se conosco:</p>
                <div className="flex gap-3">
                  <a href="https://www.instagram.com/fenixfunerariaoficial?igsh=NnBldWkxdDN4eGxo" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform" aria-label="Instagram">
                    <Instagram size={20} />
                  </a>
                  <a href="https://www.facebook.com/share/1DAGKTBw4a/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform" aria-label="Facebook">
                    <Facebook size={20} className="fill-current" />
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <form noValidate onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-2xl font-serif text-text-main mb-1">Solicite sua Proposta</h3>
              <p className="text-text-soft text-sm mb-6">Preencha o formulário e entraremos em contato.</p>

              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-text-main mb-1">Nome completo</label>
                  <input 
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                    aria-invalid={error && !formData.name.trim() ? 'true' : undefined}
                    aria-describedby={error ? 'form-erro' : undefined}
                    autoComplete="name"
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-200 form-input bg-white"
                    placeholder="Seu nome" 
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-text-main mb-1">Telefone / WhatsApp</label>
                    <input 
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      aria-required="true"
                      aria-invalid={error && !formData.phone.trim() ? 'true' : undefined}
                      aria-describedby={error ? 'form-erro' : undefined}
                      autoComplete="tel"
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-200 form-input bg-white"
                      placeholder="(00) 00000-0000" 
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-text-main mb-1">E-mail</label>
                    <input 
                      type="email" 
                      id="email"
                      autoComplete="email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-200 form-input bg-white" 
                      placeholder="seu@email.com" 
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="city" className="block text-sm font-bold text-text-main mb-1">Cidade</label>
                    <input 
                      type="text" 
                      id="city"
                      autoComplete="address-level2" 
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-200 form-input bg-white" 
                      placeholder="Sua cidade" 
                    />
                  </div>
                  <div>
                    <label htmlFor="dependents" className="block text-sm font-bold text-text-main mb-1">Nº de Dependentes</label>
                    <input 
                      type="number" 
                      id="dependents" 
                      value={formData.dependents}
                      onChange={handleInputChange}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-200 form-input bg-white" 
                      placeholder="0" 
                      min="0" 
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-text-main mb-1">Mensagem (opcional)</label>
                  <textarea 
                    id="message" 
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={3} 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 form-input bg-white resize-none" 
                    placeholder="Como podemos ajudar?" 
                  />
                </div>
                {error && (
                  <p id="form-erro" role="alert" className="text-red-600 text-sm font-semibold mt-1">{error}</p>
                )}
                <button
                  type="submit"
                  className="w-full min-h-[52px] py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary-dark transition-colors btn-shimmer flex items-center justify-center gap-2 mt-1 cursor-pointer"
                >
                  <Send size={18} /> Quero Receber Minha Proposta
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
      <WhatsAppModal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
        baseMessage={formattedMsg} 
        type="proposal"
      />
    </section>
  );
};

/* ========== FOOTER ========== */

const Footer = ({ navigateTo }: { navigateTo: (path: string, view: ViewKey) => void }) => {
  const links = [{ name: 'Início', href: '#home' }, ...NAV_LINKS, { name: 'Depoimentos', href: '#testimonials' }];

  const goToInscricao = (e: React.MouseEvent) => {
    e.preventDefault();
    navigateTo('/inscricao', 'registration');
  };

  return (
    <footer className="bg-footer text-footer-body pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-5">
              <span className="font-serif font-bold text-3xl text-white">Fênix</span>
              <span className="block text-[0.6rem] font-bold tracking-[0.2em] uppercase text-footer-muted mt-1">Funerária</span>
            </div>
            <p className="font-serif italic text-gold-light mb-5">“Sua amiga certa nas horas incertas”</p>
            <p className="text-footer-body leading-relaxed mb-6 pr-4">
              Oferecendo dignidade, respeito e serenidade nos momentos mais delicados da vida por mais de 20 anos. Nossa missão é cuidar com humanidade.
            </p>
            <div className="flex gap-4 mb-6">
              <a href="https://www.instagram.com/fenixfunerariaoficial?igsh=NnBldWkxdDN4eGxo" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] text-white flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-transparent hover:scale-110 shadow-md" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://www.facebook.com/share/1DAGKTBw4a/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#1877F2] text-white flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-transparent hover:scale-110 shadow-md" aria-label="Facebook">
                <Facebook size={20} className="fill-current" />
              </a>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 inline-block">
              <p className="text-[11px] text-footer-muted uppercase tracking-[0.2em] font-bold mb-1">Autorização Ministério da Justiça</p>
              <p className="text-sm font-serif text-gold-light">Certificado N° 07/001/98</p>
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
                <a href="/inscricao" onClick={goToInscricao} className="hover:text-gold-light transition-colors flex items-center gap-2 group py-1.5">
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

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} Fênix Funerária LTDA. Todos os direitos reservados.</p>
          <div className="flex gap-6 flex-wrap justify-center md:justify-end">
            <a href="/privacidad" onClick={(e) => { e.preventDefault(); navigateTo('/privacidad', 'privacy'); }} className="hover:text-white transition-colors py-2">Privacidade</a>
            <a href="/terms" onClick={(e) => { e.preventDefault(); navigateTo('/terms', 'terms'); }} className="hover:text-white transition-colors py-2">Termos</a>
            <a href="/exclusao" onClick={(e) => { e.preventDefault(); navigateTo('/exclusao', 'deletion'); }} className="hover:text-white transition-colors py-2">Exclusão de Dados</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

/* ========== INTRO CLOUD OVERLAY ========== */

const IntroOverlay = ({ onFinish }: { onFinish: () => void }) => {
  const [phase, setPhase] = useState<'logo' | 'open' | 'done'>('logo');
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // Acessibilidade: pula a abertura para quem prefere menos movimento
    if (reduceMotion) {
      setPhase('done');
      onFinish();
      return;
    }
    // Fase 1: logo em cena
    const t1 = setTimeout(() => setPhase('open'), 800);
    // Fase 2: as nuvens abrem e o overlay sai de cena
    const t2 = setTimeout(() => {
      setPhase('done');
      onFinish();
    }, 1600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onFinish, reduceMotion]);

  // Generate particles once (memoized — sem useMemo elas mudariam de posição a cada render)
  const particles = useMemo(() => Array.from({ length: 15 }, () => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${Math.random() * 2}s`,
    size: `${3 + Math.random() * 4}px`,
  })), []);

  if (phase === 'done') return null;

  return (
    <div className="intro-overlay">
      {/* Top cloud */}
      <motion.div
        className="intro-cloud intro-cloud--top"
        animate={phase === 'open' ? { y: '-100%' } : { y: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="intro-particles">
          {particles.slice(0, 7).map((p, i) => (
            <span key={i} className="intro-particle" style={{ left: p.left, top: p.top, animationDelay: p.delay, width: p.size, height: p.size }} />
          ))}
        </div>
      </motion.div>

      {/* Bottom cloud */}
      <motion.div
        className="intro-cloud intro-cloud--bottom"
        animate={phase === 'open' ? { y: '100%' } : { y: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="intro-particles">
          {particles.slice(7).map((p, i) => (
            <span key={i} className="intro-particle" style={{ left: p.left, top: p.top, animationDelay: p.delay, width: p.size, height: p.size }} />
          ))}
        </div>
      </motion.div>

      {/* Centered Logo */}
      <motion.div
        className="intro-logo"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={
          phase === 'logo'
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 1.15 }
        }
        transition={
          phase === 'logo'
            ? { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }
            : { duration: 0.6, ease: 'easeIn' }
        }
      >
        <img
          src={LOGO_SRC}
          srcSet={LOGO_SRCSET_PNG}
          sizes="144px"
          width={560}
          height={560}
          alt=""
          className="w-28 md:w-32 h-auto mx-auto mb-5 object-contain drop-shadow-[0_0_24px_rgba(255,255,255,0.35)]"
        />
        <div className="intro-logo__name">Fênix</div>
        <div className="intro-logo__sub">Funerária</div>
        <span className="intro-logo__line" />
      </motion.div>
    </div>
  );
};

/* ========== APP ========== */

/* A abertura com as nuvens é uma assinatura da marca, mas quem já a viu nesta
   sessão está voltando para resolver algo — e aí ela só atrasa. Roda uma vez
   por sessão do navegador. */
const INTRO_KEY = 'fenix:intro-visto';

function introJaExibida() {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1';
  } catch {
    // Navegação anônima com storage bloqueado: exibe a abertura normalmente.
    return false;
  }
}

/* Enquanto o pedaço da rota secundária chega, mantemos a marca em cena em vez
   de um flash branco. */
const RouteFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-bg-light">
    <div className="flex flex-col items-center gap-4" role="status" aria-live="polite">
      <span className="w-10 h-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
      <span className="text-text-soft text-sm">Carregando…</span>
    </div>
  </div>
);

export default function App() {
  const [introFinished, setIntroFinished] = useState(introJaExibida);
  const [view, setView] = useState<ViewKey>('home');

  const handleIntroFinish = useCallback(() => {
    setIntroFinished(true);
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      /* storage indisponível: sem persistência, a abertura roda de novo */
    }
  }, []);

  // Roteador próprio para URLs limpas (ex.: /privacidad)
  useEffect(() => {
    const handleLocation = () => {
      const path = window.location.pathname;
      if (path === '/privacy' || path === '/privacidad') setView('privacy');
      else if (path === '/terms') setView('terms');
      else if (path === '/deletion' || path === '/exclusao' || path === '/eliminacao' || path === '/exclusao-conta' || path === '/eliminacao-conta') setView('deletion');
      else if (path === '/inscricao') setView('registration');
      else setView('home');

      // Só sobe ao topo quando não há âncora. Sem esta checagem, um link direto
      // para /#plans (ou os atalhos /planos, /contato, /duvidas) abriria a
      // página e imediatamente rolaria de volta ao início.
      if (!window.location.hash) window.scrollTo(0, 0);
    };

    handleLocation();

    // No primeiro carregamento o navegador tenta pular para a âncora antes de o
    // React montar as seções — o alvo ainda não existe e o salto não acontece.
    // Repetimos a rolagem depois da montagem.
    const hash = window.location.hash;
    if (hash) {
      requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
    }

    window.addEventListener('popstate', handleLocation);
    return () => window.removeEventListener('popstate', handleLocation);
  }, []);

  // Título, descrição e canonical seguem a rota: sem isso o Google veria a
  // mesma meta da home em /inscricao, /terms e /privacidad.
  useSeo(view);

  const navigateTo = (path: string, newView: ViewKey) => {
    window.history.pushState({}, '', path);
    setView(newView);
    window.scrollTo(0, 0);
  };

  const goToHome = () => navigateTo('/', 'home');

  if (view !== 'home') {
    return (
      <Suspense fallback={<RouteFallback />}>
        {view === 'privacy' && <PrivacyPolicy onBack={goToHome} />}
        {view === 'terms' && <TermsOfService onBack={goToHome} />}
        {view === 'registration' && <InscricaoDigital onBack={goToHome} />}
        {view === 'deletion' && <DataDeletion onBack={goToHome} />}
      </Suspense>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="font-sans text-text-main bg-bg-light">
        <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>

        <AnimatePresence>
          {!introFinished && <IntroOverlay onFinish={handleIntroFinish} />}
        </AnimatePresence>

        <Navbar navigateTo={navigateTo} />

        <main id="conteudo">
          <Hero />
          <Differentials />
          <Plans />
          <HowItWorks />
          <About />
          <Units />
          <Testimonials />
          <Coverage />
          <FaqSection />
          <Contact />
        </main>

        <Footer navigateTo={navigateTo} />
        <FloatingContact />
      </div>
    </MotionConfig>
  );
}
