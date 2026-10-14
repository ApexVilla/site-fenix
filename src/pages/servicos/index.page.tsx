import { ArrowRight } from 'lucide-react';
import type { RouteMeta } from '../../seo';
import PageShell, { Prose } from '../../layout/PageShell';
import { faqJsonLd, ORGANIZATION_ID, type JsonLd } from '../../jsonld';
import { SITE_URL } from '../../data/site';
import { H2, LinkList, PageFaq, PlantaoBlock, TEXT_LINK } from '../../components/servicos/blocks';
import { UNIT_PATHS, type FaqItem } from '../../components/servicos/schema';

const PATH = '/servicos';

export const route: RouteMeta = {
  title: 'Serviços funerários em Goiás | Fênix Funerária',
  description:
    'Serviços funerários em Goiás: translado, tanatopraxia, sala de velório, urna e flores. Veja o que cada plano da Fênix inclui. Plantão 24 horas.',
  breadcrumb: 'Serviços',
  lastmod: '2026-10-02',
};

const SERVICES = [
  {
    name: 'Translado funerário',
    href: '/servicos/translado-funerario',
    text: 'O transporte entre cidades, quando o falecimento acontece em um lugar e a despedida será em outro.',
    plan: 'Até 280 km no Plano Fênix · até 380 km no Plano Ametista',
  },
  {
    name: 'Tanatopraxia',
    href: '/servicos/tanatopraxia',
    text: 'A preparação do corpo para o velório, que conserva e cuida da aparência.',
    plan: 'Incluída no Plano Ametista',
  },
  {
    name: 'Sala de velório',
    href: '/servicos/sala-de-velorio',
    text: 'O espaço da despedida em Aparecida de Goiânia/Goiânia, com urna, flores, velas e paramentos.',
    plan: 'Incluída nos planos Fênix e Ametista',
  },
] as const;

const FAQ: FaqItem[] = [
  {
    question: 'Preciso escolher cada serviço na hora do falecimento?',
    answer:
      'Quem tem plano não precisa negociar item por item naquele momento: os serviços já estão definidos no contrato. A equipe combina com a família apenas o que é da despedida, como local, horário e cerimônia.',
  },
  {
    question: 'Como sei quais serviços o meu plano inclui?',
    answer:
      'A lista de itens de cada plano está nas páginas do Plano Fênix e do Plano Ametista e no seu contrato. Se preferir, ligue para a unidade: a equipe localiza o plano pelo nome completo ou CPF do titular e confirma o que vale para a sua família.',
  },
  {
    question: 'Os serviços podem ser acionados de madrugada, no fim de semana ou no feriado?',
    answer:
      'Sim. O plantão da Fênix atende 24 horas por dia, todos os dias do ano, nas unidades de Aparecida de Goiânia, Catalão e Ipameri.',
  },
];

const itemListJsonLd: JsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${SITE_URL}${PATH}#servicos`,
  name: 'Serviços funerários da Fênix Funerária',
  itemListElement: SERVICES.map((service, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      '@id': `${SITE_URL}${service.href}#service`,
      name: service.name,
      description: service.text,
      url: `${SITE_URL}${service.href}`,
      provider: { '@id': ORGANIZATION_ID },
      areaServed: { '@type': 'State', name: 'Goiás' },
    },
  })),
};

export const jsonLd = [itemListJsonLd, faqJsonLd(FAQ, PATH)];

export default function Servicos() {
  return (
    <PageShell
      eyebrow="Serviços"
      title="Serviços funerários em Goiás"
      lead="Conheça os serviços funerários da Fênix em Goiás e veja em qual plano cada um está incluído. Na hora em que a família precisa, uma ligação para o plantão 24 horas resolve."
      width="prose"
      cta={{
        title: 'Ficou com alguma dúvida?',
        text: 'Nossa equipe explica cada serviço com calma, por telefone ou WhatsApp, e ajuda a escolher o plano que faz sentido para a sua família.',
        whatsappMessage: 'Olá, gostaria de informações sobre os serviços funerários da Fênix.',
      }}
    >
      <div className="space-y-12">
        <section aria-labelledby="servicos-lista">
          <h2 id="servicos-lista" className={H2}>Nossos serviços funerários</h2>
          <ul className="mt-5 space-y-4">
            {SERVICES.map((service) => (
              <li key={service.href} className="rounded-3xl bg-white border border-gray-100 shadow-premium p-6">
                <h3 className="font-serif text-xl text-text-main">{service.name}</h3>
                <p className="mt-2 text-text-main/80 leading-relaxed">{service.text}</p>
                <p className="mt-2 text-sm font-bold text-primary">{service.plan}</p>
                <a href={service.href} className={`mt-2 inline-flex items-center gap-2 min-h-[48px] ${TEXT_LINK}`}>
                  Saiba mais<span className="sr-only"> sobre {service.name.toLowerCase()}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <Prose>
          <h2>O que os dois planos incluem</h2>
          <p>
            Os planos Fênix e Ametista cobrem o serviço funerário do começo ao fim. Nos dois, a família conta com:
          </p>
          <ul>
            <li>remoção do corpo e cortejo;</li>
            <li>urna funerária (caixão);</li>
            <li>flores ornamentais, velas, castiçais, suporte e paramentos;</li>
            <li>sala de velório em Aparecida de Goiânia/Goiânia;</li>
            <li>translado, com a distância definida em cada plano;</li>
            <li>orientação com a documentação, incluindo a certidão de óbito.</li>
          </ul>
          <p>
            O <a href="/planos/plano-ametista">Plano Ametista</a> acrescenta tanatopraxia, terno masculino ou roupa
            feminina, coroa de flores e kit lanche, e amplia o translado para até 380 km rodados. No{' '}
            <a href="/planos/plano-fenix">Plano Fênix</a>, o translado é de até 280 km. Compare os dois no{' '}
            <a href="/planos/comparativo">comparativo dos planos</a>.
          </p>
          <p>
            A cobertura funerária tem carência de 90 dias. Por isso, o plano é contratado com antecedência.
          </p>

          <h2>Um falecimento acabou de acontecer?</h2>
          <p>
            Ligue para o plantão agora. Se quiser entender os primeiros passos, o guia{' '}
            <a href="/o-que-fazer-quando-alguem-falece">o que fazer quando alguém falece</a> mostra, em ordem,
            para quem ligar e quais documentos separar.
          </p>
        </Prose>

        <PlantaoBlock
          id="servicos-acionar"
          title="Como acionar: plantão 24 horas"
          text="Qualquer familiar pode ligar. Tenha em mãos o nome completo ou o CPF do titular do plano."
          whatsappMessage="Olá, gostaria de informações sobre os serviços funerários da Fênix."
          contexto="servicos"
          note="Em caso de falecimento, prefira a ligação."
        />

        <PageFaq
          id="servicos-perguntas"
          title="Perguntas sobre os serviços"
          items={FAQ}
          more={{ label: 'O que está incluído no plano funerário', href: '/perguntas-frequentes#o-que-esta-incluido' }}
        />

        <LinkList
          id="servicos-links"
          title="Unidades e conteúdos"
          links={[
            { label: 'Unidade de Aparecida de Goiânia', hint: 'Matriz', href: UNIT_PATHS.aparecida },
            { label: 'Unidade de Catalão', href: UNIT_PATHS.catalao },
            { label: 'Unidade de Ipameri', href: UNIT_PATHS.ipameri },
            { label: 'Planos funerários', hint: 'Plano Fênix e Plano Ametista', href: '/planos' },
            { label: 'Blog da Fênix', hint: 'Guias sobre velório, documentos e luto', href: '/blog' },
          ]}
        />
      </div>
    </PageShell>
  );
}
