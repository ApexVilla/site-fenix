import React, { useEffect, useRef, useState } from 'react';
import { ASSET_VERSION } from './imagePlaceholders';

/* Peças pequenas usadas pelas seções da home e pelas páginas internas. */

/* ========== LOGOTIPO ========== */

// O logotipo tem nome de arquivo fixo e o servidor o entrega com cache de 30
// dias. A impressão digital gerada pelo pipeline de imagens muda a URL junto com
// a arte — sem ela, quem já visitou o site continua vendo o logotipo antigo por
// semanas, mesmo depois do deploy. Gerada em scripts/build-images.py.
export const LOGO_SRC = `/logo-280.png?v=${ASSET_VERSION}`;
export const LOGO_WEBP = `/logo-280.webp?v=${ASSET_VERSION}`;
export const LOGO_SRCSET_PNG = `/logo-280.png?v=${ASSET_VERSION} 280w, /logo.png?v=${ASSET_VERSION} 560w`;
export const LOGO_SRCSET_WEBP = `/logo-280.webp?v=${ASSET_VERSION} 280w, /logo.webp?v=${ASSET_VERSION} 560w`;

/* ========== REVELAÇÃO AO ROLAR ========== */

/**
 * Marca o elemento para aparecer suavemente quando entra na tela.
 *
 * A animação é toda CSS (`[data-reveal]` em index.css). O observador vive num
 * script inline do index.html, que roda antes de qualquer JavaScript do site —
 * assim o conteúdo pré-renderizado já revela enquanto o React ainda está
 * baixando. Sem JavaScript, nada fica escondido: a regra só vale com a classe
 * `js` no <html>.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.__reveal) window.__reveal(el);
    else el.setAttribute('data-revealed', '');
  }, []);
  return ref;
}

export const FadeIn: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} data-reveal="" className={className} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
};

/* ========== TÍTULOS DE SEÇÃO ========== */

/* Etiqueta de seção: filete + versalete. O filete dá um ponto de partida para
   o olho e evita que o texto miúdo pareça solto acima do título. */
export const SectionLabel: React.FC<{ children: React.ReactNode; tone?: 'light' | 'dark' }> = ({ children, tone = 'light' }) => (
  <span className={`inline-flex items-center gap-3 font-bold tracking-[0.22em] uppercase text-[0.7rem] mb-5 ${tone === 'dark' ? 'text-gold-light' : 'text-secondary'}`}>
    <span aria-hidden="true" className={`h-px w-8 ${tone === 'dark' ? 'bg-gold-light/50' : 'bg-secondary/40'}`} />
    {children}
  </span>
);

export const SectionTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-serif text-text-main mb-5 leading-[1.15] tracking-[-0.015em] text-balance ${className}`}>{children}</h2>
);

/* ========== CONTADOR ========== */

/**
 * Número que "sobe" até o valor quando entra na tela.
 *
 * O HTML sai do build já com o valor final — é o que o buscador e quem está sem
 * JavaScript leem. A animação é um enfeite por cima: enquanto o número está
 * fora da tela ele recua para um valor próximo, e sobe ao aparecer. Quem pediu
 * menos movimento, ou já carregou a página com o número à vista, vê só o valor.
 */
export function useCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(target);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const start = Math.round(target * 0.6);
    let rafId = 0;
    let armed = false;

    const animate = () => {
      let startTime: number | null = null;
      // Desaceleração exponencial: rápido no início, pousa suave no valor final
      const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
      const tick = (now: number) => {
        if (startTime === null) startTime = now;
        const progress = Math.min((now - startTime) / duration, 1);
        setCount(Math.round(start + (target - start) * easeOutExpo(progress)));
        if (progress < 1) rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!armed) {
          // Primeira leitura: se já está à vista, fica no valor final e pronto.
          if (entry.isIntersecting) {
            obs.disconnect();
            return;
          }
          armed = true;
          setCount(start);
          return;
        }
        if (entry.isIntersecting) {
          obs.disconnect();
          animate();
        }
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [target, duration]);

  return { count, ref };
}

/* ========== TROCA DE FOTOS ========== */

/**
 * Troca de camada com fusão: a nova entra por cima da anterior, que continua
 * embaixo até ser coberta — sem piscar para o fundo entre uma foto e outra.
 */
export function Crossfade({ index, children }: { index: number; children: (index: number) => React.ReactNode }) {
  const [layers, setLayers] = useState<{ cur: number; prev: number | null }>({ cur: index, prev: null });
  if (layers.cur !== index) setLayers({ cur: index, prev: layers.cur });

  return (
    <>
      {layers.prev !== null && (
        <div key={layers.prev} className="absolute inset-0" aria-hidden="true">
          {children(layers.prev)}
        </div>
      )}
      <div key={layers.cur} className={`absolute inset-0 ${layers.prev !== null ? 'animate-xfade' : ''}`}>
        {children(layers.cur)}
      </div>
    </>
  );
}

/* ========== ÍCONE DO WHATSAPP ========== */

export const WhatsAppIcon = ({ size = 28 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);
