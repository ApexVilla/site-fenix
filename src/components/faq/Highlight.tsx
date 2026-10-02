import React, { Fragment, memo } from 'react';
import { findRanges, type HighlightSpec } from './text';

/**
 * Texto com os termos da busca marcados em <mark>.
 *
 * O texto entra sempre como nó de texto do React (escapado) — nada de
 * dangerouslySetInnerHTML: o que o visitante digita nunca vira HTML.
 */
export const Highlight = memo(function Highlight({ text, spec }: { text: string; spec: HighlightSpec | null }) {
  if (!spec) return <>{text}</>;
  const ranges = findRanges(text, spec);
  if (!ranges.length) return <>{text}</>;

  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  for (const [start, end] of ranges) {
    if (start > cursor) nodes.push(<Fragment key={`t${cursor}`}>{text.slice(cursor, start)}</Fragment>);
    nodes.push(
      <mark key={`m${start}`} className="bg-gold/35 text-inherit rounded-sm px-0.5 -mx-0.5">
        {text.slice(start, end)}
      </mark>,
    );
    cursor = end;
  }
  if (cursor < text.length) nodes.push(<Fragment key={`t${cursor}`}>{text.slice(cursor)}</Fragment>);
  return <>{nodes}</>;
});
