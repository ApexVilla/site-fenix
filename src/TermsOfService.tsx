import React from 'react';
import { motion } from 'motion/react';
import { FileText, ArrowLeft, BookOpen, AlertCircle, Scale, Shield, ClipboardCheck, Gavel, Copyright, RefreshCw } from 'lucide-react';

interface TermsOfServiceProps {
  onBack: () => void;
}

// Sumário usado tanto para a navegação âncora quanto para renderizar as seções na ordem correta.
const SECOES = [
  { id: 'objeto', titulo: '1. Objeto do site', icon: BookOpen },
  { id: 'inscricao', titulo: '2. Inscrição digital e contratação', icon: ClipboardCheck },
  { id: 'carencia', titulo: '3. Carência e vigência do plano', icon: Shield },
  { id: 'obrigacoes', titulo: '4. Obrigações do usuário', icon: AlertCircle },
  { id: 'propriedade', titulo: '5. Propriedade intelectual', icon: Copyright },
  { id: 'responsabilidade', titulo: '6. Limitação de responsabilidade', icon: Scale },
  { id: 'foro', titulo: '7. Legislação aplicável e foro', icon: Gavel },
  { id: 'atualizacao', titulo: '8. Atualização destes termos', icon: RefreshCw },
] as const;

export default function TermsOfService({ onBack }: TermsOfServiceProps) {
  return (
    <div className="min-h-screen bg-bg-light text-text-main p-6 md:p-12 lg:p-24 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl w-full bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100"
      >
        <button
          onClick={onBack}
          aria-label="Voltar para o início"
          className="inline-flex items-center gap-2 -m-2.5 p-2.5 min-h-[44px] text-primary font-bold mb-8 rounded-lg hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <ArrowLeft size={18} aria-hidden="true" /> Voltar para o Início
        </button>

        <header className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <FileText size={32} aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-primary">Termos de Uso</h1>
            <p className="text-text-soft font-medium">Fênix Funerária</p>
          </div>
        </header>

        <main>
          <p className="text-sm leading-relaxed text-text-soft max-w-prose mb-8">
            Estes Termos de Uso regem o acesso e a utilização do site{' '}
            <span className="font-semibold text-text-main">fenixfuneraria.com</span>, mantido pela Fênix Funerária,
            empresa com mais de 20 anos de atuação em planos e serviços funerários em Goiás, com autorização de
            funcionamento do Ministério da Justiça sob o certificado n.º 07/001/98. Ao navegar neste site, você
            concorda com as condições descritas abaixo.
          </p>

          {/* Navegação âncora: facilita o acesso direto a cada seção em um texto mais longo */}
          <nav aria-label="Sumário dos termos de uso" className="mb-10 bg-bg-light rounded-2xl border border-gray-100 p-5">
            <h2 className="text-sm font-serif font-bold text-text-main mb-3">Nesta página</h2>
            <ol className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm list-none pl-0">
              {SECOES.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex items-center min-h-11 text-primary hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                  >
                    {s.titulo}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-10 text-sm leading-relaxed text-text-soft max-w-prose">
            <article id="objeto" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <BookOpen size={20} className="text-primary" aria-hidden="true" />
                1. Objeto do site
              </h2>
              <p>
                Este site tem caráter <span className="font-semibold text-text-main">informativo e institucional</span>:
                apresenta os planos funerários Fênix e Ônix, as unidades de atendimento e os canais de contato da
                Fênix Funerária. A navegação pelo site não constitui, por si só, contratação de nenhum serviço. A
                efetivação da contratação de um plano ocorre exclusivamente mediante o preenchimento da inscrição
                digital ou o atendimento presencial em uma de nossas unidades (Aparecida de Goiânia, Catalão ou
                Ipameri), com a formalização do respectivo contrato de adesão.
              </p>
            </article>

            <article id="inscricao" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <ClipboardCheck size={20} className="text-primary" aria-hidden="true" />
                2. Inscrição digital e contratação
              </h2>
              <p className="mb-3">
                O formulário de inscrição digital disponível neste site é um meio de manifestação de interesse e
                coleta de dados para a formalização da adesão a um dos planos (Fênix, R$ 53/mês, ou Ônix, R$
                68/mês), sujeito à cobrança de taxa de adesão de R$ 150,00 e à inclusão de até 7 dependentes por
                titular. O envio da inscrição não substitui a análise e a confirmação por nossa equipe, que entrará
                em contato para concluir o processo de adesão.
              </p>
              <p>
                As informações fornecidas na inscrição digital (dados pessoais do titular e dos dependentes) devem
                ser verdadeiras, completas e atualizadas, conforme detalhado na seção 4 abaixo.
              </p>
            </article>

            <article id="carencia" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Shield size={20} className="text-primary" aria-hidden="true" />
                3. Carência e vigência do plano
              </h2>
              <p>
                Os planos Fênix e Ônix possuem <span className="font-semibold text-text-main">carência de 90 (noventa) dias</span>{' '}
                contados da data de adesão para a utilização integral dos serviços funerários cobertos, prazo usual
                no setor e destinado a preservar o equilíbrio financeiro do plano entre todos os associados. As
                condições completas de cobertura, valores, reajustes e vigência são as definidas no contrato de
                adesão assinado no momento da contratação, que prevalece sobre qualquer descrição resumida
                apresentada neste site.
              </p>
            </article>

            <article id="obrigacoes" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <AlertCircle size={20} className="text-primary" aria-hidden="true" />
                4. Obrigações do usuário
              </h2>
              <p className="mb-3">Ao utilizar este site e, em especial, ao preencher a inscrição digital, você se compromete a:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Fornecer dados verdadeiros, completos e atualizados do titular e dos dependentes cadastrados;</li>
                <li>Comunicar à Fênix Funerária qualquer alteração relevante nesses dados (endereço, telefone, dependentes);</li>
                <li>Utilizar o site apenas para finalidades lícitas, sem tentar acessar áreas restritas ou comprometer sua segurança;</li>
                <li>Não copiar, reproduzir ou utilizar comercialmente os conteúdos do site sem autorização prévia.</li>
              </ul>
              <p className="mt-3">
                Informações falsas ou incompletas fornecidas na inscrição podem inviabilizar ou atrasar a
                formalização do plano e a prestação dos serviços contratados.
              </p>
            </article>

            <article id="propriedade" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Copyright size={20} className="text-primary" aria-hidden="true" />
                5. Propriedade intelectual
              </h2>
              <p>
                A marca <span className="font-semibold text-text-main">Fênix Funerária</span>, seu logotipo, identidade
                visual, textos, imagens e demais conteúdos deste site são de propriedade da empresa ou usados sob
                licença, sendo protegidos pela legislação brasileira de propriedade intelectual. É vedada a
                reprodução, distribuição ou uso comercial desses materiais sem autorização prévia e por escrito.
              </p>
            </article>

            <article id="responsabilidade" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Scale size={20} className="text-primary" aria-hidden="true" />
                6. Limitação de responsabilidade
              </h2>
              <p>
                Empregamos esforços razoáveis para manter as informações deste site atualizadas e corretas, mas elas
                têm caráter informativo e podem ser alteradas sem aviso prévio. As condições definitivas de cada
                plano são as constantes no respectivo contrato de adesão. A Fênix Funerária não se responsabiliza por
                indisponibilidades temporárias do site decorrentes de fatores externos (conexão de internet,
                manutenção de servidores ou instabilidades de terceiros), nem por decisões tomadas exclusivamente com
                base em conteúdo informativo do site, sem confirmação junto às nossas unidades.
              </p>
            </article>

            <article id="foro" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Gavel size={20} className="text-primary" aria-hidden="true" />
                7. Legislação aplicável e foro
              </h2>
              <p>
                Estes Termos de Uso são regidos pela legislação brasileira. Fica eleito o foro da comarca de{' '}
                <span className="font-semibold text-text-main">Aparecida de Goiânia - GO</span> para dirimir
                quaisquer controvérsias decorrentes destes termos, com renúncia a qualquer outro, por mais
                privilegiado que seja, ressalvadas as disposições de ordem pública em contrário.
              </p>
            </article>

            <article id="atualizacao" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <RefreshCw size={20} className="text-primary" aria-hidden="true" />
                8. Atualização destes termos
              </h2>
              <p>
                Estes Termos de Uso podem ser atualizados periodicamente, para refletir mudanças legais, nos planos
                oferecidos ou na forma de operação do site. A data da última atualização é sempre indicada ao final
                desta página. Recomendamos a consulta ocasional deste documento; em caso de dúvidas, entre em
                contato pelo telefone <span className="font-semibold text-text-main">(62) 3283-0202</span>, disponível
                em plantão 24 horas.
              </p>
            </article>
          </div>
        </main>

        <footer className="mt-12 pt-8 border-t border-gray-100">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs text-text-soft">
            <span>
              Última atualização: <time dateTime="2026-08-19">19 de agosto de 2026</time>
            </span>
            <span className="font-bold text-primary">Fênix Funerária</span>
          </div>
          <p className="mt-6 text-xs text-text-soft border-t border-dashed border-gray-200 pt-4">
            Este texto foi elaborado como referência inicial e deve ser revisado por um advogado antes de sua
            publicação oficial, para validação final quanto à conformidade legal e regulatória.
          </p>
        </footer>
      </motion.div>
    </div>
  );
}
