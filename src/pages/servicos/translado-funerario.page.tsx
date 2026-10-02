import type { RouteMeta } from '../../seo';
import PageShell, { Prose } from '../../layout/PageShell';
import { faqJsonLd } from '../../jsonld';
import { H2, LinkList, PageFaq, PlanCards, PlantaoBlock, TEXT_LINK } from '../../components/servicos/blocks';
import { serviceJsonLd, UNIT_PATHS, type FaqItem } from '../../components/servicos/schema';

const PATH = '/servicos/translado-funerario';

export const route: RouteMeta = {
  title: 'Translado funerário em Goiás e Brasília | Fênix Funerária',
  description:
    'Translado funerário em Goiás: até 280 km no Plano Fênix; todo o estado e Brasília no Plano Ônix. Plantão 24 horas para organizar o transporte.',
  breadcrumb: 'Translado funerário',
  parents: [{ name: 'Serviços', path: '/servicos' }],
  lastmod: '2026-10-02',
};

const FAQ: FaqItem[] = [
  {
    question: 'Preciso contratar uma funerária na cidade onde aconteceu o falecimento?',
    answer:
      'Antes de contratar qualquer serviço no local, ligue para o plantão da Fênix. A equipe informa o que o seu plano cobre e orienta os próximos passos na cidade onde a família está. Isso evita gasto em dobro.',
  },
  {
    question: 'O translado tem carência?',
    answer:
      'O translado faz parte do serviço funerário do plano, que tem carência de 90 dias contados a partir da adesão. Se o falecimento acontecer antes desse prazo, ligue mesmo assim: a equipe verifica o contrato e explica as opções para aquele momento.',
  },
  {
    question: 'Quanto tempo leva o translado entre cidades?',
    answer:
      'Depende da distância, do horário em que o corpo é liberado e da documentação. A equipe combina com a família o horário de saída e a previsão de chegada. Por isso, espere essa confirmação antes de avisar parentes e amigos sobre o início do velório.',
  },
  {
    question: 'É preciso preparar o corpo para a viagem?',
    answer:
      'Conforme a distância, o tempo de viagem e a duração do velório, a equipe pode indicar a conservação do corpo, chamada tanatopraxia. Ela está incluída no Plano Ônix. A equipe avalia cada caso e explica à família antes de qualquer procedimento.',
  },
  {
    question: 'Quem não tem plano pode pedir o translado?',
    answer:
      'Ligue para o plantão, que funciona 24 horas. A equipe ouve a situação da família, explica o que pode ser feito e informa as condições com clareza, antes de qualquer decisão.',
  },
];

export const jsonLd = [
  serviceJsonLd({
    path: PATH,
    name: 'Translado funerário em Goiás e Brasília',
    serviceType: 'Translado funerário',
    description:
      'Transporte do corpo entre cidades, organizado pelo plantão 24 horas da Fênix Funerária. O Plano Fênix inclui translado de até 280 km; o Plano Ônix, em todo o estado de Goiás e Brasília.',
    extraCities: ['Brasília'],
  }),
  faqJsonLd(FAQ, PATH),
];

export default function TransladoFunerario() {
  return (
    <PageShell
      eyebrow="Serviços"
      title="Translado funerário em Goiás e para Brasília"
      lead="Quando o falecimento acontece em uma cidade e a despedida será em outra, a Fênix organiza o translado funerário em Goiás. A família liga para o plantão e a equipe cuida do transporte."
      width="prose"
      cta={{
        title: 'Quer deixar o translado garantido?',
        text: 'Os dois planos da Fênix incluem translado. Fale com a equipe para escolher a cobertura que combina com a distância da sua família.',
        whatsappMessage: 'Olá, gostaria de informações sobre o translado funerário nos planos Fênix.',
      }}
    >
      <div className="space-y-12">
        <Prose>
          <h2>O que é o translado funerário</h2>
          <p>
            Translado funerário é o transporte do corpo de uma cidade para outra. Ele é necessário quando a pessoa
            falece longe de casa — internada em outro município, em viagem ou no trabalho — ou quando a família
            deseja o sepultamento na cidade natal.
          </p>
          <p>
            Também se escreve <strong>traslado</strong>. As duas formas querem dizer a mesma coisa.
          </p>

          <h2>Como a Fênix faz o translado</h2>
          <ol>
            <li>
              <strong>A família liga para o plantão 24 horas.</strong> Informe onde aconteceu o falecimento e para
              onde a pessoa será levada.
            </li>
            <li>
              <strong>A equipe orienta sobre a documentação.</strong> O transporte só acontece depois que o médico
              emite a Declaração de Óbito e o corpo é liberado.
            </li>
            <li>
              <strong>O transporte é organizado.</strong> A viagem é feita em veículo funerário, com horário de
              saída e previsão de chegada combinados com a família.
            </li>
            <li>
              <strong>No destino, a despedida já está encaminhada.</strong> A equipe agenda o velório e alinha o
              horário do sepultamento.
            </li>
          </ol>
          <p>
            Para o translado de corpo para Brasília, o caminho é o mesmo: uma ligação para o plantão.
          </p>
        </Prose>

        <section aria-labelledby="translado-planos">
          <h2 id="translado-planos" className={H2}>
            Plano funerário cobre translado? Veja em cada plano
          </h2>
          <p className="mt-3 mb-5 text-text-main/80 leading-relaxed">
            Sim. Os dois planos da Fênix incluem translado. O que muda é a distância coberta.
          </p>
          <PlanCards
            items={[
              {
                plan: 'fenix',
                included: true,
                label: 'Até 280 km',
                text: 'Translado de até 280 km. Se a distância for maior, o plantão explica como fica o trecho que passa do limite.',
              },
              {
                plan: 'onix',
                included: true,
                label: 'Todo Goiás e Brasília',
                text: 'Translado em todo o estado de Goiás e para Brasília. Pensado para famílias com parentes em cidades mais distantes.',
              },
            ]}
          />
          <p className="mt-5 text-text-main/80 leading-relaxed">
            Os detalhes de cada cobertura estão no contrato. Ao ligar, a equipe localiza o plano e confirma o que
            vale para o seu caso em poucos minutos. Veja também o{' '}
            <a href="/planos/comparativo" className={TEXT_LINK}>
              comparativo dos planos
            </a>
            .
          </p>
        </section>

        <PlantaoBlock
          id="translado-acionar"
          title="Como acionar o translado"
          text="Ligue para o plantão da unidade mais próxima, a qualquer hora. Tenha em mãos o nome completo ou o CPF do titular do plano."
          whatsappMessage="Olá, preciso de informações sobre translado funerário."
          contexto="servico-translado"
          note="Em caso de falecimento, prefira a ligação."
        />

        <PageFaq
          id="translado-perguntas"
          title="Perguntas sobre o translado"
          items={FAQ}
          more={{ label: 'Mais respostas sobre translado na central de perguntas', href: '/perguntas-frequentes#translado-plano-fenix' }}
        />

        <LinkList
          id="translado-links"
          title="Para saber mais"
          links={[
            { label: 'Translado funerário: como funciona entre cidades', hint: 'Artigo do blog, com documentos e cuidados', href: '/blog/translado-funerario-como-funciona' },
            { label: 'Plano Fênix', hint: 'Translado de até 280 km', href: '/planos/plano-fenix' },
            { label: 'Plano Ônix', hint: 'Translado em todo Goiás e Brasília', href: '/planos/plano-onix' },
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
