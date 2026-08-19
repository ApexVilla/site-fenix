import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, FileText, Lock, Globe, ArrowLeft, Scale, Clock, Share2, MessageCircle, KeyRound } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

// Sumário usado tanto para a navegação âncora quanto para renderizar as seções na ordem correta.
const SECOES = [
  { id: 'coleta', titulo: '1. Quais dados coletamos', icon: FileText },
  { id: 'finalidade', titulo: '2. Para que usamos seus dados', icon: Globe },
  { id: 'base-legal', titulo: '3. Base legal do tratamento', icon: Scale },
  { id: 'compartilhamento', titulo: '4. Com quem compartilhamos', icon: Share2 },
  { id: 'retencao', titulo: '5. Por quanto tempo guardamos', icon: Clock },
  { id: 'seguranca', titulo: '6. Segurança da informação', icon: Lock },
  { id: 'whatsapp', titulo: '7. Atendimento pelo WhatsApp', icon: MessageCircle },
  { id: 'direitos', titulo: '8. Seus direitos e como exercê-los', icon: KeyRound },
] as const;

export default function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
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
            <ShieldCheck size={32} aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-primary">Política de Privacidade</h1>
            <p className="text-text-soft font-medium">Fênix Funerária</p>
          </div>
        </header>

        <main>
          <p className="text-sm leading-relaxed text-text-soft max-w-prose mb-8">
            Esta política explica, de forma clara, como a Fênix Funerária coleta, usa, compartilha e protege os
            dados pessoais de clientes, dependentes de planos funerários e visitantes do site, em conformidade com a
            Lei n.º 13.709/2018 (Lei Geral de Proteção de Dados — LGPD). Sabemos que muitas pessoas chegam até nós em
            momentos difíceis, por isso tratamos essas informações com o cuidado e a discrição que a situação exige.
          </p>

          {/* Navegação âncora: o texto é longo, então facilitamos o acesso direto a cada seção */}
          <nav aria-label="Sumário da política de privacidade" className="mb-10 bg-bg-light rounded-2xl border border-gray-100 p-5">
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
            <article id="coleta" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <FileText size={20} className="text-primary" aria-hidden="true" />
                1. Quais dados coletamos
              </h2>
              <p className="mb-3">
                Para viabilizar a contratação e a prestação dos planos Fênix e Ônix, coletamos dados do titular do
                plano e de até 7 dependentes cadastrados, fornecidos por meio da inscrição digital, do atendimento
                em nossas unidades ou pelo WhatsApp:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Nome completo, CPF, RG, data de nascimento e estado civil;</li>
                <li>Endereço residencial, telefone e e-mail de contato;</li>
                <li>Profissão, quando exigida para fins contratuais ou de cobrança;</li>
                <li>
                  Religião do titular ou dos dependentes, quando informada voluntariamente para orientar cerimônias e
                  serviços funerários compatíveis com a crença da família. Esse é um dado pessoal sensível nos termos
                  do art. 5º, II, da LGPD, e só o coletamos quando fornecido de forma espontânea e com a finalidade
                  exclusiva de personalizar o atendimento no momento do óbito;
                </li>
                <li>Grau de parentesco entre titular e dependentes, para fins de elegibilidade do plano;</li>
                <li>Registros de conversas mantidas pelo WhatsApp para fins de atendimento e suporte.</li>
              </ul>
            </article>

            <article id="finalidade" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Globe size={20} className="text-primary" aria-hidden="true" />
                2. Para que usamos seus dados
              </h2>
              <p className="mb-3">Cada dado coletado tem uma finalidade específica e proporcional:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Identificar o titular e os dependentes e formalizar a adesão ao plano contratado;</li>
                <li>Emitir boletos, controlar mensalidades e taxa de adesão, e gerenciar a carência de 90 dias
                  aplicável aos serviços funerários;</li>
                <li>Acionar a prestação do serviço funerário no momento da necessidade, com a agilidade que a
                  situação exige;</li>
                <li>Cumprir obrigações legais, contábeis e regulatórias, inclusive perante o Ministério da Justiça
                  (autorização certificado n.º 07/001/98);</li>
                <li>Prestar atendimento, tirar dúvidas e enviar comunicações sobre o plano contratado.</li>
              </ul>
              <p className="mt-3">
                Não utilizamos os dados de clientes para envio de publicidade de terceiros, nem os vendemos ou
                cedemos para fins de marketing.
              </p>
            </article>

            <article id="base-legal" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Scale size={20} className="text-primary" aria-hidden="true" />
                3. Base legal do tratamento
              </h2>
              <p className="mb-3">Tratamos seus dados pessoais com base nas seguintes hipóteses legais previstas no art. 7º da LGPD:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><span className="font-semibold text-text-main">Execução de contrato:</span> dados necessários para formalizar e administrar a adesão aos planos Fênix e Ônix;</li>
                <li><span className="font-semibold text-text-main">Cumprimento de obrigação legal ou regulatória:</span> dados exigidos por normas fiscais, sanitárias e pela autorização de funcionamento perante o Ministério da Justiça;</li>
                <li><span className="font-semibold text-text-main">Consentimento:</span> dado sensível de religião e demais informações fornecidas voluntariamente para personalizar o atendimento, podendo ser retirado a qualquer momento.</li>
              </ul>
            </article>

            <article id="compartilhamento" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Share2 size={20} className="text-primary" aria-hidden="true" />
                4. Com quem compartilhamos
              </h2>
              <p className="mb-3">
                Compartilhamos dados pessoais somente na medida necessária para a prestação do serviço contratado,
                com:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Cartórios de registro civil, para a emissão de certidão de óbito e demais atos registrais;</li>
                <li>Clínicas, dentistas e demais profissionais conveniados, quando o plano contratado incluir esses
                  serviços;</li>
                <li>Autoridades públicas, quando exigido por lei, ordem judicial ou para cumprimento de obrigação
                  regulatória perante o Ministério da Justiça;</li>
                <li>Provedor de tecnologia do WhatsApp Business (Meta), como operador do canal de atendimento.</li>
              </ul>
              <p className="mt-3">Não compartilhamos seus dados com terceiros para fins de marketing.</p>
            </article>

            <article id="retencao" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Clock size={20} className="text-primary" aria-hidden="true" />
                5. Por quanto tempo guardamos seus dados
              </h2>
              <p>
                Mantemos os dados pessoais pelo tempo necessário para cumprir as finalidades descritas nesta
                política, respeitando os prazos mínimos exigidos pela legislação civil, fiscal e regulatória
                brasileira (que podem chegar a 5 ou 10 anos após o fim do contrato, a depender do tipo de
                obrigação). Encerrado o plano e esgotados os prazos legais de guarda, os dados são eliminados ou
                anonimizados.
              </p>
            </article>

            <article id="seguranca" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Lock size={20} className="text-primary" aria-hidden="true" />
                6. Segurança da informação
              </h2>
              <p>
                Adotamos medidas técnicas e administrativas razoáveis para proteger os dados pessoais sob nossa
                guarda contra acessos não autorizados e situações acidentais ou ilícitas de destruição, perda,
                alteração, comunicação ou difusão, como controle de acesso às informações, restrito às pessoas
                envolvidas no atendimento e na gestão dos planos.
              </p>
            </article>

            <article id="whatsapp" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <MessageCircle size={20} className="text-primary" aria-hidden="true" />
                7. Atendimento pelo WhatsApp
              </h2>
              <p>
                Utilizamos o WhatsApp como canal de atendimento imediato, inclusive no plantão 24 horas pelo
                telefone (62) 3283-0202. As mensagens trocadas por esse canal seguem os padrões de segurança da
                plataforma (Meta) e são tratadas apenas para fins de atendimento, orientação sobre planos e suporte
                a clientes. Caso deseje solicitar a exclusão do histórico dessas conversas, veja a seção 8 abaixo ou
                acesse nossa página de{' '}
                <a href="/exclusao" className="text-primary underline underline-offset-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1">
                  Exclusão de Dados
                </a>.
              </p>
            </article>

            <article id="direitos" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <KeyRound size={20} className="text-primary" aria-hidden="true" />
                8. Seus direitos e como exercê-los
              </h2>
              <p className="mb-3">
                Nos termos do art. 18 da LGPD, você, como titular dos dados, tem direito a solicitar, a qualquer
                momento e mediante requisição:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Confirmação da existência de tratamento e acesso aos seus dados;</li>
                <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
                <li>Anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a LGPD;</li>
                <li>Portabilidade dos dados a outro fornecedor de serviço ou produto;</li>
                <li>Eliminação dos dados pessoais tratados com base no seu consentimento;</li>
                <li>Informação sobre as entidades com as quais compartilhamos seus dados;</li>
                <li>Revogação do consentimento, quando essa for a base legal do tratamento.</li>
              </ul>
              <p className="mt-3">
                Para exercer qualquer um desses direitos, entre em contato pelo telefone{' '}
                <span className="font-semibold text-text-main">(62) 3283-0202</span>, em qualquer uma de nossas
                unidades, ou acesse o passo a passo específico para exclusão de dados na página{' '}
                <a href="/exclusao" className="text-primary underline underline-offset-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1">
                  Exclusão de Dados
                </a>.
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
            publicação oficial, para validação final quanto à conformidade com a LGPD e demais normas aplicáveis.
          </p>
        </footer>
      </motion.div>

      <p className="mt-8 text-xs text-text-soft uppercase tracking-widest text-center">
        Dignidade e Respeito em Todos os Momentos
      </p>
    </div>
  );
}
