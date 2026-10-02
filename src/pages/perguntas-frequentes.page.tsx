import type { RouteMeta } from '../seo';
import { faqJsonLd } from '../jsonld';
import PageShell from '../layout/PageShell';
import FaqCentral from '../components/faq/FaqCentral';
import { ENTRIES } from '../components/faq/data';

/**
 * Central de perguntas frequentes, com busca.
 *
 * O conteúdo vem de src/data/faqCentral.ts (ver src/components/faq/data.ts
 * para saber como ele chega ao navegador sem o campo `confirmar`). Cada
 * pergunta tem âncora própria: /perguntas-frequentes#carencia.
 */

export const route: RouteMeta = {
  title: 'Perguntas frequentes sobre plano funerário | Fênix Funerária',
  description:
    'Perguntas frequentes sobre plano funerário: preços, carência, dependentes, translado, velório e o que fazer no falecimento. Busque a sua dúvida.',
  breadcrumb: 'Perguntas frequentes',
  sitemap: { priority: 0.8, changefreq: 'monthly' },
};

// As 50 perguntas. Elas só existem como FAQPage aqui — as demais páginas têm
// perguntas próprias, para o mesmo texto não se repetir entre páginas.
export const jsonLd = [faqJsonLd(ENTRIES, '/perguntas-frequentes')];

export default function PerguntasFrequentesPage() {
  return (
    <PageShell
      eyebrow="Tire suas dúvidas"
      title="Perguntas frequentes sobre plano funerário"
      lead="Reunimos as perguntas frequentes sobre plano funerário que as famílias mais nos fazem: preços, carência, dependentes, translado, velório e o que fazer na hora do falecimento. Busque pela sua dúvida ou escolha um assunto."
      width="prose"
      cta={{
        title: 'Não encontrou a sua dúvida?',
        text: 'Fale com a gente. O plantão atende 24 horas por dia, todos os dias — por telefone ou WhatsApp, a equipe responde na hora.',
        whatsappMessage: 'Olá! Tenho uma dúvida sobre o plano funerário que não encontrei nas perguntas frequentes do site.',
      }}
    >
      <FaqCentral />
    </PageShell>
  );
}
