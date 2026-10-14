import { ArrowRight } from 'lucide-react';
import PageShell, { Prose } from '../../layout/PageShell';
import SmartImage from '../../SmartImage';
import { CERTIFICATE, SITE_NAME, STATS, UNITS } from '../../data/site';
import { GUIDE_PATH, LOWEST_PRICE, PLANS_SENTENCE, UNIT_PATHS, fullAddress, getUnit, unitFaq, unitName, type UnitId } from './dados';
import { FaqBlock, H2, MapLink, PhoneLinks, PlanCards, UnitAddress, WhatsAppLink } from './pecas';

/**
 * Página de uma unidade (/funeraria-<cidade>).
 *
 * Um componente só para as três: endereço, telefones, WhatsApp, fotos e mapa
 * vêm de src/data/site.ts; o que muda de cidade para cidade está em ./dados.ts.
 * Os três arquivos em src/pages/ só escolhem a unidade.
 */

/* O que cada foto mostra — conferido nas imagens de public/unidades/. */
const PHOTO_ALT: Record<string, string> = {
  'unidades/aparecida-1': 'Fachada da matriz da Fênix Funerária em Aparecida de Goiânia',
  'unidades/aparecida-2': 'Equipe da Fênix Funerária em frente à matriz, em Aparecida de Goiânia',
  'unidades/catalao': 'Fachada da unidade da Fênix Funerária em Catalão',
  'unidades/ipameri': 'Fachada da unidade da Fênix Funerária em Ipameri',
};

export default function UnitPage({ id }: { id: UnitId }) {
  const unit = getUnit(id);
  const matriz = unit.id === 'aparecida';
  const plantao = unit.phones[0];
  const others = UNITS.filter((u) => u.id !== unit.id);

  return (
    <PageShell
      eyebrow={`${unit.label} · Plantão 24 horas`}
      title={`Funerária em ${unit.city}`}
      lead={
        matriz
          ? `Matriz da ${SITE_NAME}. O plantão atende 24 horas por dia, todos os dias, as famílias de ${unit.city} e de Goiânia.`
          : `Unidade da ${SITE_NAME} em ${unit.city}. O plantão atende 24 horas por dia, todos os dias.`
      }
      cta={false}
    >
      {/* Endereço, telefones e fotos. No celular o contato vem antes das fotos. */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <section aria-labelledby="unidade-contato" className="bg-white rounded-3xl border border-gray-100 shadow-premium p-6 sm:p-8 flex flex-col gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-text-soft mb-2">Endereço e telefones</p>
            <h2 id="unidade-contato" className="font-serif text-2xl sm:text-3xl text-text-main leading-tight">
              {unitName(unit)}
            </h2>
          </div>
          <UnitAddress unit={unit} />
          <PhoneLinks unit={unit} />
          <div className="flex flex-col sm:flex-row gap-3">
            <WhatsAppLink unit={unit} className="flex-1" />
            <MapLink unit={unit} className="flex-1" />
          </div>
        </section>

        <div className={`grid gap-4 ${unit.images.length > 1 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-1' : 'grid-cols-1'}`}>
          {unit.images.map((name) => (
            <SmartImage
              key={name}
              name={name}
              alt={PHOTO_ALT[name] ?? `Unidade da ${SITE_NAME} em ${unit.city}`}
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
              className="rounded-3xl shadow-premium aspect-[4/3]"
              imgClassName="w-full h-full object-cover"
            />
          ))}
        </div>
      </div>

      <Prose className="max-w-3xl mt-14 md:mt-20">
        <h2>Funerária 24 horas em {unit.city}</h2>
        <p>
          A {SITE_NAME} em {unit.city} fica na {fullAddress(unit)}. {matriz ? 'É a nossa matriz. ' : ''}O plantão atende 24 horas por dia, todos os dias,
          inclusive de madrugada, nos fins de semana e nos feriados.
        </p>
        <p>
          Se você procura uma funerária perto de você em {unit.city}, ligue para o plantão:{' '}
          <a href={`tel:${plantao.tel}`} data-evento="clique_telefone" data-unidade={unit.id} className="tabular whitespace-nowrap">
            {plantao.display}
          </a>
          . Quem atende ouve a família com calma e explica o que fazer em cada passo.
        </p>
        <p>
          A {SITE_NAME} tem mais de {STATS.anos} anos de história e {STATS.unidades} unidades em Goiás. Atendemos famílias de todas as religiões e temos autorização do Ministério da
          Justiça (certificado n.º {CERTIFICATE}).
        </p>

        <h2>O que fazer em caso de falecimento</h2>
        <p>Você não precisa resolver tudo sozinho. O primeiro passo é uma ligação.</p>
        <ol>
          <li>
            Ligue para o plantão de {unit.city}:{' '}
            <a href={`tel:${plantao.tel}`} data-evento="clique_telefone" data-unidade={unit.id} className="tabular whitespace-nowrap">
              {plantao.display}
            </a>
            . Atende a qualquer hora.
          </li>
          <li>Conte o que aconteceu e onde a família está. A equipe orienta por telefone.</li>
          <li>Se puder, separe um documento com foto da pessoa falecida e o cartão do plano, se a família tiver um.</li>
          <li>A equipe providencia a remoção e cuida da documentação necessária e do agendamento do velório.</li>
        </ol>
        <p>
          Não tem plano? Ligue mesmo assim. A equipe ouve a situação da família e informa as condições com clareza, antes de qualquer decisão.
        </p>
        <p>
          O passo a passo completo está no guia <a href={GUIDE_PATH}>o que fazer quando alguém falece</a>.
        </p>
      </Prose>

      <section aria-labelledby="unidade-planos" className="mt-14 md:mt-20">
        <H2 id="unidade-planos">Plano funerário em {unit.city}</H2>
        <p className="max-w-3xl text-text-main text-[1.0625rem] leading-relaxed mb-8">
          Com o plano, a família não precisa resolver custos e burocracia em um momento de dor. A unidade de {unit.city} faz a adesão ao {PLANS_SENTENCE}. O serviço funerário tem
          carência de 90 dias, por isso o plano é feito com antecedência.
        </p>
        <PlanCards />
        <ul className="mt-8 flex flex-col sm:flex-row flex-wrap gap-x-8 gap-y-1">
          {[
            { label: 'Comparar os dois planos', href: '/planos/comparativo' },
            { label: 'Fazer a Inscrição Digital', href: '/inscricao' },
            { label: 'Ver todos os planos', href: '/planos' },
          ].map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-flex items-center gap-2 min-h-[48px] font-bold text-primary underline underline-offset-4 decoration-primary/35 hover:decoration-current">
                {l.label}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Prose className="max-w-3xl mt-14 md:mt-20">
        {matriz ? (
          <>
            <h2>Sala de velório em {unit.city}</h2>
            <p>
              Os planos Fênix e Ametista incluem sala de velório em Aparecida de Goiânia/Goiânia, além de velas, flores ornamentais, castiçais, suporte e paramentos para a cerimônia.
            </p>
            <p>
              O horário do velório é combinado com a família no atendimento. Para saber a disponibilidade da sala, fale com o plantão. Veja mais em{' '}
              <a href="/servicos/sala-de-velorio">sala de velório</a>.
            </p>
            <p>
              Mora em Goiânia? Veja a página do <a href="/plano-funerario-goiania">plano funerário em Goiânia</a>.
            </p>
          </>
        ) : (
          <>
            <h2>Velório em {unit.city}</h2>
            <p>
              A sala de velório que consta nos planos Fênix e Ametista fica em Aparecida de Goiânia/Goiânia. Para velórios em {unit.city}, fale com o plantão da unidade. A equipe informa
              os locais disponíveis e ajuda a família a organizar a despedida.
            </p>
            <p>
              Os planos também incluem velas, flores ornamentais, castiçais, suporte e paramentos. Veja mais em <a href="/servicos/sala-de-velorio">sala de velório</a> e em{' '}
              <a href="/servicos/translado-funerario">translado funerário</a>.
            </p>
          </>
        )}
      </Prose>

      <section aria-labelledby="unidade-faq" className="max-w-3xl mt-14 md:mt-20">
        <H2 id="unidade-faq">Perguntas sobre a unidade de {unit.city}</H2>
        <FaqBlock items={unitFaq(unit)} more={{ label: 'Quais são os telefones do plantão 24 horas?', href: '/perguntas-frequentes#telefones-do-plantao' }} />
      </section>

      <section aria-labelledby="unidade-outras" className="mt-14 md:mt-20">
        <H2 id="unidade-outras">Outras unidades da {SITE_NAME}</H2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
          {others.map((u) => (
            <li key={u.id}>
              <a
                href={UNIT_PATHS[u.id]}
                className="flex items-center justify-between gap-4 min-h-[64px] px-5 py-4 bg-white rounded-2xl border border-gray-100 shadow-premium font-bold text-text-main hover:text-primary transition-colors"
              >
                <span>
                  Funerária em {u.city}
                  <span className="block text-sm font-normal text-text-soft">{u.label}</span>
                </span>
                <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-primary" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-text-main">
          Todos os telefones estão na página de{' '}
          <a href="/contato" className="font-bold text-primary underline underline-offset-4 decoration-primary/35 hover:decoration-current">
            contato
          </a>
          . Planos a partir de {LOWEST_PRICE} por mês.
        </p>
      </section>

      {/* Fecho da página: o telefone é o da própria unidade, não o geral do site. */}
      <section aria-labelledby="unidade-fecho" className="mt-14 md:mt-20 rounded-[2rem] bg-primary text-white px-6 py-10 md:px-12 md:py-14 shadow-volumetric">
        <h2 id="unidade-fecho" className="font-serif text-2xl sm:text-3xl md:text-4xl leading-tight mb-4">
          Precisa de atendimento em {unit.city} agora?
        </h2>
        <p className="text-white/90 text-base md:text-lg leading-relaxed mb-8 max-w-3xl text-pretty">
          O plantão atende 24 horas por dia, todos os dias. Ligue ou chame no WhatsApp da unidade.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-4">
          <a
            href={`tel:${plantao.tel}`}
            data-evento="clique_telefone"
            data-unidade={unit.id}
            className="inline-flex items-center justify-center gap-3 min-h-[52px] px-7 rounded-2xl bg-white text-primary font-bold hover:bg-bg-light transition-colors"
          >
            <span className="text-center">
              Ligar 24h · <span className="tabular whitespace-nowrap">{plantao.display}</span>
            </span>
          </a>
          <WhatsAppLink unit={unit}>Chamar no WhatsApp</WhatsAppLink>
        </div>
      </section>
    </PageShell>
  );
}
