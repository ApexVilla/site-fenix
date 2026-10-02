import type { RouteMeta } from '../../seo';
import { faqJsonLd } from '../../jsonld';
import { formatPrice } from '../../data/site';
import PlanPage from '../../components/planos/PlanPage';
import { PLAN_PATHS, exclusiveFeatures, getPlan, otherPlan, planJsonLd, type PageFaq } from '../../components/planos/planData';

const plan = getPlan('fenix');
const other = otherPlan('fenix');
const path = PLAN_PATHS.fenix;
const price = formatPrice(plan.price);
const priceGap = formatPrice(Math.abs(other.price - plan.price));
const onlyInOther = exclusiveFeatures(other);

export const route: RouteMeta = {
  title: `Plano Fênix: plano funerário familiar por ${price}/mês`,
  description: `Plano funerário familiar por ${price} por mês: titular e até 7 dependentes, translado de até 280 km e descontos em clínicas. Veja itens, carência e adesão.`,
  breadcrumb: plan.name,
  parents: [{ name: 'Planos', path: '/planos' }],
  sitemap: { priority: 0.9, changefreq: 'monthly' },
  keywords:
    'plano funerário Goiás, plano funerário barato, plano funerário preço, plano funerário mensal, plano funerário família, plano funerário com dependentes, plano funerário Aparecida de Goiânia',
};

const FAQ: readonly PageFaq[] = [
  {
    question: `O ${plan.name} inclui tanatopraxia, roupa ou coroa de flores?`,
    answer: `Não. A preparação do corpo (tanatopraxia), a roupa e a coroa de flores não fazem parte da lista de itens do ${plan.name}: elas estão no ${other.name}.\n\nSe a família precisar de algum desses itens, o plantão informa se é possível contratar à parte e em quais condições.`,
  },
  {
    question: `Como é contada a distância de 280 km do translado do ${plan.name}?`,
    answer: `O ${plan.name} descreve o translado como "até 280,00 KM". A forma de contar essa distância — de onde ela parte e se considera ida e volta — está no contrato.\n\nSe você tem parentes em outra cidade, diga à unidade quais são as cidades antes de contratar. A equipe confirma em poucos minutos se o trajeto cabe no ${plan.name} ou se o ${other.name} atende melhor.`,
  },
  {
    question: `O atendimento do ${plan.name} é diferente do atendimento do ${other.name}?`,
    answer: `O plantão 24 horas e as três unidades atendem os dois planos. O que muda de um para o outro é a lista de itens: o alcance do translado e os itens que só o ${other.name} tem.\n\nRemoção, urna, cortejo, sala de velório em Aparecida/Goiânia, velas e flores ornamentais aparecem nas duas listas.`,
  },
];

export const jsonLd = [planJsonLd(plan), faqJsonLd(FAQ, path)];

export default function PlanoFenix() {
  return (
    <PlanPage
      plan={plan}
      title={`${plan.name}: plano funerário familiar por ${price} por mês`}
      lead={`O plano funerário mensal de menor valor da Fênix Funerária: uma mensalidade de ${price} para o titular e até 7 dependentes, com translado de até 280 km.`}
      audience={
        <>
          <p>
            O {plan.name} é um plano funerário em Goiás para a família que quer deixar tudo organizado sem pesar no orçamento. Com{' '}
            <strong>{price} por mês</strong>, o titular e até 7 dependentes ficam cobertos. A adesão pode ser feita pelo site ou nas unidades de
            Aparecida de Goiânia, Catalão e Ipameri.
          </p>
          <p>Ele costuma ser a escolha certa quando:</p>
          <ul>
            <li>você procura um plano funerário barato, que já inclua remoção, urna, sala de velório e cortejo;</li>
            <li>a família mora na mesma região, e um translado de até 280 km resolve;</li>
            <li>você quer usar, desde já, os descontos em clínicas e dentistas conveniados.</li>
          </ul>
        </>
      }
      translado={
        <>
          <p>
            Sim. O {plan.name} cobre <strong>translado de até 280 km</strong>. Translado é o transporte do corpo entre cidades, necessário
            quando o falecimento acontece em um lugar e o velório ou o sepultamento será em outro.
          </p>
          <p>
            Se a distância for maior, fale com o plantão: a equipe explica como fica o trecho que passa do limite. Para quem tem família em
            cidades mais distantes, o {other.name} cobre todo o estado de Goiás e Brasília.
          </p>
        </>
      }
      difference={
        <>
          <p>
            O {other.name} custa {formatPrice(other.price)} por mês, {priceGap} a mais que o {plan.name}. A adesão e o número de dependentes
            são os mesmos. O que muda é a cobertura: o translado passa a valer para todo o estado de Goiás e Brasília, e entram itens que o{' '}
            {plan.name} não tem:
          </p>
          <ul>
            {onlyInOther.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </>
      }
      services={[
        { label: 'Translado funerário', href: '/servicos/translado-funerario' },
        { label: 'Sala de velório', href: '/servicos/sala-de-velorio' },
        { label: 'Todos os serviços', href: '/servicos' },
      ]}
      faq={FAQ}
      faqMore={{
        label: 'Veja "Até quantos quilômetros o Plano Fênix cobre de translado?" nas perguntas frequentes',
        href: '/perguntas-frequentes#translado-plano-fenix',
      }}
    />
  );
}
