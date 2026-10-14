import type { RouteMeta } from '../../seo';
import PageShell, { Prose } from '../../layout/PageShell';
import { faqJsonLd } from '../../jsonld';
import { H2, LinkList, PageFaq, PlanCards, PlantaoBlock, TEXT_LINK } from '../../components/servicos/blocks';
import { serviceJsonLd, UNIT_PATHS, type FaqItem } from '../../components/servicos/schema';

const PATH = '/servicos/tanatopraxia';

export const route: RouteMeta = {
  title: 'Tanatopraxia em Aparecida de Goiânia | Fênix Funerária',
  description:
    'Tanatopraxia em Aparecida de Goiânia e região: a preparação do corpo para o velório, incluída no Plano Ametista da Fênix. Plantão 24 horas para orientar.',
  breadcrumb: 'Tanatopraxia',
  parents: [{ name: 'Serviços', path: '/servicos' }],
  lastmod: '2026-10-02',
};

const FAQ: FaqItem[] = [
  {
    question: 'A família é avisada antes da tanatopraxia?',
    answer:
      'Sim. A equipe explica o que será feito e por que a preparação está sendo indicada. Se a família tiver dúvida ou preferir que o corpo não passe pelo procedimento, por convicção religiosa ou outro motivo, basta dizer no primeiro contato com o plantão.',
  },
  {
    question: 'Podemos escolher a roupa e pedir cuidados com a aparência?',
    answer:
      'Sim. Se a família quiser vestir a pessoa com uma roupa de que ela gostava, avise a equipe no primeiro contato: ela orienta como proceder e o momento certo de entregar a peça. Pedidos sobre o cabelo ou um objeto de fé também podem ser combinados.\n\nNo Plano Ametista, o terno masculino ou a roupa feminina já estão incluídos.',
  },
  {
    question: 'A tanatopraxia atrasa o início do velório?',
    answer:
      'O tempo da preparação varia de caso para caso. Por isso, combine com a equipe o horário em que tudo estará pronto antes de avisar parentes e amigos sobre o início do velório.',
  },
  {
    question: 'Com a preparação, o velório pode ser com a urna aberta?',
    answer:
      'Essa é uma avaliação feita caso a caso pela equipe e sempre explicada à família. A preparação do corpo existe justamente para que a despedida aconteça com tranquilidade.',
  },
];

export const jsonLd = [
  serviceJsonLd({
    path: PATH,
    name: 'Tanatopraxia (preparação do corpo para o velório)',
    serviceType: 'Tanatopraxia',
    description:
      'Preparação do corpo para o velório: higienização, conservação temporária e cuidado com a aparência. Incluída no Plano Ametista da Fênix Funerária.',
  }),
  faqJsonLd(FAQ, PATH),
];

export default function Tanatopraxia() {
  return (
    <PageShell
      eyebrow="Serviços"
      title="Tanatopraxia em Aparecida de Goiânia e região"
      lead="A tanatopraxia é a preparação do corpo para o velório. Para as famílias de Aparecida de Goiânia e das demais cidades atendidas pela Fênix, ela traz mais tranquilidade na hora da despedida."
      width="prose"
      cta={{
        title: 'Quer a tanatopraxia incluída no plano?',
        text: 'O Plano Ametista inclui a preparação do corpo, a roupa e a coroa de flores. Fale com a equipe e tire as suas dúvidas sem compromisso.',
        whatsappMessage: 'Olá, gostaria de informações sobre o Plano Ametista, que inclui a tanatopraxia.',
      }}
    >
      <div className="space-y-12">
        <Prose>
          <h2>O que é tanatopraxia</h2>
          <p>
            Tanatopraxia é um conjunto de cuidados de higienização e conservação temporária do corpo depois do
            falecimento. O procedimento conserva e cuida da aparência, para que a pessoa fique com a expressão
            serena durante o velório.
          </p>
          <p>
            No dia a dia, muita gente chama esse cuidado de <strong>embalsamamento</strong> ou de{' '}
            <strong>preparação do corpo</strong>. A conservação é temporária: foi pensada para o período do
            velório e do transporte.
          </p>

          <h2>Quando a tanatopraxia costuma ser indicada</h2>
          <ul>
            <li>
              <strong>Velório mais longo</strong>, quando a família espera parentes que vêm de outras cidades.
            </li>
            <li>
              <strong>Translado para outra cidade</strong>, em que há tempo de viagem antes da despedida.
            </li>
            <li>
              <strong>Dias de muito calor</strong>, comuns em Goiás em boa parte do ano.
            </li>
          </ul>
          <p>
            Não existe uma resposta única. A equipe avalia cada situação e explica à família o que é recomendado
            e por quê.
          </p>

          <h2>Como a Fênix cuida dessa etapa</h2>
          <p>
            A família não precisa acompanhar nem conhecer os detalhes técnicos. Tudo é feito com respeito e
            discrição. Em linhas gerais, o cuidado passa pela higienização, pela conservação e pela apresentação:
            a pessoa é vestida e preparada para o velório.
          </p>
          <p>
            A Fênix atende famílias de todas as religiões. Se a tradição da família pede outro tipo de cuidado,
            avise o plantão logo no primeiro contato, para que a despedida seja organizada de acordo.
          </p>
        </Prose>

        <section aria-labelledby="tanato-planos">
          <h2 id="tanato-planos" className={H2}>Em qual plano a tanatopraxia está incluída</h2>
          <p className="mt-3 mb-5 text-text-main/80 leading-relaxed">
            A tanatopraxia faz parte do Plano Ametista, junto com a roupa e a coroa de flores.
          </p>
          <PlanCards
            items={[
              {
                plan: 'ametista',
                included: true,
                label: 'Incluída',
                text: 'Preparação do corpo (tanatopraxia), terno masculino ou roupa feminina, coroa de flores e kit lanche, além do translado de até 380 km.',
              },
              {
                plan: 'fenix',
                included: false,
                label: 'Não está na lista de itens',
                text: 'Se a família precisar, o plantão informa se é possível contratar a preparação à parte e em quais condições.',
              },
            ]}
          />
          <p className="mt-5 text-text-main/80 leading-relaxed">
            Em dúvida entre os dois? Veja o{' '}
            <a href="/planos/comparativo" className={TEXT_LINK}>comparativo dos planos</a>.
          </p>
        </section>

        <PlantaoBlock
          id="tanato-acionar"
          title="Como acionar"
          text="Ligue para o plantão 24 horas da unidade mais próxima. A equipe localiza o plano pelo nome ou CPF do titular e explica os próximos passos."
          whatsappMessage="Olá, gostaria de informações sobre a tanatopraxia (preparação do corpo)."
          contexto="servico-tanatopraxia"
          note="Em caso de falecimento, prefira a ligação."
        />

        <PageFaq
          id="tanato-perguntas"
          title="Perguntas sobre a tanatopraxia"
          items={FAQ}
          more={{ label: 'O que é tanatopraxia e qual plano inclui', href: '/perguntas-frequentes#tanatopraxia' }}
        />

        <LinkList
          id="tanato-links"
          title="Para saber mais"
          links={[
            { label: 'O que é tanatopraxia e quando ela é necessária', hint: 'Artigo do blog, com perguntas para fazer à funerária', href: '/blog/o-que-e-tanatopraxia' },
            { label: 'Plano Ametista', hint: 'Inclui tanatopraxia, roupa e coroa de flores', href: '/planos/plano-ametista' },
            { label: 'Translado funerário', hint: 'Transporte entre cidades', href: '/servicos/translado-funerario' },
            { label: 'Unidade de Aparecida de Goiânia', href: UNIT_PATHS.aparecida },
            { label: 'Unidade de Catalão', href: UNIT_PATHS.catalao },
            { label: 'Unidade de Ipameri', href: UNIT_PATHS.ipameri },
            { label: 'Todos os serviços', href: '/servicos' },
          ]}
        />
      </div>
    </PageShell>
  );
}
