import type { RouteMeta } from '../../seo';
import { faqJsonLd } from '../../jsonld';
import { formatPrice } from '../../data/site';
import PlanPage from '../../components/planos/PlanPage';
import { PLAN_PATHS, exclusiveFeatures, getPlan, otherPlan, planJsonLd, type PageFaq } from '../../components/planos/planData';

const plan = getPlan('onix');
const other = otherPlan('onix');
const path = PLAN_PATHS.onix;
const price = formatPrice(plan.price);
const priceGap = formatPrice(Math.abs(plan.price - other.price));
const onlyHere = exclusiveFeatures(plan);

export const route: RouteMeta = {
  title: `Plano Ônix: translado em todo Goiás por ${price}/mês | Fênix`,
  description: `Plano funerário por ${price} por mês: até 7 dependentes, translado em todo Goiás e Brasília, tanatopraxia, roupa e coroa de flores. Veja itens e carência.`,
  breadcrumb: plan.name,
  parents: [{ name: 'Planos', path: '/planos' }],
  sitemap: { priority: 0.9, changefreq: 'monthly' },
  keywords:
    'plano funerário Goiás, plano funerário cobre translado, plano funerário preço, plano funerário mensal, plano funerário família, plano funerário com dependentes, plano funerário Aparecida de Goiânia',
};

const FAQ: readonly PageFaq[] = [
  {
    question: `Vale a pena pagar ${priceGap} a mais pelo ${plan.name}?`,
    answer: `Depende da sua família. A diferença de ${priceGap} por mês amplia o translado de até 280 km para todo o estado de Goiás e Brasília e acrescenta a preparação do corpo (tanatopraxia), a roupa e a coroa de flores.\n\nSe há parentes em cidades distantes, ou se a família prefere deixar esses itens já resolvidos, o ${plan.name} costuma ser a melhor escolha. Se todos moram perto e o valor da mensalidade pesa, o ${other.name} atende.`,
  },
  {
    question: `A tanatopraxia do ${plan.name} é um serviço à parte?`,
    answer: `Não. A preparação do corpo (tanatopraxia/embalsamamento) está na lista de itens do ${plan.name}, ou seja, faz parte da cobertura do plano.\n\nNa hora do atendimento, a equipe do plantão explica à família como o procedimento é feito e tira as dúvidas.`,
  },
  {
    question: `No ${plan.name}, a família pode escolher a roupa e a coroa de flores?`,
    answer: `O ${plan.name} inclui terno masculino ou roupa feminina e coroa de flores. Sobre modelos e opções, a equipe orienta a família no momento do atendimento.\n\nSe a família preferir vestir a pessoa com uma roupa de que ela gostava, é só avisar no primeiro contato com o plantão.`,
  },
  {
    question: `Tenho o ${other.name}. Posso mudar para o ${plan.name}?`,
    answer: `Procure a unidade responsável pelo seu plano e peça a mudança. As condições para trocar de plano — valores e como fica a carência dos itens novos — estão no contrato.\n\nA equipe confirma para o seu caso em poucos minutos, pelo telefone ou WhatsApp.`,
  },
];

export const jsonLd = [planJsonLd(plan), faqJsonLd(FAQ, path)];

export default function PlanoOnix() {
  return (
    <PlanPage
      plan={plan}
      title={`${plan.name}: plano funerário com translado em todo Goiás`}
      lead={`O plano funerário mais completo da Fênix Funerária: ${price} por mês para o titular e até 7 dependentes, com translado em todo o estado de Goiás e Brasília, tanatopraxia, roupa e coroa de flores.`}
      audience={
        <>
          <p>
            O {plan.name} é o plano funerário mais completo da Fênix em Goiás. Com <strong>{price} por mês</strong>, o titular e até 7
            dependentes ficam cobertos, e a família não precisa resolver detalhes na hora da despedida. A adesão pode ser feita pelo site ou
            nas unidades de Aparecida de Goiânia, Catalão e Ipameri.
          </p>
          <p>Ele costuma ser a escolha certa quando:</p>
          <ul>
            <li>há parentes em outras cidades de Goiás ou em Brasília, e o translado pode ser longo;</li>
            <li>a família quer deixar incluídas a preparação do corpo (tanatopraxia), a roupa e a coroa de flores;</li>
            <li>você quer usar, desde já, os descontos em clínicas e dentistas conveniados.</li>
          </ul>
        </>
      }
      translado={
        <>
          <p>
            Sim. No {plan.name}, o <strong>translado vale para todo o estado de Goiás e para Brasília</strong>. Translado é o transporte do
            corpo entre cidades, necessário quando o falecimento acontece em um lugar e o velório ou o sepultamento será em outro.
          </p>
          <p>
            Basta ligar para o plantão 24 horas: a equipe organiza o transporte. Para trechos fora dessa área, as condições dependem do
            contrato, e a equipe confirma para o seu caso na mesma ligação.
          </p>
        </>
      }
      difference={
        <>
          <p>
            O {other.name} custa {formatPrice(other.price)} por mês, {priceGap} a menos que o {plan.name}. A adesão e o número de dependentes
            são os mesmos. Em troca da mensalidade menor, o translado do {other.name} é de até 280 km, e ele não inclui estes itens, que só o{' '}
            {plan.name} tem:
          </p>
          <ul>
            {onlyHere.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </>
      }
      services={[
        { label: 'Translado funerário', href: '/servicos/translado-funerario' },
        { label: 'Tanatopraxia', href: '/servicos/tanatopraxia' },
        { label: 'Sala de velório', href: '/servicos/sala-de-velorio' },
      ]}
      faq={FAQ}
      faqMore={{
        label: 'Veja "O Plano Ônix cobre translado para Brasília?" nas perguntas frequentes',
        href: '/perguntas-frequentes#translado-brasilia',
      }}
    />
  );
}
