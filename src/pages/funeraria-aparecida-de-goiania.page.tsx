import UnitPage from '../components/unidades/UnitPage';
import { UNIT_PATHS, getUnit, unitFaq, unitJsonLd, unitRoute } from '../components/unidades/dados';
import { faqJsonLd } from '../jsonld';
import type { RouteMeta } from '../seo';

/* Página da unidade — todo o conteúdo vem de src/data/site.ts e de
   src/components/unidades/. Este arquivo só escolhe a unidade. */

const unit = getUnit('aparecida');

export const route: RouteMeta = unitRoute('aparecida');

export const jsonLd = [unitJsonLd(unit), faqJsonLd(unitFaq(unit), UNIT_PATHS.aparecida)];

export default function FunerariaAparecida() {
  return <UnitPage id="aparecida" />;
}
