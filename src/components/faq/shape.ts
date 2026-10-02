import type { FaqCategory, FaqEntry } from '../../data/faqCentral';

/**
 * Formato PÚBLICO da central de perguntas: o que pode ir para o navegador.
 *
 * `src/data/faqCentral.ts` guarda também o campo `confirmar` (pendências a
 * validar com o cliente), que nunca pode ser publicado. `toPublic` copia campo
 * a campo — o que não está listado aqui não sai.
 */

export interface PublicFaqCategory {
  id: string;
  label: string;
  description: string;
}

export interface PublicFaqEntry {
  id: string;
  category: string;
  question: string;
  answer: string;
  keywords: string[];
  links?: { label: string; href: string }[];
}

export interface PublicFaq {
  categories: PublicFaqCategory[];
  entries: PublicFaqEntry[];
}

export function toPublic(categories: readonly FaqCategory[], entries: readonly FaqEntry[]): PublicFaq {
  return {
    categories: categories.map((c) => ({ id: c.id, label: c.label, description: c.description })),
    entries: entries.map((e) => ({
      id: e.id,
      category: e.category,
      question: e.question,
      answer: e.answer,
      keywords: [...e.keywords],
      ...(e.links?.length ? { links: e.links.map((l) => ({ label: l.label, href: l.href })) } : {}),
    })),
  };
}
