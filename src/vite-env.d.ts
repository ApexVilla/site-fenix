/// <reference types="vite/client" />

interface Window {
  /** Definida no script inline do index.html: revela o elemento ao entrar na tela. */
  __reveal?: (el: Element) => void;
}

declare module 'virtual:home-faq' {
  /** Perguntas `home: true` de src/data/faqCentral.ts, filtradas no build (ver vite.config.ts). */
  export const HOME_FAQ: { id: string; question: string; answer: string }[];
}
