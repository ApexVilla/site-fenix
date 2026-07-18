import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import {
  Phone, MapPin, Clock, Heart, ShieldCheck, Globe, FileText, Users,
  CheckCircle2, Star, Menu, X, ArrowRight, Send, ChevronLeft, ChevronRight,
  Flower2, Truck, Home, BookOpen, Award, HandHeart, Crown, Sparkles,
  ClipboardCheck, Coffee, ExternalLink, Instagram, Facebook
} from 'lucide-react';
import InscricaoDigital from './InscricaoDigital.tsx';
import FloatingContact from './FloatingContact.tsx';
import PrivacyPolicy from './PrivacyPolicy.tsx';
import TermsOfService from './TermsOfService.tsx';
import DataDeletion from './DataDeletion.tsx';
import WhatsAppModal from './WhatsAppModal.tsx';

/* ========== UTILITY COMPONENTS ========== */

const FadeIn: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = '' }) => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 30, filter: 'blur(6px)' }}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">{children}</span>
);

const SectionTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <h2 className={`text-3xl md:text-4xl lg:text-[2.75rem] font-serif text-text-main mb-5 leading-tight ${className}`}>{children}</h2>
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

const Navbar = ({ navigateTo }: { navigateTo: (path: string, view: any) => void }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { name: 'Início', href: '#home' },
    { name: 'Planos', href: '#plans' },
    { name: 'Sobre Nós', href: '#about' },
    { name: 'Coberturas', href: '#coverage' },
    { name: 'Depoimentos', href: '#testimonials' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${(scrolled || mobileOpen) ? 'navbar-scrolled bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <div className="max-w-7xl mx-auto px-5 lg:px-8 flex justify-between items-center">
        <a href="#home" className="flex flex-col items-center justify-center group transition-transform active:scale-95">
          <img 
            src="/logo.png" 
            alt="Fênix Funerária Logo" 
            className="h-16 md:h-20 lg:h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)] -my-3 md:-my-4 lg:-my-5" 
          />
          <span className={`text-[0.65rem] md:text-[0.75rem] font-black tracking-[0.4em] transition-colors uppercase pl-[0.4em] mt-1 ${(scrolled || mobileOpen) ? 'text-text-soft' : 'text-white/90'}`}>
            Funerária
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map(l => (
            <a key={l.name} href={l.href} className={`text-sm font-medium transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-current after:transition-all hover:after:w-full ${scrolled ? 'text-text-soft hover:text-primary' : 'text-white/80 hover:text-white'}`}>
              {l.name}
            </a>
          ))}
          
          <div className="flex items-center gap-3 border-l border-white/20 pl-3">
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
      {/* Parallax Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 will-change-transform">
        <img src="/assets/hero-bg.png" alt="Céu Sereno" className="w-full h-[130%] object-cover object-center" />
      </motion.div>

      <div className="absolute inset-0 bg-primary/15 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/5 to-transparent z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent z-[1]" />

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
        <span className="inline-block py-1.5 px-3 sm:py-2 sm:px-5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-[10px] sm:text-xs font-bold tracking-wider sm:tracking-[0.25em] uppercase mb-8 shadow-xl">
          ✓ Atendimento Humanizado 24h · Todas as Religiões
        </span>
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif text-white leading-[1.05] mb-8">
          Apoio completo nos momentos mais <strong className="text-gold font-normal italic">difíceis</strong>.
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="text-sm sm:text-base md:text-xl text-white font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] max-w-3xl mx-auto mb-12 leading-relaxed">
          Assistência funerária com dignidade e respeito a <strong className="text-gold-light font-semibold">todas as religiões e crenças</strong>. Sua família protegida com quem realmente entende de cuidado.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }} className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-10">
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
                delayChildren: 1.2,
                staggerChildren: 0.2
              }
            }
          }}
          initial="hidden"
          animate="visible"
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mt-10"
        >
          {[
            { icon: <Users size={16} className="text-gold-light" />, label: "+10.000 famílias atendidas" },
            { icon: <MapPin size={16} className="text-gold-light" />, label: "3 unidades em Goiás" },
            { icon: <Globe size={16} className="text-gold-light" />, label: "Todas as religiões" }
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
  const images = ['/aparecida.png', '/aparecida 2.png', '/assets/catalao.jpeg', '/ipameri.png'];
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
        <motion.img
          key={current}
          src={images[current]}
          alt="Unidades Fênix"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full h-full object-cover absolute inset-0"
        />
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
    { icon: <Clock size={24} />, title: 'Atendimento 24h', desc: 'Estamos sempre aqui. Dia, noite, feriados — você nunca estará sozinho.', image: '/assets/diff_24h.png', accent: 'from-primary to-secondary' },
    { icon: <Heart size={24} />, title: 'Planos Acessíveis', desc: 'Proteção que cabe no bolso, com planos a partir de R$ 53/mês para toda a família.', image: '/assets/diff_plans.png', accent: 'from-gold to-gold-light' },
    { icon: <Globe size={24} />, title: 'Todas as Religiões', desc: 'Respeitamos cada crença e tradição. Católicos, evangélicos, espíritas e todas as fés.', image: '/assets/diff_religions.png', accent: 'from-secondary to-accent' },
    { icon: <ShieldCheck size={24} />, title: 'Suporte Completo', desc: 'Cuidamos de tudo com carinho — da documentação ao acolhimento da sua família.', image: '/assets/diff_support.png', accent: 'from-primary to-secondary' },
    { icon: <Truck size={24} />, title: 'Cobertura Ampla', desc: 'Translado conforme o plano: Fênix até 280 km, Ônix todo Goiás e Brasília.', image: '/assets/diff_coverage.png', accent: 'from-gold to-gold-light' },
    { icon: <HandHeart size={24} />, title: 'Respeito e Dignidade', desc: 'Cada família é única. Tratamos cada despedida com o amor que ela merece.', image: '/assets/diff_dignity.png', accent: 'from-secondary to-accent' },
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
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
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
                  <motion.div 
                    animate={{ scale: [1, 1.05, 1] }} 
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 badge-popular z-10"
                  >
                    ★ Mais Popular
                  </motion.div>
                )}
                <h3 className={`text-3xl font-serif mb-3 ${plan.highlight ? 'text-white' : 'text-text-main'}`}>{plan.name}</h3>
                <p className={`text-base mb-8 ${plan.highlight ? 'text-white/80' : 'text-text-soft'}`}>{plan.desc}</p>
                <div className="mb-8 p-6 bg-white/5 rounded-2xl border border-white/10">
                  <span className="text-5xl font-bold tracking-tight">{plan.price}</span>
                  <span className={`text-base ml-1 ${plan.highlight ? 'text-white/60' : 'text-text-soft'}`}>{plan.period}</span>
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
  const c2 = useCounter(10000, 2000);
  const c3 = useCounter(3, 2000);

  return (
    <section id="about" className="py-12 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <FadeIn>
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-[3rem] transform -rotate-1 z-0 transition-transform group-hover:rotate-1 duration-700" />
              <img 
                src="/assets/family.png" 
                alt="Família reunida com amor e carinho" 
                className="relative z-10 w-full h-[500px] object-cover rounded-[3rem] shadow-volumetric" 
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
                <p className="text-xs text-text-soft font-bold mt-2 uppercase tracking-tighter">Famílias</p>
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

const UnitCard = ({ unit, delay }: { unit: any; delay: number; key?: React.Key }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const images = unit.images || [unit.image];

  // Auto-scroll images if multiple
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
            <motion.img 
              key={currentIdx}
              src={images[currentIdx]} 
              alt={`Unidade ${unit.city} - Foto ${currentIdx + 1}`} 
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 absolute inset-0" 
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/75 to-transparent pointer-events-none" />
          
          <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold rounded-full pointer-events-none shadow-sm">{unit.label}</span>
          <h3 className="absolute bottom-4 left-5 text-white font-serif text-2xl drop-shadow-lg pointer-events-none">{unit.city}</h3>

          {images.length > 1 && (
            <>
              {/* Chevron Buttons */}
              <button 
                onClick={handlePrev} 
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-md backdrop-blur-sm"
                aria-label="Foto anterior"
              >
                <ChevronLeft size={18} />
              </button>
              <button 
                onClick={handleNext} 
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-md backdrop-blur-sm"
                aria-label="Próxima foto"
              >
                <ChevronRight size={18} />
              </button>

              {/* Slider dots indicators */}
              <div className="absolute bottom-4 right-5 flex gap-1.5 pointer-events-none">
                {images.map((_: any, idx: number) => (
                  <div 
                    key={idx} 
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${currentIdx === idx ? 'bg-gold-light w-3' : 'bg-white/50'}`} 
                  />
                ))}
              </div>
            </>
          )}
        </div>
        <div className="p-6 flex flex-col gap-3 flex-grow justify-between">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
              <p className="text-text-soft text-sm leading-relaxed">{unit.address}<br/>CEP: {unit.cep}</p>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-primary shrink-0" />
              <p className="text-text-soft text-sm">{unit.phone}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </FadeIn>
  );
};

const Units = () => {
  const units = [
    {
      city: 'Aparecida de Goiânia',
      label: 'Matriz',
      address: 'Av. B, s/n - St. Araguaia',
      cep: '74981-150',
      phone: '(62) 3283-0202',
      images: ['/aparecida.png', '/aparecida 2.png'],
    },
    {
      city: 'Catalão',
      label: 'Filial',
      address: 'R. Margarida Silva, 48 - Elias Safatle',
      cep: '75701-000',
      phone: '(62) 3283-0202',
      image: '/assets/catalao.jpeg',
    },
    {
      city: 'Ipameri',
      label: 'Filial',
      address: 'R. Vitorino Benvinhati, 30 - Dom Vital',
      cep: '75780-000',
      phone: '(62) 3283-0202',
      image: '/ipameri.png',
    },
  ];

  return (
    <section className="py-12 md:py-24 bg-bg-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <SectionLabel>Presença Regional</SectionLabel>
            <SectionTitle>Nossas <span className="italic text-primary">Unidades</span></SectionTitle>
            <p className="text-text-soft text-lg">Estamos perto de você, com 3 unidades no interior de Goiás para atender sua família com todo cuidado.</p>
          </FadeIn>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {units.map((u, i) => (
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
                <p className="text-text-main text-lg md:text-xl italic leading-relaxed mb-8 font-light">"{testimonials[current].text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                    {testimonials[current].author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-bold text-text-main text-sm">{testimonials[current].author}</h4>
                    <span className="text-text-soft text-xs">{testimonials[current].city}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-3 mt-6">
            <button onClick={() => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)} className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-text-soft hover:text-primary hover:border-primary transition-colors" aria-label="Anterior">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? 'bg-primary w-7' : 'bg-gray-300 hover:bg-gray-400'}`} aria-label={`Depoimento ${i + 1}`} />
              ))}
            </div>
            <button onClick={() => setCurrent(c => (c + 1) % testimonials.length)} className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-text-soft hover:text-primary hover:border-primary transition-colors" aria-label="Próximo">
              <ChevronRight size={18} />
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
  const rotationY = React.useRef(0);
  const isDragging = React.useRef(false);
  const dragStartX = React.useRef(0);
  const baseRotation = React.useRef(0);

  React.useEffect(() => {
    // Sem rotação automática para quem prefere menos movimento (arraste/botões continuam funcionando)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let animationFrameId: number;

    const animate = () => {
      if (!isDragging.current) {
        rotationY.current = (rotationY.current + 0.15) % 360;
        if (innerRef.current) {
          innerRef.current.style.transform = `perspective(1000px) rotateX(-4deg) rotateY(${rotationY.current}deg)`;
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    dragStartX.current = e.clientX;
    baseRotation.current = rotationY.current;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - dragStartX.current;
    rotationY.current = baseRotation.current + deltaX * 0.45;
    if (innerRef.current) {
      innerRef.current.style.transform = `perspective(1000px) rotateX(-4deg) rotateY(${rotationY.current}deg)`;
    }
  };

  const handleMouseUpOrLeave = () => {
    isDragging.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    dragStartX.current = e.touches[0].clientX;
    baseRotation.current = rotationY.current;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.touches[0].clientX - dragStartX.current;
    rotationY.current = baseRotation.current + deltaX * 0.45;
    if (innerRef.current) {
      innerRef.current.style.transform = `perspective(1000px) rotateX(-4deg) rotateY(${rotationY.current}deg)`;
    }
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  return (
    <section id="coverage" className="py-12 md:py-24 services-3d-section overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <FadeIn>
            <SectionLabel>Coberturas</SectionLabel>
            <SectionTitle className="text-white">Serviços Inclusos nos Planos</SectionTitle>
            <p className="text-slate-300">Todos os nossos planos incluem uma gama completa de serviços para que você não precise se preocupar com nada.</p>
          </FadeIn>
        </div>
        
        <div 
          className="services-3d-wrapper cursor-grab active:cursor-grabbing relative"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div 
            ref={innerRef}
            className="services-3d-inner" 
            style={{ 
              '--quantity': 10,
              transform: `perspective(1000px) rotateX(-4deg) rotateY(0deg)`
            } as React.CSSProperties}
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

          {/* Manual navigation controls */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 sm:px-6 z-30 pointer-events-none">
            <button 
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                rotationY.current = rotationY.current - (360 / 10);
                if (innerRef.current) {
                  innerRef.current.style.transform = `perspective(1000px) rotateX(-4deg) rotateY(${rotationY.current}deg)`;
                }
              }} 
              className="w-11 h-11 rounded-full bg-[#1B4F8A]/80 hover:bg-[#1B4F8A] text-white flex items-center justify-center pointer-events-auto shadow-lg cursor-pointer transition-all hover:scale-105"
              aria-label="Anterior"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                rotationY.current = rotationY.current + (360 / 10);
                if (innerRef.current) {
                  innerRef.current.style.transform = `perspective(1000px) rotateX(-4deg) rotateY(${rotationY.current}deg)`;
                }
              }} 
              className="w-11 h-11 rounded-full bg-[#1B4F8A]/80 hover:bg-[#1B4F8A] text-white flex items-center justify-center pointer-events-auto shadow-lg cursor-pointer transition-all hover:scale-105"
              aria-label="Próximo"
            >
              <ChevronRight size={24} />
            </button>
          </div>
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
      setError('Por favor, preencha o Nome e o WhatsApp/Telefone.');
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
                  <h4 className="font-bold text-text-main mb-1">Plantão 24h</h4>
                  <p className="text-text-soft">(62) 3283-0202</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><MapPin size={22} /></div>
                <div>
                  <h4 className="font-bold text-text-main mb-1">Endereço</h4>
                  <p className="text-text-soft">Av. B, s/n - St. Araguaia<br />Aparecida de Goiânia - GO, 74981-150</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><Clock size={22} /></div>
                <div>
                  <h4 className="font-bold text-text-main mb-1">Horário</h4>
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
            <form className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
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
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 form-input bg-white" 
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
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 form-input bg-white" 
                      placeholder="(00) 00000-0000" 
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-text-main mb-1">E-mail</label>
                    <input 
                      type="email" 
                      id="email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 form-input bg-white" 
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
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 form-input bg-white" 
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
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 form-input bg-white" 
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
                  <p className="text-red-500 text-xs font-semibold mt-1">{error}</p>
                )}
                <button 
                  type="button" 
                  onClick={handleSend}
                  className="w-full py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary-dark transition-colors btn-shimmer flex items-center justify-center gap-2 mt-1 cursor-pointer animate-pulse-subtle"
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

const Footer = ({ navigateTo }: { navigateTo: (path: string, view: any) => void }) => {
  const links = [
    { name: 'Início', href: '#home' },
    { name: 'Planos', href: '#plans' },
    { name: 'Sobre Nós', href: '#about' },
    { name: 'Coberturas', href: '#coverage' },
    { name: 'Depoimentos', href: '#testimonials' },
    { name: 'Contato', href: '#contact' },
  ];

  const goToInscricao = (e: React.MouseEvent) => {
    e.preventDefault();
    navigateTo('/inscricao', 'registration');
  };

  return (
    <footer className="bg-footer text-white/70 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-6">
              <span className="font-serif font-bold text-3xl text-white">Fênix</span>
              <span className="block text-[0.6rem] font-bold tracking-[0.2em] uppercase text-white/60 mt-1">Funerária</span>
            </div>
            <p className="text-white/50 leading-relaxed mb-6 pr-4">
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
              <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold mb-1">Autorização Ministério da Justiça</p>
              <p className="text-sm font-serif text-gold-light">Certificado N° 07/001/98</p>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Links Rápidos</h4>
            <ul className="space-y-3 text-sm">
              {links.map(l => (
                <li key={l.name}>
                  <a href={l.href} className="hover:text-gold-light transition-colors flex items-center gap-2 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-gold-light transition-colors" />
                    {l.name}
                  </a>
                </li>
              ))}
              <li>
                <a href="/inscricao" onClick={goToInscricao} className="hover:text-gold-light transition-colors flex items-center gap-2 group">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary group-hover:bg-gold-light transition-colors" />
                  Inscrição Digital
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Nossos Serviços</h4>
            <ul className="space-y-3 text-sm">
              {['Assistência 24h', 'Planos Familiares', 'Translado por cobertura', 'Tanatopraxia (Ônix)', 'Ornamentação', 'Clínicas e Dentistas Conveniados'].map(s => (
                <li key={s} className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-white/20" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Nossas Unidades</h4>
            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-gold-light shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold text-xs mb-0.5">Aparecida de Goiânia (Matriz)</p>
                  <p>Av. B, s/n - St. Araguaia</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-gold-light shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold text-xs mb-0.5">Catalão</p>
                  <p>R. Margarida Silva, 48</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-gold-light shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold text-xs mb-0.5">Ipameri</p>
                  <p>R. Vitorino Benvinhati, 30</p>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                <Phone size={16} className="text-gold-light shrink-0" />
                <p>(62) 3283-0202</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} Fênix Funerária LTDA. Todos os direitos reservados.</p>
          <div className="flex gap-6 flex-wrap justify-center md:justify-end">
            <a href="/privacidad" onClick={(e) => { e.preventDefault(); navigateTo('/privacidad', 'privacy'); }} className="hover:text-white transition-colors">Privacidade</a>
            <a href="/terms" onClick={(e) => { e.preventDefault(); navigateTo('/terms', 'terms'); }} className="hover:text-white transition-colors">Termos</a>
            <a href="/exclusao" onClick={(e) => { e.preventDefault(); navigateTo('/exclusao', 'deletion'); }} className="hover:text-white transition-colors">Exclusão de Dados</a>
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
    // Phase 1: Show logo for 1.5s
    const t1 = setTimeout(() => setPhase('open'), 1500);
    // Phase 2: Clouds open animation runs for 1.2s, then remove
    const t2 = setTimeout(() => {
      setPhase('done');
      onFinish();
    }, 2800);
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
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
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
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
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
        <img src="/logo.png" alt="Fênix Logo" className="w-32 h-32 md:w-36 md:h-36 mx-auto mb-4 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] animate-pulse" />
        <div className="intro-logo__name">Fênix</div>
        <div className="intro-logo__sub">Funerária</div>
        <span className="intro-logo__line" />
      </motion.div>
    </div>
  );
};

/* ========== APP ========== */

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);
  const [view, setView] = useState<'home' | 'privacy' | 'terms' | 'deletion' | 'registration'>('home');

  const handleIntroFinish = useCallback(() => setIntroFinished(true), []);

  // Custom Router logic for clean URLs (e.g. /privacidad)
  useEffect(() => {
    const handleLocation = () => {
      const path = window.location.pathname;
      if (path === '/privacy' || path === '/privacidad') setView('privacy');
      else if (path === '/terms') setView('terms');
      else if (path === '/deletion' || path === '/exclusao' || path === '/eliminacao' || path === '/exclusao-conta' || path === '/eliminacao-conta') setView('deletion');
      else if (path === '/inscricao') setView('registration');
      else setView('home');
      window.scrollTo(0, 0);
    };

    handleLocation();
    window.addEventListener('popstate', handleLocation);
    return () => window.removeEventListener('popstate', handleLocation);
  }, []);

  const navigateTo = (path: string, newView: 'home' | 'privacy' | 'terms' | 'deletion' | 'registration') => {
    window.history.pushState({}, '', path);
    setView(newView);
    window.scrollTo(0, 0);
  };

  const goToHome = () => navigateTo('/', 'home');

  const goToPrivacy = (e: React.MouseEvent) => {
    e.preventDefault();
    navigateTo('/privacidad', 'privacy');
  };

  const goToTerms = (e: React.MouseEvent) => {
    e.preventDefault();
    navigateTo('/terms', 'terms');
  };

  const goToDeletion = (e: React.MouseEvent) => {
    e.preventDefault();
    navigateTo('/exclusao', 'deletion');
  };

  if (view === 'privacy') {
    return <PrivacyPolicy onBack={goToHome} />;
  }

  if (view === 'terms') {
    return <TermsOfService onBack={goToHome} />;
  }

  if (view === 'registration') {
    return <InscricaoDigital onBack={goToHome} />;
  }

  if (view === 'deletion') {
    return <DataDeletion onBack={goToHome} />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="font-sans text-text-main bg-bg-light">
        <AnimatePresence>
          {!introFinished && <IntroOverlay onFinish={handleIntroFinish} />}
        </AnimatePresence>

        <Navbar navigateTo={navigateTo} />

        <main>
          <Hero />
          <Differentials />
          <Plans />
          <HowItWorks />
          <About />
          <Units />
          <Testimonials />
          <Coverage />
          <Contact />
        </main>

        <Footer navigateTo={navigateTo} />
        <FloatingContact />
      </div>
    </MotionConfig>
  );
}
