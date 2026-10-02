import { useEffect, useMemo, useState } from 'react';
import { Clock, Heart, Globe, ShieldCheck, Truck, HandHeart } from 'lucide-react';
import SmartImage from '../SmartImage';
import { Crossfade, FadeIn, SectionLabel, SectionTitle } from '../ui';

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
      <Crossfade index={current}>
        {(i) => (
          <SmartImage
            name={images[i].name}
            alt={images[i].alt}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover"
          />
        )}
      </Crossfade>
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
              <div className="relative bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-premium hover:-translate-y-2 group h-full overflow-hidden transition-[transform,box-shadow] duration-500 flex flex-col">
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
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentials;
