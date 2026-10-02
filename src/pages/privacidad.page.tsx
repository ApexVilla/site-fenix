import type { RouteMeta } from '../seo';
import { navigate } from '../router';
import PrivacyPolicy from '../PrivacyPolicy';

export const route: RouteMeta = {
  title: 'Política de Privacidade | Fênix Funerária',
  description:
    'Como a Fênix Funerária coleta, usa, armazena e protege os dados pessoais dos titulares e dependentes dos planos funerários, no site e no aplicativo Fênix Cliente, em conformidade com a LGPD.',
  breadcrumb: 'Política de Privacidade',
  sitemap: { priority: 0.3, changefreq: 'yearly' },
};

export default function PrivacidadePage() {
  return <PrivacyPolicy onBack={() => navigate('/')} />;
}
