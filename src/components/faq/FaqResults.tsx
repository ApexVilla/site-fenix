import { memo } from 'react';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from '../../ui';
import { PHONE, PHONE_E164, UNITS } from '../../data/site';
import { CATEGORY_BY_ID, ENTRY_BY_ID } from './data';
import { FaqItem } from './FaqItem';
import type { HighlightSpec } from './text';

/** Resultados da busca, do mais para o menos relevante, com os termos destacados. */
export const FaqResults = memo(function FaqResults({
  ids,
  highlight,
  showCategory,
}: {
  ids: readonly string[];
  highlight: HighlightSpec;
  showCategory: boolean;
}) {
  return (
    <div className="rounded-2xl bg-white shadow-premium px-5 md:px-7 divide-y divide-gray-100">
      {ids.map((id, index) => {
        const entry = ENTRY_BY_ID.get(id);
        if (!entry) return null;
        return (
          <FaqItem
            key={id}
            entry={entry}
            // O primeiro resultado já vem aberto: quase sempre é a resposta procurada.
            open={index === 0}
            highlight={highlight}
            categoryLabel={showCategory ? CATEGORY_BY_ID.get(entry.category)?.label : undefined}
          />
        );
      })}
    </div>
  );
});

/** WhatsApp da matriz, com a dúvida digitada já escrita na mensagem. */
export function whatsappDoubtLink(query: string) {
  const text = `Olá! Procurei no site e não encontrei resposta para esta dúvida: "${query}". Podem me ajudar?`;
  return `https://wa.me/${UNITS[0].whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Nada encontrado: em vez de um beco sem saída, o caminho para falar com uma pessoa. */
export function FaqNoResults({
  query,
  otherCategories,
  onSearchAll,
  onClear,
}: {
  query: string;
  /** quantos resultados existem fora da categoria escolhida */
  otherCategories: number;
  onSearchAll: () => void;
  onClear: () => void;
}) {
  return (
    <div className="rounded-2xl bg-white shadow-premium px-5 py-8 md:px-8 md:py-10">
      <h2 className="font-serif text-2xl text-text-main leading-tight">Não encontramos essa resposta por aqui</h2>
      {otherCategories > 0 ? (
        <p className="mt-3 text-text-main leading-relaxed text-pretty">
          Nesta categoria não há resposta para <strong className="break-words">“{query}”</strong>, mas{' '}
          {otherCategories === 1 ? 'existe 1 pergunta' : `existem ${otherCategories} perguntas`} sobre isso em outras categorias.
        </p>
      ) : (
        <p className="mt-3 text-text-main leading-relaxed text-pretty">
          Tudo bem — nem toda dúvida cabe em uma lista. Nossa equipe responde na hora, a qualquer hora do dia ou da noite. Se preferir, tente
          outra palavra, como “carência” ou “dependentes”.
        </p>
      )}

      <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">
        {otherCategories > 0 && (
          <button
            type="button"
            onClick={onSearchAll}
            className="inline-flex items-center justify-center min-h-[52px] px-6 rounded-2xl bg-primary text-white font-bold hover:bg-primary-dark transition-colors cursor-pointer"
          >
            Buscar em todas as categorias
          </button>
        )}
        <a
          href={`tel:${PHONE_E164}`}
          className={`inline-flex items-center justify-center gap-3 min-h-[52px] px-6 rounded-2xl font-bold transition-colors ${
            otherCategories > 0 ? 'border-2 border-primary/25 text-primary hover:bg-bg-light' : 'bg-primary text-white hover:bg-primary-dark'
          }`}
        >
          <Phone size={20} aria-hidden="true" />
          <span>
            Ligar 24h · <span className="tabular">{PHONE}</span>
          </span>
        </a>
        <a
          href={whatsappDoubtLink(query)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-3 min-h-[52px] px-6 rounded-2xl bg-whatsapp text-text-main font-bold hover:brightness-105 transition"
        >
          <WhatsAppIcon size={22} />
          Falar no WhatsApp
        </a>
      </div>

      <button
        type="button"
        onClick={onClear}
        className="mt-4 inline-flex items-center min-h-[48px] font-bold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary cursor-pointer"
      >
        Limpar a busca e ver todas as perguntas
      </button>
    </div>
  );
}
