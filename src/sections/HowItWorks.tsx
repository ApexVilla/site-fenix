import { BookOpen, FileText, Award, ShieldCheck } from 'lucide-react';
import { FadeIn, SectionLabel, SectionTitle } from '../ui';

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

export default HowItWorks;
