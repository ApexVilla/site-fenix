import { Award, CheckCircle2 } from 'lucide-react';
import SmartImage from '../SmartImage';
import { FadeIn, SectionLabel, SectionTitle, useCounter, useReveal } from '../ui';
import { STATS } from '../data/site';

const About = () => {
  const c1 = useCounter(STATS.anos, 2000);
  // Soma das três unidades: Aparecida, Catalão e Ipameri
  const c2 = useCounter(STATS.pessoasAtendidas, 2200);
  const c3 = useCounter(STATS.unidades, 2000);
  const badgeRef = useReveal<HTMLDivElement>();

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
              <div
                ref={badgeRef}
                data-reveal="scale"
                className="absolute -bottom-8 -right-8 bg-white/90 backdrop-blur-md p-7 rounded-[2.5rem] shadow-volumetric z-20 border border-primary/5"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20"><Award size={28} /></div>
                  <div ref={c1.ref}>
                    <div className="font-serif text-4xl text-primary font-bold leading-none">{c1.count}+</div>
                    <p className="text-sm text-text-soft font-bold mt-1 uppercase tracking-wider">Anos de História</p>
                  </div>
                </div>
              </div>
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

export default About;
