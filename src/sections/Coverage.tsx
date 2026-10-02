import React, { useEffect } from 'react';
import {
  Crown, Truck, Home, Heart, FileText, Clock, Flower2, Sparkles, ClipboardCheck, HandHeart,
  ChevronLeft, ChevronRight,
} from 'lucide-react';
import { FadeIn, SectionLabel, SectionTitle } from '../ui';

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

export default Coverage;
