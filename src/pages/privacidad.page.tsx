import type { RouteMeta } from '../seo';
import { navigate } from '../router';
import PrivacyPolicy from '../PrivacyPolicy';

export const route: RouteMeta = {
  title: 'Política de Privacidade | Fênix Funerária',
  description:
    'Como a Fênix Funerária coleta, usa e protege os dados de titulares e dependentes no site e no aplicativo Fênix Cliente, conforme a LGPD.',
  breadcrumb: 'Política de Privacidade',
  sitemap: { priority: 0.3, changefreq: 'yearly' },
};

export default function PrivacidadePage() {
  return <PrivacyPolicy onBack={() => navigate('/')} />;
}
