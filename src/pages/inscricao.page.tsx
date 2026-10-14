import type { RouteMeta } from '../seo';
import { navigate } from '../router';
import InscricaoDigital from '../InscricaoDigital';

export const route: RouteMeta = {
  title: 'Inscrição Digital do Plano Funerário | Fênix Funerária',
  description:
    'Adesão ao plano funerário Fênix ou Ametista pela internet: preencha titular e dependentes em poucos minutos e finalize pelo WhatsApp.',
  breadcrumb: 'Inscrição Digital',
  sitemap: { priority: 0.9, changefreq: 'monthly' },
};

export default function InscricaoPage() {
  return <InscricaoDigital onBack={() => navigate('/')} />;
}
