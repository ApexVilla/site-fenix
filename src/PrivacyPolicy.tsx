import React from 'react';
import { ShieldCheck, FileText, Lock, Globe, ArrowLeft, Scale, Clock, Share2, MessageCircle, KeyRound, Smartphone } from 'lucide-react';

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
  { id: 'aplicativo', titulo: '8. Aplicativo Fênix Cliente', icon: Smartphone },
  { id: 'direitos', titulo: '9. Seus direitos e como exercê-los', icon: KeyRound },
  { id: 'cookies', titulo: '10. Cookies e medição do site', icon: Globe },
] as const;

export default function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
  return (
    <div className="min-h-screen bg-bg-light text-text-main p-6 md:p-12 lg:p-24 flex flex-col items-center">
      <div
        className="animate-rise max-w-3xl w-full bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100"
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
            dados pessoais de clientes, dependentes de planos funerários, visitantes do site e usuários do aplicativo
            Fênix Cliente, em conformidade com a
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
                Para viabilizar a contratação e a prestação dos planos Fênix e Ametista, coletamos dados do titular do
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
                <li>Registros de conversas mantidas pelo WhatsApp para fins de atendimento e suporte;</li>
                <li>
                  Pedido de proposta feito pelo formulário deste site: nome, telefone, e-mail e o que você preencher
                  (cidade, plano de interesse, número de dependentes e mensagem). O pedido fica no nosso sistema de
                  atendimento (CRM), junto com a data, o texto que você aceitou e a página de origem do pedido, para a
                  equipe retornar o contato.
                </li>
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
                <li><span className="font-semibold text-text-main">Execução de contrato:</span> dados necessários para formalizar e administrar a adesão aos planos Fênix e Ametista;</li>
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
                a clientes. Caso deseje solicitar a exclusão do histórico dessas conversas, veja a seção 9 abaixo ou
                acesse nossa página de{' '}
                <a href="/exclusao" className="text-primary underline underline-offset-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1">
                  Exclusão de Dados
                </a>.
              </p>
            </article>

            <article id="aplicativo" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Smartphone size={20} className="text-primary" aria-hidden="true" />
                8. Aplicativo Fênix Cliente
              </h2>
              <p className="mb-3">
                O <span className="font-semibold text-text-main">Fênix Cliente</span> é o aplicativo para Android da
                Fênix Funerária que permite ao titular ou dependente de um plano consultar o próprio contrato pelo
                celular. Esta seção descreve, de forma específica, o tratamento de dados realizado por meio dele.
                Tudo o que não estiver dito aqui segue as demais seções desta política.
              </p>

              <h3 className="font-semibold text-text-main mt-5 mb-2">8.1. Quem pode usar e como o acesso é criado</h3>
              <p className="mb-3">
                A conta de acesso é pessoal e pertence ao titular ou a um dependente já cadastrado no plano. No
                primeiro acesso, o aplicativo pede apenas o CPF; em seguida, como segundo fator de verificação,
                solicita o e-mail e os 4 últimos dígitos do celular cadastrados no plano. A senha é criada pelo
                próprio usuário por meio de um link enviado ao seu e-mail. A partir daí, o login é feito com CPF e
                senha.
              </p>

              <h3 className="font-semibold text-text-main mt-5 mb-2">8.2. Dados tratados pelo aplicativo</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><span className="font-semibold text-text-main">Identificação e contato:</span> CPF, nome, e-mail e telefone/celular;</li>
                <li><span className="font-semibold text-text-main">Dados do contrato:</span> plano contratado, número do contrato, parcelas e histórico de pagamentos;</li>
                <li><span className="font-semibold text-text-main">Beneficiários/dependentes:</span> nome, parentesco e CPF exibido de forma mascarada;</li>
                <li><span className="font-semibold text-text-main">Identificador do aparelho:</span> um código aleatório gerado pelo próprio aplicativo na instalação, sem relação com o número de série ou com identificadores de publicidade do celular;</li>
                <li><span className="font-semibold text-text-main">Registros de acesso:</span> endereço IP, identificação do navegador/aparelho (user-agent) e data/hora de cada login;</li>
                <li><span className="font-semibold text-text-main">Preferências locais:</span> tema (claro/escuro) e opções de notificação, guardadas apenas no aparelho.</li>
              </ul>

              <h3 className="font-semibold text-text-main mt-5 mb-2">8.3. Para que usamos esses dados</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Confirmar que quem está acessando é o titular ou dependente do plano (CPF, e-mail, celular e senha);</li>
                <li>Exibir o contrato, os beneficiários e a situação das parcelas para consulta;</li>
                <li>Proteger a conta contra acessos indevidos e fraudes, por meio do identificador do aparelho e dos registros de acesso;</li>
                <li>Lembrar as preferências de exibição escolhidas por você no aparelho.</li>
              </ul>
              <p className="mt-3">
                O aplicativo é um canal de <span className="font-semibold text-text-main">consulta</span>: não há
                pagamento dentro dele. As mensalidades continuam sendo pagas diretamente com a unidade da Fênix
                Funerária.
              </p>

              <h3 className="font-semibold text-text-main mt-5 mb-2">8.4. Base legal</h3>
              <p className="mb-3">
                Os dados de identificação, de contato e do contrato são tratados para a{' '}
                <span className="font-semibold text-text-main">execução do contrato</span> do plano funerário (art. 7º,
                V, da LGPD). O identificador do aparelho e os registros de acesso são tratados com base no{' '}
                <span className="font-semibold text-text-main">legítimo interesse</span> em garantir a segurança da
                conta e prevenir fraudes (art. 7º, IX, da LGPD), além do dever de guarda de registros de acesso
                previsto no Marco Civil da Internet (Lei n.º 12.965/2014, art. 15).
              </p>

              <h3 className="font-semibold text-text-main mt-5 mb-2">8.5. Armazenamento no aparelho e transmissão</h3>
              <p className="mb-3">
                No celular ficam guardados apenas a sessão de login, o identificador do aparelho e as preferências
                locais (tema e notificações). Os dados do contrato são consultados nos servidores da Fênix
                Funerária a cada acesso. Toda a comunicação entre o aplicativo e nossos servidores é feita
                exclusivamente por conexão criptografada (HTTPS).
              </p>

              <h3 className="font-semibold text-text-main mt-5 mb-2">8.6. O que o aplicativo NÃO coleta</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Localização geográfica;</li>
                <li>Câmera, fotos, microfone ou arquivos do aparelho;</li>
                <li>Lista de contatos, agenda ou mensagens;</li>
                <li>Identificadores de publicidade ou dados para exibição de anúncios;</li>
                <li>Dados enviados a ferramentas de terceiros de rastreamento ou análise de comportamento (o aplicativo não incorpora esse tipo de SDK).</li>
              </ul>
              <p className="mt-3">
                Os dados do aplicativo não são vendidos nem compartilhados com terceiros para fins de marketing. O
                compartilhamento se limita às hipóteses da seção 4 desta política.
              </p>

              <h3 className="font-semibold text-text-main mt-5 mb-2">8.7. Retenção</h3>
              <p className="mb-3">
                Os dados de acesso ao aplicativo (login, e-mail de acesso e sessões) são mantidos enquanto a conta
                existir. Os registros de acesso (IP, user-agent, data/hora) são guardados pelo prazo mínimo de 6
                meses previsto no Marco Civil da Internet e depois eliminados. Os dados do contrato, dos pagamentos e
                dos beneficiários seguem os prazos da seção 5, pois pertencem ao plano e não à conta do aplicativo.
              </p>

              <h3 className="font-semibold text-text-main mt-5 mb-2">8.8. Como excluir a conta do aplicativo</h3>
              <p className="mb-3">
                Dentro do aplicativo, acesse <span className="font-semibold text-text-main">Perfil → «Excluir minha
                conta do aplicativo»</span> e confirme com a sua senha. Isso apaga o seu acesso (login, e-mail de
                acesso e sessões ativas). O contrato, os pagamentos e os beneficiários permanecem nos sistemas da
                Fênix Funerária por obrigação contratual, fiscal e regulatória (art. 7º, II e X, e art. 16 da LGPD),
                e você pode recriar o acesso a qualquer momento pelo «Primeiro acesso». Quem não consegue entrar no
                aplicativo pode pedir a exclusão do acesso pela nossa página de{' '}
                <a href="/exclusao" className="text-primary underline underline-offset-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1">
                  Exclusão de Dados
                </a>.
              </p>

              <h3 className="font-semibold text-text-main mt-5 mb-2">8.9. Contato</h3>
              <p>
                Dúvidas sobre o tratamento de dados no aplicativo podem ser enviadas pelo telefone/WhatsApp{' '}
                <span className="font-semibold text-text-main">(62) 3283-0202</span> ou em qualquer uma de nossas
                unidades (Aparecida de Goiânia, Catalão e Ipameri).
              </p>
            </article>

            <article id="direitos" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <KeyRound size={20} className="text-primary" aria-hidden="true" />
                9. Seus direitos e como exercê-los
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

            <article id="cookies" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Globe size={20} className="text-primary" aria-hidden="true" />
                10. Cookies e medição do site
              </h2>
              <p className="mb-3">
                Este site funciona só com o que é essencial. Para entender quais páginas ajudam as famílias e para medir
                os nossos anúncios, podemos usar duas ferramentas de terceiros e um registro próprio, <strong>somente se você aceitar</strong> no aviso de cookies:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Google Analytics (Google): páginas visitadas, tempo de visita e de onde veio o acesso, em dados estatísticos;</li>
                <li>Meta Pixel (Meta): mede se um anúncio nosso levou a um pedido de proposta ou a uma conversa no WhatsApp;</li>
                <li>
                  Registro próprio, no sistema da Fênix: anotamos as páginas vistas e os cliques em WhatsApp, telefone e mapa,
                  com a unidade, o plano de interesse e de onde veio o acesso. Não guardamos o seu IP, o modelo do aparelho nem
                  qualquer dado que identifique você; cada visita recebe um código sorteado no navegador que vale só até você
                  fechar a aba. Usamos apenas em relatórios internos e não compartilhamos.
                </li>
              </ul>
              <p className="mt-3">
                Enquanto você não aceitar, nenhuma delas é carregada nem o registro próprio é feito. Recusando, o site funciona do mesmo jeito. Guardamos no
                seu aparelho apenas a sua escolha (data, aceitar ou recusar e a versão do aviso). Você pode mudar de ideia a
                qualquer momento em «Preferências de cookies», no rodapé do site.
              </p>
            </article>
          </div>
        </main>

        <footer className="mt-12 pt-8 border-t border-gray-100">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs text-text-soft">
            <span>
              Última atualização: <time dateTime="2026-12-16">16 de dezembro de 2026</time>
            </span>
            <span className="font-bold text-primary">Fênix Funerária</span>
          </div>
          <p className="mt-6 text-xs text-text-soft border-t border-dashed border-gray-200 pt-4">
            Este texto foi elaborado como referência inicial e deve ser revisado por um advogado antes de sua
            publicação oficial, para validação final quanto à conformidade com a LGPD e demais normas aplicáveis.
          </p>
        </footer>
      </div>

      <p className="mt-8 text-xs text-text-soft uppercase tracking-widest text-center">
        Dignidade e Respeito em Todos os Momentos
      </p>
    </div>
  );
}
