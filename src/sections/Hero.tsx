import { useEffect, useRef, type RefObject } from 'react';
import { ArrowRight, BadgeCheck, Users, MapPin, Landmark } from 'lucide-react';
import SmartImage from '../SmartImage';
import { SLOGAN, formatPrice, PLANS } from '../data/site';

/* Todo o movimento do hero é CSS (ver "HERO" em index.css):
   - o parallax do fundo e do texto usa animação ligada à rolagem
     (animation-timeline), sem JavaScript no caminho; navegadores sem suporte
     mostram o hero parado;
   - título, slogan e parágrafo NÃO entram com fade. Eles são o elemento de LCP
     e já estão no HTML do build: qualquer `opacity: 0` inicial adiaria a
     pintura que o Google mede. Só o que é pequeno (selos) aparece em cascata;
   - a sombra do texto é `text-shadow`, não `filter: drop-shadow` — mesmo
     desenho, sem o custo de um filtro sobre o elemento de LCP. */
/* Faíscas douradas que sobem devagar — a fênix da marca, em tom de vela.
   Posições fixas (nada de Math.random): o HTML do build e o do navegador
   precisam ser idênticos. [esquerda %, atraso s, duração s, tamanho px] */
const EMBERS: readonly [number, number, number, number][] = [
  [8, 0, 17, 3], [17, 6, 21, 2], [26, 11, 19, 4], [34, 3, 23, 2],
  [43, 14, 18, 3], [52, 8, 22, 2], [61, 1, 20, 3], [69, 12, 24, 2],
  [77, 5, 18, 4], [85, 9, 21, 2], [92, 2, 19, 3], [48, 16, 25, 2],
];

/* Luz que acompanha o ponteiro (só desktop, só com movimento liberado).
   Escreve duas variáveis CSS por quadro; não lê layout, então não força
   recálculo. Antes do JavaScript chegar o hero já está completo sem ela. */
function usePointerLight(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let frame = 0;
    let x = 50;
    let y = 40;
    const onMove = (e: PointerEvent) => {
      x = (e.clientX / innerWidth) * 100;
      y = (e.clientY / innerHeight) * 100;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        el.style.setProperty('--hero-mx', `${x}%`);
        el.style.setProperty('--hero-my', `${y}%`);
        el.classList.add('hero--lit');
      });
    };
    const onLeave = () => el.classList.remove('hero--lit');
    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [ref]);
}

const Hero = () => {
  const menorPreco = Math.min(...PLANS.map((p) => p.price));
  const sectionRef = useRef<HTMLElement>(null);
  usePointerLight(sectionRef);

  return (
    <section ref={sectionRef} id="home" className="hero relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax Background — é a imagem de LCP, por isso carrega com prioridade */}
      <div className="hero-parallax-bg absolute inset-0 z-0 will-change-transform">
        {/* Zoom lento e contínuo no céu: só transform, roda no compositor. */}
        <div className="hero-kenburns w-full h-[130%]">
          <SmartImage
            name="assets/hero-bg"
            alt=""
            priority
            sizes="100vw"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover object-center"
          />
        </div>
      </div>

      {/* Véu de leitura. A foto de céu é clara justamente no centro, onde fica
          o texto — sem escurecer essa faixa, o branco e o dourado perdem
          contraste e o título some no fundo. Escurecer também assenta o tom:
          um azul mais profundo lê como sóbrio, não como banco de imagens. */}
      <div className="absolute inset-0 bg-primary/25 z-[1]" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-primary/25 to-primary/75 z-[1]" />
      {/* Reforço só na faixa do texto (contraste AA do título e do slogan). */}
      <div className="hero-veil absolute inset-0 z-[1]" aria-hidden="true" />

      {/* Camadas de atmosfera (todas decorativas, só gradientes e transform):
          raios de luz girando devagar, névoa em duas alturas, luz do ponteiro
          e faíscas douradas. Cada camada anda num ritmo ao rolar — é isso que
          dá profundidade. Nada aqui tem filtro nem blend: pintura barata. */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="hero-rays" />
        <div className="hero-mist hero-mist--far" />
        <div className="hero-mist hero-mist--near" />
        <div className="hero-pointer-light" />
        <div className="hero-embers">
          {EMBERS.map(([left, delay, dur, size], i) => (
            <span
              key={i}
              style={{ left: `${left}%`, width: size, height: size, animationDelay: `${delay}s`, animationDuration: `${dur}s` }}
            />
          ))}
        </div>
      </div>

      <div className="hero-depth absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        {/* Brilhos difusos em gradiente radial. Antes eram círculos com
            `filter: blur(64px)`: sozinhos, atrasavam a primeira pintura em
            cerca de 1 s nos aparelhos sem aceleração gráfica. */}
        <div className="hero-glow hero-glow--white absolute -top-36 right-[calc(10%-4rem)] w-[528px] h-[528px]" />
        <div className="hero-glow hero-glow--gold absolute bottom-[calc(20%-4rem)] left-[calc(5%-4rem)] w-[378px] h-[378px]" />
      </div>

      <div className="absolute bottom-0 left-0 w-full z-[2]">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-[60px] md:h-[100px]" aria-hidden="true">
          <path d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,80 1440,60 L1440,120 L0,120 Z" fill="#F4F8FD" />
        </svg>
      </div>

      <div className="hero-parallax-text relative z-10 max-w-5xl mx-auto px-5 lg:px-8 text-center pt-28 pb-16 md:pt-40 md:pb-24 mt-0">
        <span className="inline-flex items-center gap-2 py-1.5 px-3 sm:py-2 sm:px-5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-bold tracking-wider sm:tracking-[0.22em] uppercase mb-8 shadow-xl">
          <BadgeCheck size={14} className="text-gold-light shrink-0" aria-hidden="true" />
          Atendimento humanizado 24h · Todas as religiões
        </span>
        <h1 className="text-[1.9rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.25rem] font-serif text-white leading-[1.06] tracking-[-0.02em] text-balance mb-6">
          Apoio completo nos momentos mais <strong className="hero-gold-word text-gold font-normal italic">difíceis</strong>.
        </h1>

        {/* Slogan da casa — vem do selo oficial da Fênix, não é texto de marketing. */}
        <p className="font-serif italic text-gold-light text-lg sm:text-2xl md:text-[1.75rem] tracking-wide mb-8 [text-shadow:0_2px_14px_rgba(0,0,0,0.75)]">
          “{SLOGAN}”
        </p>

        <p className="text-sm sm:text-base md:text-xl text-white font-normal [text-shadow:0_2px_12px_rgba(0,0,0,0.55)] max-w-3xl mx-auto mb-12 leading-relaxed text-pretty">
          Planos funerários a partir de <strong className="text-gold-light font-semibold">{formatPrice(menorPreco)} por mês</strong>, com até 7 dependentes e assistência 24 horas em Goiás. Sua família protegida por quem cuida de famílias goianas há mais de 20 anos.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-10">
          <a
            href="#plans"
            className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white text-primary border border-white/20 font-bold hover:bg-gradient-to-r hover:from-gold hover:to-gold-light hover:text-primary-dark hover:border-gold-light transition-all duration-500 shadow-[0_10px_30px_rgba(255,255,255,0.15)] hover:shadow-[0_10px_30px_rgba(201,169,110,0.35)] btn-shimmer flex items-center justify-center gap-3 group active:scale-95"
          >
            Conheça Nossos Planos <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform" aria-hidden="true" />
          </a>
          <a href="#contact" className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-transparent border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2 active:scale-95">
            Fale Conosco
          </a>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mt-10">
          {[
            { icon: <Users size={16} className="text-gold-light" aria-hidden="true" />, label: "+170 mil pessoas atendidas" },
            { icon: <MapPin size={16} className="text-gold-light" aria-hidden="true" />, label: "3 unidades próprias em Goiás" },
            // Credencial oficial: num setor em que a confiança é tudo, ela vale
            // mais do que qualquer adjetivo — por isso sobe para a primeira dobra.
            { icon: <Landmark size={16} className="text-gold-light" aria-hidden="true" />, label: "Autorizada pelo Ministério da Justiça" }
          ].map((item, index) => (
            <div
              key={index}
              style={{ animationDelay: `${0.25 + index * 0.12}s` }}
              className="hero-chip flex items-center gap-2 px-3 py-1.5 sm:px-5 sm:py-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white/90 text-xs sm:text-sm font-medium shadow-xl shadow-black/5 cursor-default transition-all duration-300 hover:scale-105 hover:bg-white/[0.12] hover:border-white/25"
            >
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10">
                {item.icon}
              </div>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="animate-bob hidden lg:flex flex-col items-center gap-1 absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 z-10" aria-hidden="true">
        <span className="text-[0.6rem] tracking-[0.2em] uppercase">Rolar</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
