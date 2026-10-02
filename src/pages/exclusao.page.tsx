import type { RouteMeta } from '../seo';
import { navigate } from '../router';
import DataDeletion from '../DataDeletion';

// Página exigida pela LGPD e pelas lojas de aplicativos; não disputa ranking.
// Os endereços alternativos (/deletion, /eliminacao…) estão em ALIASES, src/routes.tsx.
export const route: RouteMeta = {
  title: 'Exclusão de Dados Pessoais | Fênix Funerária',
  description:
    'Solicite a exclusão dos seus dados pessoais e da sua conta do aplicativo Fênix Cliente nos sistemas da Fênix Funerária, conforme os direitos garantidos pela Lei Geral de Proteção de Dados (LGPD).',
  breadcrumb: 'Exclusão de Dados',
  noindex: true,
};

export default function ExclusaoPage() {
  return <DataDeletion onBack={() => navigate('/')} />;
}
