import type { RouteMeta } from '../seo';
import { navigate } from '../router';
import InscricaoDigital from '../InscricaoDigital';

export const route: RouteMeta = {
  title: 'Inscrição Digital do Plano Funerário | Fênix Funerária',
  description:
    'Faça a adesão ao plano funerário Fênix ou Ônix pela internet, em poucos minutos. Preencha os dados do titular e dos dependentes e finalize direto pelo WhatsApp, sem sair de casa.',
  breadcrumb: 'Inscrição Digital',
  sitemap: { priority: 0.9, changefreq: 'monthly' },
};

export default function InscricaoPage() {
  return <InscricaoDigital onBack={() => navigate('/')} />;
}
