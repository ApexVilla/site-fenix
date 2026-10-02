import { useEffect, useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { FadeIn, SectionLabel, SectionTitle } from '../ui';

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
              <div key={current} className="animate-rise-in">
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
              </div>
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

export default Testimonials;
