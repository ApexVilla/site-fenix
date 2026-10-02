import { Phone, ArrowRight } from 'lucide-react';
import type { RouteMeta } from '../seo';
import PageShell from '../layout/PageShell';
import { PHONE, PHONE_E164, UNITS } from '../data/site';

export const route: RouteMeta = {
  title: 'Página não encontrada | Fênix Funerária',
  description:
    'O endereço que você abriu não existe ou mudou de lugar. Fale com o plantão 24 horas da Fênix Funerária ou volte para a página inicial.',
  noindex: true,
};

const LINKS = [
  { name: 'Página inicial', href: '/' },
  { name: 'Planos funerários', href: '/planos' },
  { name: 'O que fazer quando alguém falece', href: '/o-que-fazer-quando-alguem-falece' },
  { name: 'Unidade de Aparecida de Goiânia', href: '/funeraria-aparecida-de-goiania' },
  { name: 'Unidade de Catalão', href: '/funeraria-catalao' },
  { name: 'Unidade de Ipameri', href: '/funeraria-ipameri' },
  { name: 'Perguntas frequentes', href: '/perguntas-frequentes' },
  { name: 'Inscrição Digital', href: '/inscricao' },
  { name: 'Fale conosco', href: '/contato' },
];

export default function NotFoundPage() {
  return (
    <PageShell
      eyebrow="Erro 404"
      title="Não encontramos esta página"
      lead="O endereço pode ter mudado ou sido digitado com algum erro. Se você precisa de atendimento, não perca tempo procurando: o plantão atende agora."
      cta={false}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section aria-labelledby="nf-plantao" className="bg-white rounded-3xl border border-gray-100 shadow-premium p-8">
          <h2 id="nf-plantao" className="font-serif text-2xl text-text-main mb-2">Plantão 24 horas</h2>
          <p className="text-text-soft mb-6">Atendemos a qualquer hora, todos os dias, em qualquer uma das unidades.</p>
          <a
            href={`tel:${PHONE_E164}`}
            className="inline-flex items-center justify-center gap-3 min-h-[52px] px-7 rounded-2xl bg-primary text-white font-bold hover:bg-primary-dark transition-colors"
          >
            <Phone size={20} aria-hidden="true" />
            <span>Ligar agora · <span className="tabular">{PHONE}</span></span>
          </a>
          <ul className="mt-8 space-y-3 text-sm">
            {UNITS.map((u) => (
              <li key={u.id} className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-bold text-text-main">{u.city}:</span>
                <a href={`tel:${u.phones[0].tel}`} className="py-1 text-primary font-bold tabular hover:underline">{u.phones[0].display}</a>
              </li>
            ))}
          </ul>
        </section>

        <nav aria-labelledby="nf-links" className="bg-white rounded-3xl border border-gray-100 shadow-premium p-8">
          <h2 id="nf-links" className="font-serif text-2xl text-text-main mb-4">Onde você queria chegar?</h2>
          <ul className="divide-y divide-gray-100">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="flex items-center justify-between gap-4 min-h-[48px] py-3 font-bold text-text-main hover:text-primary transition-colors">
                  {l.name}
                  <ArrowRight size={16} aria-hidden="true" className="opacity-40" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </PageShell>
  );
}
