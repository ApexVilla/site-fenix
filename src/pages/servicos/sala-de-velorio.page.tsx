import type { RouteMeta } from '../../seo';
import PageShell, { Prose } from '../../layout/PageShell';
import { faqJsonLd } from '../../jsonld';
import { H2, LinkList, PageFaq, PlanCards, PlantaoBlock, TEXT_LINK } from '../../components/servicos/blocks';
import { serviceJsonLd, UNIT_PATHS, type FaqItem } from '../../components/servicos/schema';

const PATH = '/servicos/sala-de-velorio';

export const route: RouteMeta = {
  title: 'Sala de velório em Aparecida de Goiânia | Fênix Funerária',
  description:
    'Sala de velório em Aparecida de Goiânia e Goiânia incluída nos planos Fênix e Ametista, com urna, flores, velas e paramentos. Plantão 24 horas.',
  breadcrumb: 'Sala de velório',
  parents: [{ name: 'Serviços', path: '/servicos' }],
  lastmod: '2026-10-02',
};

const FAQ: FaqItem[] = [
  {
    question: 'Quem tem plano paga à parte pela sala de velório em Aparecida de Goiânia?',
    answer:
      'A sala de velório em Aparecida de Goiânia/Goiânia faz parte da lista de itens dos planos Fênix e Ametista. Como todo o serviço funerário do plano, ela vale depois da carência de 90 dias contados a partir da adesão.',
  },
  {
    question: 'A coroa de flores do velório está incluída?',
    answer:
      'As flores ornamentais fazem parte dos dois planos. A coroa de flores está incluída no Plano Ametista. No Plano Fênix ela não faz parte da lista de itens; se a família quiser, o plantão informa como providenciar.',
  },
  {
    question: 'Podemos fazer uma oração, missa ou culto durante o velório?',
    answer:
      'Sim. A Fênix atende famílias de todas as religiões e também quem não segue nenhuma. Avise o plantão sobre a cerimônia que a família deseja, para combinar o horário com a equipe e com quem vai conduzir a celebração.',
  },
  {
    question: 'O velório pode ser em outro lugar, como a igreja ou a casa da família?',
    answer:
      'Converse com o plantão antes de decidir. A equipe informa o que é possível na sua cidade e como fica o atendimento fora da sala de velório.',
  },
  {
    question: 'Quem não tem plano pode usar a sala de velório?',
    answer:
      'Ligue para o plantão, que funciona 24 horas. A equipe ouve a situação da família, explica o que pode ser feito e informa as condições com clareza, antes de qualquer decisão.',
  },
];

export const jsonLd = [
  serviceJsonLd({
    path: PATH,
    name: 'Sala de velório em Aparecida de Goiânia e Goiânia',
    serviceType: 'Sala de velório',
    description:
      'Sala de velório em Aparecida de Goiânia/Goiânia incluída nos planos Fênix e Ametista, com urna, flores ornamentais, velas, castiçais e paramentos.',
  }),
  faqJsonLd(FAQ, PATH),
];

export default function SalaDeVelorio() {
  return (
    <PageShell
      eyebrow="Serviços"
      title="Sala de velório em Aparecida de Goiânia"
      lead="A sala de velório em Aparecida de Goiânia e Goiânia está incluída nos dois planos da Fênix. A família chega e encontra o espaço preparado, sem precisar negociar nada naquele momento."
      width="prose"
      cta={{
        title: 'Deixe a despedida da sua família cuidada',
        text: 'Com o plano, a sala de velório, a urna e a ornamentação já estão definidas. Fale com a equipe e conheça as opções.',
        whatsappMessage: 'Olá, gostaria de informações sobre os planos Fênix com sala de velório.',
      }}
    >
      <div className="space-y-12">
        <Prose>
          <h2>Como funciona a sala de velório</h2>
          <p>
            O velório é o tempo que a família e os amigos têm para se despedir. A sala de velório dá estrutura a
            esse momento: um lugar reservado, preparado pela equipe, para receber quem vem prestar a última
            homenagem.
          </p>
          <p>
            Ao ligar para o plantão, a equipe combina com a família o local, o dia e o horário do velório, de
            acordo com a liberação do corpo e com o horário do sepultamento. Só avise parentes e amigos depois
            dessa confirmação.
          </p>

          <h2>Urna funerária, flores e paramentos: o que o plano inclui</h2>
          <p>Nos planos Fênix e Ametista, a família conta com:</p>
          <ul>
            <li>remoção do corpo e cortejo;</li>
            <li>urna funerária (caixão);</li>
            <li>flores ornamentais e velas para o velório;</li>
            <li>castiçais, suporte e paramentos;</li>
            <li>sala de velório em Aparecida de Goiânia/Goiânia.</li>
          </ul>
          <p>
            O Plano Ametista acrescenta a <strong>coroa de flores</strong>, o terno masculino ou a roupa feminina e a{' '}
            <a href="/servicos/tanatopraxia">tanatopraxia</a>, que é a preparação do corpo para o velório.
          </p>

          <h2>Velório em Catalão, Ipameri ou em outra cidade</h2>
          <p>
            Fale com o plantão da unidade. A equipe informa os locais disponíveis na cidade e ajuda a família a
            organizar a despedida. Se o velório for em um município diferente do local do falecimento, a equipe
            também cuida do <a href="/servicos/translado-funerario">translado funerário</a>, dentro da cobertura
            do plano.
          </p>

          <h2>Respeito a todas as religiões</h2>
          <p>
            Cada família se despede de um jeito. A Fênix atende famílias de todas as religiões e respeita cada
            rito. Se houver um pedido para a cerimônia, basta avisar no primeiro contato com o plantão.
          </p>
        </Prose>

        <section aria-labelledby="sala-planos">
          <h2 id="sala-planos" className={H2}>Em qual plano a sala de velório está incluída</h2>
          <p className="mt-3 mb-5 text-text-main/80 leading-relaxed">
            Nos dois. A diferença entre eles está nos itens que acompanham a despedida.
          </p>
          <PlanCards
            items={[
              {
                plan: 'fenix',
                included: true,
                label: 'Incluída',
                text: 'Sala de velório em Aparecida de Goiânia/Goiânia, urna, flores ornamentais, velas, castiçais, suporte e paramentos.',
              },
              {
                plan: 'ametista',
                included: true,
                label: 'Incluída',
                text: 'Tudo o que o Plano Fênix oferece para o velório, mais coroa de flores, roupa e tanatopraxia.',
              },
            ]}
          />
          <p className="mt-5 text-text-main/80 leading-relaxed">
            Veja as diferenças lado a lado no{' '}
            <a href="/planos/comparativo" className={TEXT_LINK}>comparativo dos planos</a>.
          </p>
        </section>

        <PlantaoBlock
          id="sala-acionar"
          title="Como acionar"
          text="Ligue para o plantão 24 horas. A equipe localiza o plano pelo nome ou CPF do titular, informa o endereço da sala e combina o horário do velório."
          whatsappMessage="Olá, gostaria de informações sobre a sala de velório."
          contexto="servico-sala-de-velorio"
          note="Em caso de falecimento, prefira a ligação."
        />

        <PageFaq
          id="sala-perguntas"
          title="Perguntas sobre a sala de velório"
          items={FAQ}
          more={{ label: 'Mais respostas sobre velório e sepultamento', href: '/perguntas-frequentes#sala-de-velorio' }}
        />

        <LinkList
          id="sala-links"
          title="Para saber mais"
          links={[
            { label: 'Como organizar um velório: checklist para a família', hint: 'Artigo do blog', href: '/blog/como-organizar-um-velorio' },
            { label: 'Plano Fênix', hint: 'Sala de velório, urna e ornamentação', href: '/planos/plano-fenix' },
            { label: 'Plano Ametista', hint: 'Acrescenta coroa de flores, roupa e tanatopraxia', href: '/planos/plano-ametista' },
            { label: 'Unidade de Aparecida de Goiânia', hint: 'Matriz', href: UNIT_PATHS.aparecida },
            { label: 'Unidade de Catalão', href: UNIT_PATHS.catalao },
            { label: 'Unidade de Ipameri', href: UNIT_PATHS.ipameri },
            { label: 'Todos os serviços', href: '/servicos' },
          ]}
        />
      </div>
    </PageShell>
  );
}
