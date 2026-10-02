import React, { useEffect, useState } from 'react';
import { MapPin, Phone, ArrowRight, ChevronLeft, ChevronRight, Navigation } from 'lucide-react';
import SmartImage from '../SmartImage';
import { Crossfade, FadeIn, SectionLabel, SectionTitle, WhatsAppIcon } from '../ui';
import { UNITS, type Unit } from '../data/site';
import { UNIT_PATHS } from '../components/conversao/links';
import { whatsappUrl } from '../components/conversao/whatsapp';

/* As unidades (endereços, telefones, fotos) vêm de src/data/site.ts.

   Não há mapa embutido (nem iframe do Google Maps, nem imagem de mapa de
   terceiros): o botão "Como chegar" é um link que abre o aplicativo de mapas
   do aparelho — custo zero de carregamento. */

const UnitCard = ({ unit, delay }: { unit: Unit; delay: number; key?: React.Key }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const images = unit.images;

  // Alterna as fotos automaticamente quando a unidade tem mais de uma — menos
  // para quem pediu menos movimento, que troca pelas setas.
  useEffect(() => {
    if (images.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
      <div className="bg-white rounded-[2rem] overflow-hidden shadow-premium border border-gray-50 group h-full flex flex-col transition-transform duration-500 hover:-translate-y-2">
        <div className="relative h-56 overflow-hidden">
          <Crossfade index={currentIdx}>
            {(i) => (
              <SmartImage
                name={images[i]}
                alt={`Unidade da Fênix Funerária em ${unit.city}, Goiás — foto ${i + 1} de ${images.length}`}
                sizes="(min-width: 768px) 400px, 100vw"
                className="w-full h-full"
                imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            )}
          </Crossfade>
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
                type="button"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 shadow-md backdrop-blur-sm"
                aria-label={`Ver foto anterior da unidade de ${unit.city}`}
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                onClick={handleNext}
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 shadow-md backdrop-blur-sm"
                aria-label={`Ver próxima foto da unidade de ${unit.city}`}
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>

              {/* Indicadores de posição */}
              <div className="absolute bottom-4 right-5 flex gap-1.5 pointer-events-none" aria-hidden="true">
                {images.map((_, idx) => (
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
                data-evento="clique_telefone"
                data-unidade={unit.id}
                data-origem="home-unidades"
                className="flex items-center gap-3 min-h-[48px] rounded-lg text-text-soft hover:text-primary transition-colors"
              >
                <Phone size={18} className="text-primary shrink-0" aria-hidden="true" />
                <span className="text-sm leading-tight">
                  <span className="block text-[0.65rem] font-black uppercase tracking-[0.14em] text-gold-dark">{p.label}</span>
                  <span className="tabular">{p.display}</span>
                </span>
              </a>
            ))}
            <a
              href={whatsappUrl({ unidade: unit.id, contexto: 'unidade' })}
              target="_blank"
              rel="noopener noreferrer"
              data-evento="clique_whatsapp"
              data-unidade={unit.id}
              data-contexto="unidade"
              data-origem="home-unidades"
              className="flex items-center gap-3 min-h-[48px] rounded-lg text-text-soft hover:text-primary transition-colors"
            >
              <span className="text-primary shrink-0"><WhatsAppIcon size={18} /></span>
              <span className="text-sm">WhatsApp<span className="sr-only"> da unidade de {unit.city}</span></span>
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={unit.map}
              target="_blank"
              rel="noopener noreferrer"
              data-evento="clique_como_chegar"
              data-unidade={unit.id}
              data-origem="home-unidades"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 rounded-xl border border-primary/15 bg-primary/5 text-primary text-sm font-bold hover:bg-primary hover:text-white transition-colors"
            >
              <Navigation size={16} aria-hidden="true" />
              Como chegar<span className="sr-only"> à unidade de {unit.city}</span>
            </a>
            <a
              href={UNIT_PATHS[unit.id]}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary-dark transition-colors"
            >
              Ver a unidade<span className="sr-only"> de {unit.city}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </FadeIn>
  );
};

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
            <UnitCard key={u.id} unit={u} delay={i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Units;
