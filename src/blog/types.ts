import type { ImageName } from '../SmartImage';

/** Metadados de um post — é só isto que a listagem carrega. */
export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  /** AAAA-MM-DD */
  date: string;
  updated: string;
  /** Datas por extenso, formatadas no build ("2 de outubro de 2026") */
  dateLabel: string;
  updatedLabel: string;
  category: string;
  categorySlug: string;
  cover: ImageName;
  coverAlt: string;
  author: string;
  /** Minutos */
  readingTime: number;
}

export interface TocItem {
  id: string;
  text: string;
}

/** Corpo de um post, já em HTML — um pedaço de JavaScript por post. */
export interface PostContent {
  html: string;
  /** Os `h2` do corpo, para o índice */
  toc: TocItem[];
  faq: { question: string; answer: string }[];
}
