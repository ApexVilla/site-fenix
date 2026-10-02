import { ArrowRight, Phone } from 'lucide-react';
import PageShell from '../layout/PageShell';
import { SITE_NAME, UNITS } from '../data/site';
import type { RouteMeta } from '../seo';
import { GUIDE_PATH, webPageJsonLd } from '../components/unidades/dados';
import { H2, UnitContactCard } from '../components/unidades/pecas';

/**
 * Contato: as três unidades, com telefones e WhatsApp.
 *
 * O formulário de proposta NÃO mora aqui — ele é da home (/#contact) e a
 * adesão é a Inscrição Digital (/inscricao). Esta página só aponta para os dois.
 */

const PATH = '/contato';

export const route: RouteMeta = {
  title: `Contato e telefones 24 horas | ${SITE_NAME}`,
  description: `Telefones do plantão 24 horas, WhatsApp e endereços da ${SITE_NAME} em Aparecida de Goiânia, Catalão e Ipameri. Ligue a qualquer hora.`,
  breadcrumb: 'Contato',
  keywords: 'funerária 24 horas Goiás, funerária plantão agora, funerária perto de mim, telefone funerária Aparecida de Goiânia, funerária Catalão, funerária Ipameri',
  sitemap: { priority: 0.8, changefreq: 'monthly' },
};

export const jsonLd = [webPageJsonLd(PATH, `Contato — ${SITE_NAME}`, 'ContactPage')];

const NEXT_STEPS = [
  { title: 'Pedir uma proposta', text: 'Preencha o formulário da página inicial. A mensagem vai pronta para o WhatsApp da unidade.', href: '/#contact', action: 'Ir para o formulário' },
  { title: 'Fazer a Inscrição Digital', text: 'Informe os dados do titular e dos dependentes e conclua a adesão pelo WhatsApp.', href: '/inscricao', action: 'Começar a inscrição' },
  { title: 'Conhecer os planos', text: 'Veja o que cada plano inclui e compare os dois antes de decidir.', href: '/planos', action: 'Ver os planos' },
];

const MORE_LINKS = [
  { label: 'O que fazer quando alguém falece', href: GUIDE_PATH },
  { label: 'Perguntas frequentes', href: '/perguntas-frequentes' },
  { label: 'Plano funerário em Goiânia', href: '/plano-funerario-goiania' },
  { label: 'Serviços', href: '/servicos' },
];

export default function Contato() {
  return (
    <PageShell
      eyebrow="Contato"
      title={`Fale com a ${SITE_NAME}`}
      lead="Telefones, WhatsApp e endereços das três unidades. O plantão atende 24 horas por dia, todos os dias."
      cta={false}
    >
      {/* Urgência primeiro: quem chega aqui em um falecimento precisa do telefone, não de texto. */}
      <section aria-labelledby="contato-urgencia" className="rounded-[2rem] bg-primary text-white px-6 py-8 md:px-10 md:py-10 shadow-volumetric">
        <h2 id="contato-urgencia" className="font-serif text-2xl sm:text-3xl leading-tight mb-3">
          Falecimento agora? Ligue 24h
        </h2>
        <p className="text-white/90 text-base md:text-lg leading-relaxed mb-6 max-w-3xl">
          Ligue para o plantão da unidade mais perto de você. A equipe orienta a família por telefone, a qualquer hora.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {UNITS.map((u) => (
            <li key={u.id}>
              <a
                href={`tel:${u.phones[0].tel}`}
                data-evento="clique_telefone"
                data-unidade={u.id}
                className="flex items-center gap-3 min-h-[64px] px-5 py-3 rounded-2xl bg-white text-primary font-bold hover:bg-bg-light transition-colors"
              >
                <Phone size={22} aria-hidden="true" className="shrink-0" />
                <span className="leading-tight">
                  <span className="block text-sm text-text-main">{u.city}</span>
                  <span className="tabular text-lg">{u.phones[0].display}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-5">
          <a href={GUIDE_PATH} className="inline-flex items-center gap-2 min-h-[48px] font-bold text-white underline underline-offset-4 decoration-white/50 hover:decoration-current">
            Veja o que fazer quando alguém falece
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </p>
      </section>

      <section aria-labelledby="contato-unidades" className="mt-14 md:mt-20">
        <H2 id="contato-unidades">Telefones e WhatsApp de cada unidade</H2>
        <p className="max-w-3xl text-text-main text-[1.0625rem] leading-relaxed mb-8">
          Procurando uma funerária perto de você? A {SITE_NAME} tem unidades em Aparecida de Goiânia, Catalão e Ipameri. Escolha a mais próxima para ligar, mandar mensagem ou ver
          como chegar.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {UNITS.map((u) => (
            <UnitContactCard key={u.id} unit={u} heading="h3" pageLink id="contato" />
          ))}
        </div>
      </section>

      <section aria-labelledby="contato-plano" className="mt-14 md:mt-20">
        <H2 id="contato-plano">Quer fazer um plano?</H2>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {NEXT_STEPS.map((s) => (
            <li key={s.href} className="bg-white rounded-3xl border border-gray-100 shadow-premium p-6 sm:p-8 flex flex-col gap-3">
              <h3 className="font-serif text-xl text-text-main">{s.title}</h3>
              <p className="text-text-main leading-relaxed">{s.text}</p>
              <a
                href={s.href}
                className="mt-auto inline-flex items-center gap-2 min-h-[48px] font-bold text-primary underline underline-offset-4 decoration-primary/35 hover:decoration-current"
              >
                {s.action}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-labelledby="contato-mais" className="mt-14 md:mt-20 max-w-3xl">
        <H2 id="contato-mais">Outras páginas que podem ajudar</H2>
        <ul className="divide-y divide-primary/10 bg-white rounded-3xl border border-gray-100 shadow-premium px-6">
          {MORE_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="flex items-center justify-between gap-4 min-h-[56px] py-3 font-bold text-text-main hover:text-primary transition-colors">
                {l.label}
                <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-primary" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </PageShell>
  );
}
