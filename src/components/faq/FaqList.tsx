import { memo } from 'react';
import { CATEGORIES, ENTRIES } from './data';
import { FaqItem } from './FaqItem';

/**
 * A central inteira: 50 perguntas agrupadas por categoria. É o que o build
 * grava no HTML e o que fica na tela sem JavaScript.
 *
 * `memo` + props simples: digitar na busca não redesenha estas 50 respostas.
 * O filtro por categoria só troca o atributo `hidden` das seções.
 */
export const FaqList = memo(function FaqList({ category }: { category: string | null }) {
  return (
    <div className="space-y-12">
      {CATEGORIES.map((cat) => {
        const entries = ENTRIES.filter((e) => e.category === cat.id);
        return (
          <section
            key={cat.id}
            id={`categoria-${cat.id}`}
            aria-labelledby={`categoria-${cat.id}-titulo`}
            hidden={category !== null && category !== cat.id}
            className="scroll-mt-28"
          >
            <h2 id={`categoria-${cat.id}-titulo`} className="font-serif text-2xl md:text-3xl text-text-main leading-tight">
              {cat.label}
            </h2>
            <p className="mt-2 mb-4 text-text-soft leading-relaxed">{cat.description}</p>
            <div className="rounded-2xl bg-white shadow-premium px-5 md:px-7 divide-y divide-gray-100">
              {entries.map((entry) => (
                <FaqItem key={entry.id} entry={entry} anchor />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
});
