import { useEffect, useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { FadeIn, SectionLabel, SectionTitle } from '../ui';
import { DEPOIMENTOS } from '../components/conversao/depoimentos';

/* Os depoimentos vêm de src/components/conversao/depoimentos.ts — é lá que se
   troca a lista e que fica o interruptor da seção. Lista vazia: a seção inteira
   (título incluso) não é renderizada.

   Todos os depoimentos saem no HTML, empilhados na mesma célula de uma grade:
   a caixa tem sempre a altura do mais longo, então a troca automática não
   empurra o resto da página (sem CLS). Só o atual é visível e lido. */
const Testimonials = () => {
  const total = DEPOIMENTOS.length;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  // Depois que a pessoa escolhe um depoimento, a troca automática não volta:
  // ela assumiu o controle.
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (paused || manual || total < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setCurrent((c) => (c + 1) % total), 6000);
    return () => clearInterval(id);
  }, [paused, manual, total]);

  if (total === 0) return null;

  const go = (index: number) => {
    setManual(true);
    setCurrent((index + total) % total);
  };

  return (
    <section id="testimonials" className="py-12 md:py-20 bg-bg-light">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <FadeIn>
            <SectionLabel>Depoimentos</SectionLabel>
            <SectionTitle>Palavras de quem confia em nós</SectionTitle>
          </FadeIn>
        </div>

        <div
          className="max-w-3xl mx-auto"
          role="group"
          aria-roledescription="carrossel"
          aria-label="Depoimentos de famílias atendidas"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 relative">
            <div aria-hidden="true" className="absolute top-6 left-8 text-5xl text-primary/10 font-serif">"</div>
            {/* Anunciado pelo leitor de tela só quando a troca foi pedida pela pessoa. */}
            <div className="grid" aria-live={manual ? 'polite' : 'off'}>
              {DEPOIMENTOS.map((d, i) => {
                const active = i === current;
                return (
                  <figure
                    key={i}
                    aria-hidden={!active}
                    className={`[grid-area:1/1] flex flex-col justify-center transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-0 invisible'}`}
                  >
                    {d.nota && (
                      <div className="flex gap-1 text-gold mb-5" role="img" aria-label={`Nota ${d.nota} de 5`}>
                        {[...Array(d.nota)].map((_, s) => <Star key={s} size={16} fill="currentColor" aria-hidden="true" />)}
                      </div>
                    )}
                    {/* blockquote + figcaption: é a marcação correta para
                        depoimento e ajuda o buscador a entender o texto como
                        citação, não como conteúdo próprio da página. */}
                    <blockquote className="text-text-main text-lg md:text-xl italic leading-relaxed mb-8 text-pretty">
                      “{d.texto}”
                    </blockquote>
                    <figcaption className="flex items-center gap-3">
                      <span aria-hidden="true" className="w-11 h-11 shrink-0 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                        {d.autor.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                      </span>
                      <span>
                        <span className="block font-bold text-text-main text-sm">{d.autor}</span>
                        <span className="block text-text-soft text-xs">
                          {d.cidade}
                          {d.origem && (
                            <>
                              {' · '}
                              {d.url && active ? (
                                <a href={d.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-primary">Avaliação no {d.origem}</a>
                              ) : (
                                <>Avaliação no {d.origem}</>
                              )}
                            </>
                          )}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>

          {total > 1 && (
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                type="button"
                onClick={() => go(current - 1)}
                className="w-12 h-12 rounded-full border border-gray-300 bg-white flex items-center justify-center text-text-soft hover:text-primary hover:border-primary transition-colors"
                aria-label="Ver depoimento anterior"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              {/* Posição: os pontos são só desenho; o texto é o que o leitor de
                  tela lê. Sem um botão por ponto, a seção aguenta 6, 10 ou 20
                  depoimentos sem estourar a largura do celular. */}
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {DEPOIMENTOS.map((_, i) => (
                  <span key={i} className={`h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-primary w-7' : 'bg-gray-300 w-2.5'}`} />
                ))}
              </div>
              <span className="sr-only">Depoimento {current + 1} de {total}</span>
              <button
                type="button"
                onClick={() => go(current + 1)}
                className="w-12 h-12 rounded-full border border-gray-300 bg-white flex items-center justify-center text-text-soft hover:text-primary hover:border-primary transition-colors"
                aria-label="Ver próximo depoimento"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
