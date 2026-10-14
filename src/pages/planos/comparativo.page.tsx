import { ArrowRight } from 'lucide-react';
import type { RouteMeta } from '../../seo';
import { faqJsonLd } from '../../jsonld';
import PageShell, { Prose } from '../../layout/PageShell';
import { formatMoney, formatPrice } from '../../data/site';
import ComparisonTable from '../../components/planos/ComparisonTable';
import { PlanCtaBlock } from '../../components/planos/PlanCtas';
import PlanFaq from '../../components/planos/PlanFaq';
import { PLAN_PATHS, exclusiveFeatures, getPlan, transladoOf, type PageFaq } from '../../components/planos/planData';

const fenix = getPlan('fenix');
const ametista = getPlan('ametista');
const priceGap = formatPrice(Math.abs(ametista.price - fenix.price));
/** O que só o Ametista tem, mais o translado dele (que é maior) — tudo lido de site.ts */
const ametistaExtras = [transladoOf(ametista), ...exclusiveFeatures(ametista)];
const common = fenix.features.filter((f) => ametista.features.includes(f));
const sameAdesao = fenix.adesao === ametista.adesao;

export const route: RouteMeta = {
  title: 'Plano Fênix x Plano Ametista: comparativo dos planos funerários',
  description: `Compare os planos funerários da Fênix item a item: preço mensal de ${formatPrice(fenix.price)} e ${formatPrice(ametista.price)}, adesão, translado, dependentes, carência e o que só o Ametista tem.`,
  breadcrumb: 'Comparativo',
  parents: [{ name: 'Planos', path: '/planos' }],
  sitemap: { priority: 0.8, changefreq: 'monthly' },
  keywords:
    'plano funerário preço, plano funerário mensal, quanto custa um plano funerário, plano funerário cobre translado, plano funerário Goiás, plano funerário com dependentes',
};

const FAQ: readonly PageFaq[] = [
  {
    question: `Qual a diferença de preço entre o ${fenix.name} e o ${ametista.name}?`,
    answer: `São ${priceGap} por mês: o ${fenix.name} custa ${formatPrice(fenix.price)} e o ${ametista.name}, ${formatPrice(ametista.price)}.${
      sameAdesao ? ` A adesão é a mesma nos dois: ${formatMoney(fenix.adesao)}.` : ''
    }`,
  },
  {
    question: 'O que é igual nos dois planos?',
    answer: `Todos os itens da tabela que não estão destacados: ${common.join('; ')}.\n\nO plantão 24 horas e as três unidades atendem os dois planos.`,
  },
  {
    question: 'Qual plano escolher se tenho parentes em outra cidade?',
    answer: `Olhe primeiro para o translado. O ${fenix.name} cobre até 280 km. O ${ametista.name} cobre até 380 km rodados.\n\nSe a distância entre as cidades da família passa do limite do ${fenix.name}, o ${ametista.name} é o mais indicado. Na dúvida, diga à unidade quais são as cidades: a equipe ajuda a escolher.`,
  },
];

export const jsonLd = [faqJsonLd(FAQ, '/planos/comparativo')];

const H2 = 'font-serif text-[1.6rem] sm:text-3xl text-text-main leading-tight tracking-[-0.01em] text-balance';

export default function Comparativo() {
  return (
    <PageShell
      eyebrow="Planos funerários"
      title={`${fenix.name} ou ${ametista.name}: comparativo dos planos funerários`}
      lead={`Os dois planos lado a lado, item por item. O ${fenix.name} custa ${formatPrice(fenix.price)} por mês e o ${ametista.name}, ${formatPrice(ametista.price)} por mês.`}
      cta={false}
    >
      <div className="space-y-14 md:space-y-20">
        <Prose className="max-w-3xl">
          <p>
            Este comparativo mostra o preço do plano funerário, a adesão e cada item dos dois planos da Fênix Funerária em Goiás. A diferença
            entre eles é de <strong>{priceGap} por mês</strong>
            {sameAdesao ? ', e a adesão é a mesma' : ''}. O que muda é a cobertura: o {ametista.name} tem translado maior e alguns itens a mais.
          </p>
        </Prose>

        <section aria-labelledby="tabela" className="scroll-mt-28">
          <h2 id="tabela" className={`${H2} mb-6`}>
            Preço e itens do plano funerário, lado a lado
          </h2>
          <div className="max-w-4xl">
            <ComparisonTable />
          </div>
        </section>

        <section aria-labelledby="a-mais" className="scroll-mt-28 max-w-4xl">
          <h2 id="a-mais" className={`${H2} mb-3`}>
            O que o {ametista.name} tem a mais
          </h2>
          <p className="text-text-soft mb-6 max-w-3xl">
            Por {priceGap} a mais por mês, o {ametista.name} acrescenta ao {fenix.name}:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ametistaExtras.map((feature) => (
              <li key={feature} className="bg-white rounded-2xl border border-gray-100 border-l-[5px] border-l-gold shadow-premium px-5 py-4 font-bold text-text-main">
                {feature}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-text-soft max-w-3xl">
            No {fenix.name}, o translado é o item "{transladoOf(fenix)}". Leia mais sobre{' '}
            <a href="/servicos/translado-funerario" className="font-bold text-primary underline underline-offset-4 decoration-primary/35">translado funerário</a>{' '}
            e{' '}
            <a href="/servicos/tanatopraxia" className="font-bold text-primary underline underline-offset-4 decoration-primary/35">tanatopraxia</a>.
          </p>
        </section>

        <Prose className="max-w-3xl">
          <h2 id="qual-escolher">Qual plano funerário escolher</h2>
          <p>
            <strong>{fenix.name}:</strong> para quem busca a menor mensalidade e tem a família morando na mesma região, onde um translado de
            até 280 km resolve.
          </p>
          <p>
            <strong>{ametista.name}:</strong> para quem tem parentes em cidades mais distantes, ou prefere deixar incluídos a
            preparação do corpo, a roupa, a coroa de flores e o kit lanche.
          </p>
          <p>
            Nos dois, a mensalidade cobre o titular e até 7 dependentes, a carência do serviço funerário é de 90 dias e os descontos em
            clínicas e dentistas valem depois da primeira mensalidade paga. Reajuste, cancelamento e demais condições estão no contrato; a
            unidade confirma em poucos minutos.
          </p>
        </Prose>

        <nav aria-label="Páginas dos planos" className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl">
          {[fenix, ametista].map((plan) => (
            <a
              key={plan.id}
              href={PLAN_PATHS[plan.id]}
              className="flex items-center justify-between gap-4 min-h-[64px] bg-white rounded-2xl border border-gray-100 shadow-premium px-6 py-4 font-bold text-primary hover:text-primary-dark transition-colors"
            >
              <span>
                Ver o {plan.name} completo
                <span className="block text-sm font-normal text-text-soft tabular">{formatPrice(plan.price)} por mês</span>
              </span>
              <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
            </a>
          ))}
        </nav>

        <div className="max-w-4xl">
          <PlanFaq
            title="Perguntas sobre a escolha do plano"
            items={FAQ}
            more={{
              label: 'Veja "Qual a diferença entre o Plano Fênix e o Plano Ametista?" nas perguntas frequentes',
              href: '/perguntas-frequentes#diferenca-fenix-ametista',
            }}
          />
        </div>

        <Prose className="max-w-3xl">
          <h2 id="leia-tambem">Para continuar</h2>
          <ul>
            <li>
              <a href="/planos">Todos os planos funerários</a>
            </li>
            <li>
              <a href="/funeraria-aparecida-de-goiania">Fênix Funerária em Aparecida de Goiânia</a>,{' '}
              <a href="/funeraria-catalao">em Catalão</a> e <a href="/funeraria-ipameri">em Ipameri</a>
            </li>
            <li>
              <a href="/blog/plano-funerario-vale-a-pena">Plano funerário vale a pena? Prós e contras</a>
            </li>
            <li>
              <a href="/blog/carencia-plano-funerario">Carência no plano funerário: o que é e como funciona</a>
            </li>
            <li>
              <a href="/blog/quanto-custa-um-funeral-em-goias">Quanto custa um funeral em Goiás?</a>
            </li>
          </ul>
        </Prose>

        <PlanCtaBlock
          title="Já escolheu o seu plano?"
          text="Faça a Inscrição Digital em poucos minutos ou tire as dúvidas antes com a nossa equipe. O plantão atende 24 horas por dia, todos os dias."
        />
      </div>
    </PageShell>
  );
}
