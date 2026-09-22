import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, ArrowLeft, Trash2, Phone, Info, FileX, ListOrdered, Clock, Smartphone } from 'lucide-react';
import { PHONE_E164 } from './seo';

interface DataDeletionProps {
  onBack: () => void;
}

export default function DataDeletion({ onBack }: DataDeletionProps) {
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
            <Trash2 size={32} aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-primary">Exclusão de Dados</h1>
            <p className="text-text-soft font-medium">Como solicitar a eliminação dos seus dados pessoais</p>
          </div>
        </header>

        <main>
          <div className="space-y-8 text-sm leading-relaxed text-text-soft max-w-prose">
            <article className="bg-bg-light p-6 rounded-2xl border border-gray-100">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Info size={20} className="text-primary" aria-hidden="true" />
                O que é o direito de eliminação
              </h2>
              <p>
                A Lei n.º 13.709/2018 (Lei Geral de Proteção de Dados — LGPD), no seu art. 18, inciso VI, garante a
                qualquer titular de dados pessoais o direito de solicitar a{' '}
                <span className="font-semibold text-text-main">eliminação dos dados tratados com base no
                consentimento</span>, exceto nas hipóteses de conservação previstas em lei. A Fênix Funerária
                disponibiliza este canal direto para que clientes, dependentes de planos, contatos do WhatsApp e
                usuários do aplicativo Fênix Cliente possam exercer esse direito de forma simples e objetiva.
              </p>
            </article>

            <article>
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <FileX size={20} className="text-primary" aria-hidden="true" />
                Quais dados podem ser excluídos
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Histórico de conversas mantidas pelo WhatsApp (Meta / WhatsApp Business);</li>
                <li>Dados de cadastro em nossos sistemas de atendimento (nome, telefone, e-mail);</li>
                <li>Registros de atendimento administrativo não vinculados a um contrato de plano em vigor;</li>
                <li>Conta de acesso ao aplicativo Fênix Cliente (login, e-mail de acesso e sessões) — veja a seção
                  específica abaixo.</li>
              </ul>
            </article>

            <article>
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <ListOrdered size={20} className="text-primary" aria-hidden="true" />
                Como solicitar a exclusão — passo a passo
              </h2>
              <ol className="space-y-4 mt-2">
                <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
                  <span aria-hidden="true" className="font-bold text-primary mt-0.5">1.</span>
                  <p>
                    Ligue para <span className="font-semibold text-text-main">(62) 3283-0202</span> (plantão 24
                    horas) ou compareça a uma de nossas unidades em Aparecida de Goiânia, Catalão ou Ipameri e
                    informe que deseja solicitar a exclusão dos seus dados pessoais, conforme a LGPD.
                  </p>
                </li>
                <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
                  <span aria-hidden="true" className="font-bold text-primary mt-0.5">2.</span>
                  <p>
                    Informe seu nome completo e o número de telefone (com DDD) utilizado no atendimento, para que
                    possamos localizar corretamente seu cadastro.
                  </p>
                </li>
                <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
                  <span aria-hidden="true" className="font-bold text-primary mt-0.5">3.</span>
                  <p>
                    Nossa equipe confirma o recebimento do pedido e, após verificar sua identidade, processa a
                    exclusão dos dados aplicáveis.
                  </p>
                </li>
              </ol>
            </article>

            <article id="aplicativo" className="scroll-mt-24">
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Smartphone size={20} className="text-primary" aria-hidden="true" />
                Conta do aplicativo Fênix Cliente
              </h2>
              <p className="mb-4">
                Se você usa o aplicativo <span className="font-semibold text-text-main">Fênix Cliente</span> (Android,
                disponível na Google Play), pode excluir a sua conta de acesso diretamente pelo aplicativo, sem
                precisar falar com a nossa equipe. Desenvolvedor: Fênix Funerária.
              </p>

              <h3 className="font-semibold text-text-main mb-2">Pelo próprio aplicativo</h3>
              <ol className="space-y-4 mt-2 mb-6">
                <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
                  <span aria-hidden="true" className="font-bold text-primary mt-0.5">1.</span>
                  <p>Abra o aplicativo Fênix Cliente e entre com o seu CPF e a sua senha.</p>
                </li>
                <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
                  <span aria-hidden="true" className="font-bold text-primary mt-0.5">2.</span>
                  <p>
                    Toque em <span className="font-semibold text-text-main">Perfil</span> e, em seguida, em{' '}
                    <span className="font-semibold text-text-main">«Excluir minha conta do aplicativo»</span>.
                  </p>
                </li>
                <li className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100">
                  <span aria-hidden="true" className="font-bold text-primary mt-0.5">3.</span>
                  <p>
                    Confirme a exclusão digitando a sua senha. A conta é apagada na hora e você é desconectado de
                    todos os aparelhos.
                  </p>
                </li>
              </ol>

              <h3 className="font-semibold text-text-main mb-2">Se você não consegue entrar no aplicativo</h3>
              <p className="mb-3">
                Caso tenha perdido a senha, trocado de e-mail ou não consiga mais acessar o aplicativo, peça a
                exclusão do acesso pelo WhatsApp/telefone{' '}
                <a
                  href={`https://wa.me/${PHONE_E164.replace('+', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline underline-offset-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                >
                  (62) 3283-0202
                </a>{' '}
                (plantão 24 horas) ou presencialmente em uma de nossas unidades (Aparecida de Goiânia, Catalão ou
                Ipameri). Informe o seu <span className="font-semibold text-text-main">CPF</span> e diga que deseja
                excluir a sua conta do <span className="font-semibold text-text-main">aplicativo Fênix
                Cliente</span>. Após confirmar a sua identidade, nossa equipe apaga o acesso e responde no prazo da
                seção «Prazo de resposta».
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                <div className="bg-white p-4 rounded-xl border border-gray-100">
                  <h4 className="font-semibold text-text-main mb-2">O que é apagado</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Seu login no aplicativo (CPF vinculado à conta e senha);</li>
                    <li>O e-mail de acesso cadastrado no aplicativo;</li>
                    <li>Todas as sessões ativas e o vínculo com o aparelho;</li>
                    <li>As preferências guardadas no aparelho (ao desinstalar o aplicativo).</li>
                  </ul>
                </div>
                <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
                  <h4 className="font-semibold text-primary mb-2">O que permanece e por quê</h4>
                  <p className="mb-2">
                    O contrato do plano, o histórico de pagamentos e os beneficiários cadastrados continuam nos
                    sistemas da Fênix Funerária, pois são necessários ao cumprimento do contrato e de obrigações
                    fiscais e regulatórias (art. 7º, II e X, e art. 16 da LGPD). Os registros de acesso (IP,
                    data/hora) são mantidos pelo prazo legal do Marco Civil da Internet e depois eliminados.
                  </p>
                  <p>
                    Como o plano não é cancelado, você pode recriar o acesso quando quiser pelo{' '}
                    <span className="font-semibold text-text-main">«Primeiro acesso»</span> do aplicativo.
                  </p>
                </div>
              </div>
            </article>

            <article>
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Clock size={20} className="text-primary" aria-hidden="true" />
                Prazo de resposta
              </h2>
              <p>
                Conforme o art. 19 da LGPD, sua solicitação será respondida em até{' '}
                <span className="font-semibold text-text-main">15 (quinze) dias</span>, contados da data do pedido,
                com a confirmação da exclusão ou a explicação sobre eventual impossibilidade, nos termos da seção
                abaixo.
              </p>
            </article>

            <article className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
              <h2 className="text-lg font-serif font-bold text-primary flex items-center gap-2 mb-3">
                <ShieldAlert size={18} aria-hidden="true" />
                Dados que podem ser retidos
              </h2>
              <p>
                A exclusão de dados de nossos canais digitais não afeta as informações necessárias ao cumprimento de
                obrigação legal ou regulatória (por exemplo, registros exigidos pela autorização do Ministério da
                Justiça sob o certificado n.º 07/001/98, ou obrigações fiscais e contábeis), nem os dados de
                titulares e dependentes vinculados a um contrato de plano funerário em vigor, indispensáveis à
                execução do serviço contratado. Esses dados são mantidos apenas pelo tempo e para os fins
                estritamente exigidos pela legislação, conforme detalhado em nossa{' '}
                <a href="/privacidad" className="text-primary underline underline-offset-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1">
                  Política de Privacidade
                </a>.
              </p>
            </article>

            <article>
              <h2 className="text-xl font-serif font-bold text-text-main flex items-center gap-2 mb-4">
                <Phone size={20} className="text-primary" aria-hidden="true" />
                Fale conosco
              </h2>
              <p>
                Dúvidas sobre esta página ou sobre o tratamento dos seus dados podem ser esclarecidas pelo telefone{' '}
                <span className="font-semibold text-text-main">(62) 3283-0202</span> (plantão 24 horas) ou
                presencialmente em qualquer uma das nossas unidades.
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
            publicação oficial, para validação final quanto à conformidade com a LGPD e demais normas aplicáveis.
          </p>
        </footer>
      </motion.div>
    </div>
  );
}
