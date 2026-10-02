import { LOGO_WEBP } from '../ui';

/**
 * Abertura com as nuvens — assinatura da marca, só na home.
 *
 * Não há JavaScript do React aqui. O bloco sai no HTML do build, escondido; um
 * script inline no <head> (index.html) acrescenta a classe `intro-on` ao <html>
 * na primeira visita da sessão, antes da primeira pintura, e a retira ~1,7 s
 * depois. A coreografia inteira (logo entra, nuvens abrem) é CSS — ver
 * "INTRO" em index.css.
 *
 * Consequências, todas de propósito:
 *  - sem a classe (crawler sem JS, visita repetida, menos movimento) o bloco
 *    tem `display: none` e o conteúdo da página é o que se vê;
 *  - a abertura não espera o React baixar nem atrasa a pintura do hero, que
 *    está logo atrás dela no mesmo HTML.
 */

// Posições fixas: valores aleatórios dariam um HTML no build e outro no navegador.
const PARTICLES = [
  [12, 22, 0.1, 4], [31, 64, 0.9, 6], [47, 18, 1.4, 3], [58, 71, 0.3, 5], [69, 35, 1.8, 4], [83, 58, 0.6, 6], [92, 27, 1.1, 3],
  [8, 48, 1.6, 5], [22, 81, 0.4, 4], [39, 30, 1.0, 6], [52, 55, 0.2, 3], [64, 14, 1.3, 5], [76, 76, 0.7, 4], [88, 42, 1.9, 6], [96, 66, 0.5, 3],
] as const;

const Particles = ({ items }: { items: readonly (readonly [number, number, number, number])[] }) => (
  <div className="intro-particles">
    {items.map(([left, top, delay, size], i) => (
      <span
        key={i}
        className="intro-particle"
        style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s`, width: size, height: size }}
      />
    ))}
  </div>
);

const IntroOverlay = () => (
  <div className="intro-overlay" aria-hidden="true">
    <div className="intro-cloud intro-cloud--top">
      <Particles items={PARTICLES.slice(0, 7)} />
    </div>
    <div className="intro-cloud intro-cloud--bottom">
      <Particles items={PARTICLES.slice(7)} />
    </div>
    <div className="intro-logo">
      {/* Mesmo arquivo que a barra do topo usa: um download só. O <picture>
          evita que o React gere um <link rel="preload"> para o logo — ele não
          pode disputar banda com a imagem de LCP. */}
      <picture>
        <img
          src={LOGO_WEBP}
          width={560}
          height={560}
          alt=""
          className="w-28 md:w-32 h-auto mx-auto mb-5 object-contain drop-shadow-[0_0_24px_rgba(255,255,255,0.35)]"
        />
      </picture>
      <div className="intro-logo__name">Fênix</div>
      <div className="intro-logo__sub">Funerária</div>
      <span className="intro-logo__line" />
    </div>
  </div>
);

export default IntroOverlay;
