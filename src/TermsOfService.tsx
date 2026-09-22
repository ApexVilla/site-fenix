import React from 'react';
import { motion } from 'motion/react';
import { FileText, ArrowLeft, BookOpen, AlertCircle, Scale, Shield, ClipboardCheck, Gavel, Copyright, RefreshCw, Smartphone } from 'lucide-react';

interface TermsOfServiceProps {
  onBack: () => void;
}

// Sumário usado tanto para a navegação âncora quanto para renderizar as seções na ordem correta.
const SECOES = [
  { id: 'objeto', titulo: '1. Objeto do site', icon: BookOpen },
  { id: 'inscricao', titulo: '2. Inscrição digital e contratação', icon: ClipboardCheck },
  { id: 'carencia', titulo: '3. Carência e vigência do plano', icon: Shield },
  { id: 'obrigacoes', titulo: '4. Obrigações do usuário', icon: AlertCircle },
  { id: 'aplicativo', titulo: '5. Aplicativo Fênix Cliente', icon: Smartphone },
  { id: 'propriedade', titulo: '6. Propriedade intelectual', icon: Copyright },
  { id: 'responsabilidade', titulo: '7. Limitação de responsabilidade', icon: Scale },
  { id: 'foro', titulo: '8. Legislação aplicável e foro', icon: Gavel },
  { id: 'atualizacao', titulo: '9. Atualização destes termos', icon: RefreshCw },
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
            <span className="font-semibold text-text-main">fenixfuneraria.com</span> e do aplicativo{' '}
            <span className="font-semibold text-text-main">Fênix Cliente</span>, mantidos pela Fênix Funerária,
            empresa com mais de 20 anos de atuação em planos e serviços funerários em Goiás, com autorização de
            funcionamento do Ministério da Justiça sob o certificado n.º 07/001/98. Ao navegar neste site ou utilizar o
            aplicativo, você concorda com as condições descritas abaixo.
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

            <article id="aplicativo" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Smartphone size={20} className="text-primary" aria-hidden="true" />
                5. Aplicativo Fênix Cliente
              </h2>
              <p className="mb-3">
                O <span className="font-semibold text-text-main">Fênix Cliente</span> é o aplicativo para Android da
                Fênix Funerária, disponibilizado na Google Play, por meio do qual o titular ou dependente de um
                plano consulta o próprio contrato, os beneficiários cadastrados e a situação das parcelas. Ao
                instalar e usar o aplicativo, você aceita as condições a seguir, além das demais seções destes
                termos.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <span className="font-semibold text-text-main">Quem pode usar:</span> somente o titular ou um
                  dependente cadastrado em um plano Fênix ou Ônix. O primeiro acesso é feito com o CPF e confirmado
                  pelo e-mail e pelos 4 últimos dígitos do celular cadastrados no plano; a senha é criada por link
                  enviado ao e-mail. Se os dados de contato do plano estiverem desatualizados, procure uma de nossas
                  unidades para corrigi-los antes de criar o acesso.
                </li>
                <li>
                  <span className="font-semibold text-text-main">Credenciais pessoais e intransferíveis:</span> o
                  CPF, a senha e o aparelho vinculado à conta são de uso exclusivo de quem criou o acesso. Você é
                  responsável por manter a senha em sigilo, por não compartilhar a conta e por comunicar à Fênix
                  Funerária qualquer suspeita de uso indevido. Os acessos realizados com as suas credenciais são
                  considerados feitos por você.
                </li>
                <li>
                  <span className="font-semibold text-text-main">Canal de consulta:</span> as informações exibidas no
                  aplicativo têm caráter informativo e refletem os registros da Fênix Funerária no momento da
                  consulta. O aplicativo <span className="font-semibold text-text-main">não substitui o contrato de
                  adesão assinado</span>, que prevalece em caso de divergência, nem constitui comprovante de
                  quitação. Não há pagamento dentro do aplicativo: as mensalidades continuam sendo pagas diretamente
                  com a unidade responsável pelo seu plano.
                </li>
                <li>
                  <span className="font-semibold text-text-main">Disponibilidade:</span> empregamos esforços razoáveis
                  para manter o aplicativo no ar, mas ele pode ficar indisponível temporariamente por manutenção,
                  atualização ou fatores externos (conexão de internet, instabilidade de terceiros). A
                  indisponibilidade do aplicativo não afeta a vigência do plano nem o atendimento pelo plantão 24
                  horas no telefone <span className="font-semibold text-text-main">(62) 3283-0202</span> e nas
                  unidades.
                </li>
                <li>
                  <span className="font-semibold text-text-main">Versão e atualizações:</span> o aplicativo exige a
                  versão do Android indicada na Google Play e pode receber atualizações para correção, segurança
                  ou novos recursos. Versões antigas podem deixar de funcionar; recomendamos manter o aplicativo
                  atualizado. A Fênix Funerária pode alterar ou descontinuar funcionalidades a qualquer momento, sem
                  que isso altere os direitos previstos no contrato de adesão.
                </li>
                <li>
                  <span className="font-semibold text-text-main">Encerramento do acesso:</span> você pode excluir a
                  sua conta a qualquer momento em Perfil → «Excluir minha conta do aplicativo», confirmando a
                  senha. A Fênix Funerária pode suspender ou encerrar o acesso em caso de uso indevido, tentativa de
                  acesso a dados de terceiros, comprometimento de segurança ou término do vínculo com o plano. O
                  encerramento do acesso apaga apenas as credenciais e sessões do aplicativo — o contrato, os
                  pagamentos e os beneficiários permanecem registrados, conforme a{' '}
                  <a href="/privacidad" className="text-primary underline underline-offset-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1">
                    Política de Privacidade
                  </a>{' '}
                  e a página de{' '}
                  <a href="/exclusao" className="text-primary underline underline-offset-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1">
                    Exclusão de Dados
                  </a>.
                </li>
              </ul>
            </article>

            <article id="propriedade" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Copyright size={20} className="text-primary" aria-hidden="true" />
                6. Propriedade intelectual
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
                7. Limitação de responsabilidade
              </h2>
              <p>
                Empregamos esforços razoáveis para manter as informações deste site atualizadas e corretas, mas elas
                têm caráter informativo e podem ser alteradas sem aviso prévio. As condições definitivas de cada
                plano são as constantes no respectivo contrato de adesão. A Fênix Funerária não se responsabiliza por
                indisponibilidades temporárias do site ou do aplicativo Fênix Cliente decorrentes de fatores externos (conexão de internet,
                manutenção de servidores ou instabilidades de terceiros), nem por decisões tomadas exclusivamente com
                base em conteúdo informativo do site, sem confirmação junto às nossas unidades.
              </p>
            </article>

            <article id="foro" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Gavel size={20} className="text-primary" aria-hidden="true" />
                8. Legislação aplicável e foro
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
                9. Atualização destes termos
              </h2>
              <p>
                Estes Termos de Uso podem ser atualizados periodicamente, para refletir mudanças legais, nos planos
                oferecidos ou na forma de operação do site e do aplicativo. A data da última atualização é sempre indicada ao final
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
              Última atualização: <time dateTime="2026-09-22">22 de setembro de 2026</time>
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
