import React from 'react';
import { Check, Minus } from 'lucide-react';
import { PLANS } from '../../data/site';
import { PLAN_PATHS, comparisonRows, type ComparisonRow, type PlanId } from './planData';

/**
 * Tabela Fênix × Ametista, item a item, gerada de PLANS (src/data/site.ts).
 *
 * No celular (360 px) as três colunas cabem na tela: a largura é fixa
 * (`table-fixed`) e os rótulos compostos quebram depois da barra. A primeira
 * coluna é fixa (`sticky`) e a região rola sozinha se um dia um rótulo não
 * couber — a página nunca ganha rolagem horizontal.
 */

/** "Tanatopraxia/Embalsamamento" pode quebrar depois da barra. */
function breakable(label: string) {
  const parts = label.split('/');
  return parts.map((part, i) => (
    <React.Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <>
          /<wbr />
        </>
      )}
    </React.Fragment>
  ));
}

function Cell({ value, planName }: { value: boolean | string; planName: string }) {
  if (typeof value === 'string') return <span className="font-bold text-text-main tabular">{value}</span>;
  return value ? (
    <>
      <Check size={20} strokeWidth={3} aria-hidden="true" className="mx-auto text-primary" />
      <span className="sr-only">Incluído no {planName}</span>
    </>
  ) : (
    <>
      <Minus size={20} aria-hidden="true" className="mx-auto text-text-soft" />
      <span className="sr-only">Não incluído no {planName}</span>
    </>
  );
}

const onlyInLabel = (row: ComparisonRow) => {
  const plan = PLANS.find((p) => p.id === row.onlyIn);
  return plan ? `Só no ${plan.name}` : 'Muda de um plano para o outro';
};

export default function ComparisonTable() {
  const rows = comparisonRows();

  return (
    <div
      role="region"
      aria-labelledby="comparativo-legenda"
      tabIndex={0}
      className="overflow-x-auto rounded-3xl border border-gray-100 bg-white shadow-premium"
    >
      <table className="w-full table-fixed border-collapse text-sm sm:text-base">
        <caption id="comparativo-legenda" className="caption-top px-4 sm:px-6 py-4 text-left text-sm text-text-soft">
          Comparativo dos planos funerários da Fênix, item por item. As linhas destacadas são as que mudam de um plano para o outro.
        </caption>
        <colgroup>
          <col className="w-[44%] sm:w-1/2" />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr className="bg-primary text-white">
            <th scope="col" className="sticky left-0 z-10 bg-primary px-3 sm:px-6 py-4 text-left font-bold">
              Item
            </th>
            {PLANS.map((plan) => (
              <th key={plan.id} scope="col" className="px-2 sm:px-6 py-2 text-center font-bold">
                <a href={PLAN_PATHS[plan.id]} className="inline-flex items-center justify-center min-h-[48px] px-1 underline underline-offset-4 decoration-white/50 hover:decoration-white">
                  {plan.name}
                </a>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className={`border-t border-gray-100 ${row.differs ? 'bg-gold/15' : 'bg-white'}`}>
              <th
                scope="row"
                className={`sticky left-0 z-10 px-3 sm:px-6 py-3.5 text-left align-top font-normal text-text-main [overflow-wrap:anywhere] ${
                  row.differs ? 'bg-[color-mix(in_srgb,var(--color-gold)_15%,white)]' : 'bg-white'
                }`}
              >
                {breakable(row.label)}
                {row.differs && (
                  <span className="mt-1 block text-xs font-bold uppercase tracking-wide text-primary-dark">{onlyInLabel(row)}</span>
                )}
              </th>
              {PLANS.map((plan) => (
                <td key={plan.id} className="px-2 sm:px-6 py-3.5 text-center align-top [overflow-wrap:anywhere]">
                  <Cell value={row.values[plan.id as PlanId]} planName={plan.name} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
