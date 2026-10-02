import React from 'react';
import type { RouteMeta } from '../seo';
import PageShell, { Prose } from '../layout/PageShell';
import { faqJsonLd, ORGANIZATION_ID, WEBSITE_ID, type JsonLd } from '../jsonld';
import { SITE_URL } from '../data/site';
import { H2, LinkList, PageFaq, PlantaoBlock } from '../components/servicos/blocks';
import { UNIT_PATHS, type FaqItem } from '../components/servicos/schema';

const PATH = '/o-que-fazer-quando-alguem-falece';
const CONTEXTO = 'urgencia';
const WHATSAPP_MESSAGE = 'Olá. Um familiar faleceu e preciso de orientação da Fênix Funerária.';

export const route: RouteMeta = {
  title: 'O que fazer quando alguém falece | Fênix Funerária',
  description:
    'O que fazer quando alguém morre em casa, no hospital ou por acidente: para quem ligar, Declaração de Óbito, documentos e cartório. Plantão 24 horas.',
  breadcrumb: 'O que fazer quando alguém falece',
  sitemap: { priority: 0.9, changefreq: 'monthly' },
  lastmod: '2026-10-02',
};

/* ========== PASSO A PASSO ==========
   Fonte única do texto visível e do JSON-LD HowTo: o que está aqui é exatamente
   o que aparece na tela. Orientação geral, sem prazo legal — as pendências de
   cada cidade estão em content/confirmar/servicos.md. */

interface Step {
  name: string;
  text: string;
}

interface Scenario {
  id: string;
  title: string;
  steps: Step[];
}

const SCENARIOS: Scenario[] = [
  {
    id: 'em-casa',
    title: 'Quando alguém morre em casa',
    steps: [
      {
        name: 'Respire e chame alguém para ficar com você.',
        text: 'Um parente, um vizinho, um amigo. Ninguém precisa passar por isso sozinho.',
      },
      {
        name: 'Na dúvida, ligue 192.',
        text: 'Se você não tem certeza de que a pessoa faleceu, ligue para o SAMU, no 192. A equipe orienta por telefone.',
      },
      {
        name: 'Avise o médico que acompanhava a pessoa.',
        text: 'Se ela estava doente e tinha acompanhamento, procure esse médico ou o serviço de saúde que a atendia. É o médico que constata o óbito e emite a Declaração de Óbito.',
      },
      {
        name: 'Sem médico disponível, ligue 192.',
        text: 'Explique a situação ao SAMU. O serviço de saúde informa quem fará a constatação do óbito na sua cidade.',
      },
      {
        name: 'Ligue para o plantão da Fênix.',
        text: 'Você pode ligar antes mesmo de a Declaração de Óbito ficar pronta, para receber orientação. A remoção é feita depois que o médico constata o óbito e emite a declaração.',
      },
    ],
  },
  {
    id: 'no-hospital',
    title: 'Quando o falecimento acontece no hospital',
    steps: [
      {
        name: 'Fale com a equipe do hospital.',
        text: 'O médico responsável constata o óbito e emite a Declaração de Óbito, que é entregue à família. Pergunte como funciona a liberação naquele hospital.',
      },
      {
        name: 'Avise que a família tem plano funerário.',
        text: 'Se vocês têm plano com a Fênix, diga isso à equipe do hospital. Ligue para o plantão do plano antes de contratar qualquer serviço.',
      },
      {
        name: 'Ligue para o plantão da Fênix.',
        text: 'Tenha em mãos o nome completo ou o CPF do titular e os dados da pessoa falecida. A equipe combina a remoção, orienta sobre os documentos e agenda o velório.',
      },
    ],
  },
  {
    id: 'acidente',
    title: 'Em caso de acidente ou causa desconhecida',
    steps: [
      {
        name: 'Ligue 190.',
        text: 'Em acidente, suspeita de violência ou quando ninguém sabe a causa, chame a polícia, no 190. Se houver alguém ferido, ligue também para o SAMU, no 192.',
      },
      {
        name: 'Não mexa em nada.',
        text: 'Não mexa no corpo, não limpe o local e não guarde objetos até a chegada das autoridades. Isso protege a própria família e evita atrasos depois.',
      },
      {
        name: 'Aguarde o exame e a liberação.',
        text: 'Nesses casos, o corpo passa por exame em um serviço oficial, como o Instituto Médico Legal (IML), que emite a Declaração de Óbito. O horário da liberação não depende da família nem da funerária.',
      },
      {
        name: 'Ligue para o plantão da Fênix enquanto espera.',
        text: 'A equipe orienta a família e deixa o atendimento encaminhado para o momento da liberação.',
      },
    ],
  },
];

const NEXT_STEPS: Scenario = {
  id: 'documentos',
  title: 'Documentos e registro do óbito no cartório',
  steps: [
    {
      name: 'Separe os documentos.',
      text: 'Em geral: um documento com foto e o CPF da pessoa falecida, a Declaração de Óbito emitida pelo médico e um documento de quem vai acompanhar o atendimento. Se tiver, leve também o cartão do plano e a certidão de nascimento ou de casamento.',
    },
    {
      name: 'Registre o óbito no cartório.',
      text: 'Com a Declaração de Óbito, o registro é feito no Cartório de Registro Civil, que emite a certidão de óbito. Prazos e exigências podem variar: confirme no cartório da sua cidade. A equipe da Fênix orienta e cuida da documentação necessária.',
    },
    {
      name: 'Combine o velório e o sepultamento.',
      text: 'A equipe agenda o velório com a família: local, horário e cerimônia. Se o sepultamento for em outra cidade, avise logo, porque o translado muda o planejamento.',
    },
  ],
};

const FAQ: FaqItem[] = [
  {
    question: 'Posso ligar para a funerária antes de o médico chegar?',
    answer:
      'Pode. A equipe orienta a família por telefone e deixa o atendimento encaminhado. A remoção acontece depois que o médico constata o óbito e emite a Declaração de Óbito.',
  },
  {
    question: 'O falecimento foi de madrugada ou no fim de semana. Tem atendimento?',
    answer:
      'Sim. O plantão da Fênix atende 24 horas por dia, todos os dias do ano, em Aparecida de Goiânia, Catalão e Ipameri. Os três telefones estão no topo desta página.',
  },
  {
    question: 'Não encontro o cartão do plano. E agora?',
    answer:
      'Ligue assim mesmo. Com o nome completo ou o CPF do titular, a equipe localiza o contrato, confirma os dados e orienta os próximos passos.',
  },
  {
    question: 'Não acho todos os documentos da pessoa falecida. O que faço?',
    answer:
      'Não se desespere. Avise a equipe da Fênix e o cartório sobre o que está faltando: eles orientam como proceder nesses casos.',
  },
  {
    question: 'O falecimento foi em outra cidade. A Fênix atende?',
    answer:
      'Ligue para o plantão assim que possível. A equipe orienta os primeiros passos na cidade onde a família está. O translado do plano é de até 280 km no Plano Fênix e vale para todo o estado de Goiás e Brasília no Plano Ônix. Fora dessa área, a equipe informa as condições na mesma ligação.',
  },
];

const howToJsonLd: JsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  '@id': `${SITE_URL}${PATH}#howto`,
  name: 'O que fazer quando alguém falece',
  description:
    'Passo a passo para a família quando alguém falece em casa, no hospital ou por acidente: para quem ligar, quem emite a Declaração de Óbito, quais documentos separar e como registrar o óbito no cartório.',
  inLanguage: 'pt-BR',
  url: `${SITE_URL}${PATH}`,
  isPartOf: { '@id': WEBSITE_ID },
  publisher: { '@id': ORGANIZATION_ID },
  step: [...SCENARIOS, NEXT_STEPS].map((scenario) => ({
    '@type': 'HowToSection',
    name: scenario.title,
    itemListElement: scenario.steps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: step.name,
      text: step.text,
      url: `${SITE_URL}${PATH}#${scenario.id}`,
    })),
  })),
};

export const jsonLd = [howToJsonLd, faqJsonLd(FAQ, PATH)];

/* ========== PEÇAS DA PÁGINA ========== */

/** Transforma "192" e "190" em links de ligação, sem mudar o texto. */
function withEmergencyLinks(text: string): React.ReactNode[] {
  return text.split(/\b(19[02])\b/).map((part, i) =>
    part === '192' || part === '190' ? (
      <a key={i} href={`tel:${part}`} className="font-bold text-primary underline underline-offset-4 tabular">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="mt-4 space-y-3">
      {steps.map((step, i) => (
        <li key={step.name} className="flex gap-4 rounded-2xl bg-white border border-gray-100 shadow-premium p-4 sm:p-5">
          <span
            aria-hidden="true"
            className="shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-primary text-white font-bold tabular"
          >
            {i + 1}
          </span>
          <div className="min-w-0">
            <p className="font-bold text-text-main leading-snug">
              <span className="sr-only">Passo {i + 1}: </span>
              {withEmergencyLinks(step.name)}
            </p>
            <p className="mt-1 text-text-main/80 leading-relaxed">{withEmergencyLinks(step.text)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function GuiaDeUrgencia() {
  return (
    <PageShell eyebrow="Guia" title="O que fazer quando alguém falece" width="prose" cta={false}>
      <div className="space-y-12">
        <PlantaoBlock
          id="ajuda-agora"
          title="Precisa de ajuda agora?"
          text="Ligue para o plantão 24 horas da unidade mais próxima. Uma pessoa da equipe atende e orienta a família em cada passo."
          whatsappMessage={WHATSAPP_MESSAGE}
          contexto={CONTEXTO}
          note="Em urgência, prefira a ligação. Qualquer familiar ou pessoa próxima pode ligar."
        />

        <section aria-labelledby="passo-a-passo">
          <h2 id="passo-a-passo" className={H2}>O que fazer quando alguém falece: passo a passo</h2>
          <p className="mt-3 text-text-main/80 leading-relaxed">
            Sentimos muito pela sua perda. Este guia mostra o que fazer quando alguém morre em casa, no hospital
            ou por acidente, na ordem certa. Vá direto à situação da sua família:
          </p>
          <ul className="mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-2">
            {SCENARIOS.map((scenario) => (
              <li key={scenario.id}>
                <a
                  href={`#${scenario.id}`}
                  className="flex items-center min-h-[48px] px-4 rounded-2xl bg-white border border-primary/20 font-bold text-primary hover:bg-primary/5 transition-colors"
                >
                  {scenario.title}
                </a>
              </li>
            ))}
          </ul>

          {SCENARIOS.map((scenario) => (
            <div key={scenario.id} className="mt-10">
              <h3 id={scenario.id} className="font-serif text-xl sm:text-2xl text-text-main scroll-mt-28">
                {scenario.title}
              </h3>
              <StepList steps={scenario.steps} />
            </div>
          ))}

          <p className="mt-6 rounded-2xl bg-primary/5 border border-primary/10 p-4 text-text-main/80 leading-relaxed">
            Estas são orientações gerais. O caminho pode mudar de uma cidade para outra: confirme sempre no
            hospital, no serviço de saúde ou no cartório da sua cidade.
          </p>
        </section>

        <section aria-labelledby={NEXT_STEPS.id}>
          <h2 id={NEXT_STEPS.id} className={`${H2} scroll-mt-28`}>{NEXT_STEPS.title}</h2>
          <p className="mt-3 text-text-main/80 leading-relaxed">
            Depois que o médico emite a Declaração de Óbito, vêm os documentos e o registro. É assim que se
            registra o óbito e se tira a certidão:
          </p>
          <StepList steps={NEXT_STEPS.steps} />
          <p className="mt-4 text-text-main/80 leading-relaxed">
            O cartório pode pedir outros documentos, conforme o caso. Ao ligar para o plantão, a equipe informa
            exatamente o que levar.
          </p>
        </section>

        <Prose>
          <h2>O que a funerária faz por você</h2>
          <p>A partir da sua ligação, a equipe da Fênix assume a parte prática:</p>
          <ul>
            <li>orienta a família por telefone, em cada passo;</li>
            <li>providencia a remoção do corpo;</li>
            <li>cuida da documentação necessária, incluindo a certidão de óbito;</li>
            <li>prepara a urna e a ornamentação e agenda o velório;</li>
            <li>organiza o cortejo e, se for preciso, o translado para outra cidade, dentro da cobertura do plano.</li>
          </ul>
          <p>A Fênix atende famílias de todas as religiões, e cada rito de despedida é respeitado.</p>

          <h2>Quem pode acionar o plano</h2>
          <p>
            Qualquer familiar ou pessoa próxima pode ligar para o plantão e avisar do falecimento. Para agilizar,
            tenha em mãos o nome completo ou o CPF do titular e, se possível, o cartão do plano. A equipe
            localiza o contrato e orienta os próximos passos.
          </p>
          <p>
            A família não tem plano? Ligue mesmo assim. A equipe ouve a situação, explica o que pode ser feito e
            informa as condições com clareza, antes de qualquer decisão.
          </p>
        </Prose>

        <PageFaq
          id="guia-perguntas"
          title="Dúvidas comuns nessa hora"
          items={FAQ}
          more={{ label: 'Ver todas as perguntas sobre o momento do falecimento', href: '/perguntas-frequentes#o-que-fazer-no-falecimento' }}
        />

        <LinkList
          id="guia-links"
          title="Leia com calma, quando puder"
          links={[
            { label: 'O que fazer quando alguém falece em casa', hint: 'O guia completo, com o que fazer enquanto espera o médico', href: '/blog/o-que-fazer-quando-alguem-falece-em-casa' },
            { label: 'Declaração e certidão de óbito em Aparecida de Goiânia', hint: 'Como tirar cada documento', href: '/blog/declaracao-e-certidao-de-obito-aparecida-de-goiania' },
            { label: 'Unidade de Aparecida de Goiânia', hint: 'Matriz', href: UNIT_PATHS.aparecida },
            { label: 'Unidade de Catalão', href: UNIT_PATHS.catalao },
            { label: 'Unidade de Ipameri', href: UNIT_PATHS.ipameri },
            { label: 'Perguntas frequentes', href: '/perguntas-frequentes' },
          ]}
        />

        <PlantaoBlock
          id="plantao-fim"
          title="Plantão funerário 24 horas: ligue agora"
          text="Se ainda não ligou, ligue. A equipe cuida do restante com a família."
          whatsappMessage={WHATSAPP_MESSAGE}
          contexto={CONTEXTO}
        />

        <p className="text-sm text-text-soft leading-relaxed">
          Para o futuro: o plano funerário evita que a família precise resolver custos e burocracia em um momento
          de dor.{' '}
          <a href="/planos" className="font-bold text-primary underline underline-offset-4">Conheça os planos da Fênix</a>.
        </p>
      </div>
    </PageShell>
  );
}
