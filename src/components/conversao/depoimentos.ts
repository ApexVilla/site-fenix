/**
 * Depoimentos exibidos na home (src/sections/Testimonials.tsx).
 *
 * ATENÇÃO — PENDÊNCIA EM ABERTO: os quatro depoimentos abaixo já estavam no
 * site, mas a Fênix ainda NÃO confirmou que são de clientes reais, com
 * autorização para publicar nome e cidade (ver content/confirmar/conversao.md).
 * Não acrescente nenhum texto que não tenha vindo de um cliente de verdade.
 *
 * Para trocar pelos reais: substitua a lista. A seção aceita qualquer
 * quantidade (o ideal são 6 ou mais). `origem` e `url` mostram de onde veio a
 * avaliação ("Avaliação no Google"); `nota` (1 a 5) desenha as estrelas — só
 * preencha com a nota que o cliente realmente deu.
 *
 * Para esconder a seção inteira (e o link "Depoimentos" do rodapé): mude
 * EXIBIR_DEPOIMENTOS para `false`, ou deixe a lista vazia.
 */

export interface Depoimento {
  texto: string;
  autor: string;
  /** "Catalão, GO" */
  cidade: string;
  /** De onde veio a avaliação, quando pública */
  origem?: 'Google' | 'Facebook' | 'Instagram';
  /** Link para a avaliação original */
  url?: string;
  /** Nota dada pelo cliente (1 a 5). Sem ela, nenhuma estrela é desenhada. */
  nota?: 1 | 2 | 3 | 4 | 5;
}

/** Interruptor único da seção de depoimentos. */
export const EXIBIR_DEPOIMENTOS = true;

const LISTA: readonly Depoimento[] = [
  { texto: 'Em um momento de tanta dor, a equipe da Fênix foi um verdadeiro anjo. Cuidaram de tudo com delicadeza e profissionalismo que nos trouxe muita paz.', autor: 'Maria Aparecida', cidade: 'Aparecida de Goiânia, GO' },
  { texto: 'A transparência e o respeito com que fomos tratados fizeram toda a diferença. A estrutura é impecável e o atendimento verdadeiramente humanizado.', autor: 'José Carlos Mendes', cidade: 'Catalão, GO' },
  { texto: 'Não precisamos nos preocupar com nenhuma burocracia. Resolveram tudo de forma rápida e discreta, permitindo que focássemos na nossa despedida.', autor: 'Ana Paula Ferreira', cidade: 'Ipameri, GO' },
  { texto: 'A Fênix nos acolheu como família. O suporte durante todo o processo foi fundamental para nossa tranquilidade. Recomendo de coração.', autor: 'Roberto Santos', cidade: 'Goiânia, GO' },
];

/** O que a seção realmente mostra. Lista vazia → a seção não é renderizada. */
export const DEPOIMENTOS: readonly Depoimento[] = EXIBIR_DEPOIMENTOS ? LISTA : [];
