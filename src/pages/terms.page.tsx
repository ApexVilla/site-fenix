import type { RouteMeta } from '../seo';
import { navigate } from '../router';
import TermsOfService from '../TermsOfService';

export const route: RouteMeta = {
  title: 'Termos de Uso | Fênix Funerária',
  description:
    'Termos e condições de uso do site, do aplicativo Fênix Cliente e dos serviços digitais da Fênix Funerária, incluindo a contratação de planos funerários pela inscrição digital.',
  breadcrumb: 'Termos de Uso',
  sitemap: { priority: 0.3, changefreq: 'yearly' },
};

export default function TermosPage() {
  return <TermsOfService onBack={() => navigate('/')} />;
}
