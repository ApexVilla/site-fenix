/* Escolha de cookies e medição (LGPD, art. 8º: o consentimento precisa de prova).
 *
 * Guardamos só a ESCOLHA, no próprio aparelho (localStorage): data, se a medição foi aceita e a versão do aviso.
 * Nenhum script de terceiro (Google Analytics, Meta Pixel) carrega antes de `medicao === true`.
 * Mudou o aviso? Suba VERSAO_AVISO: a pessoa é perguntada de novo. */

export const VERSAO_AVISO = '2026-12-15';
const CHAVE = 'fenix_consentimento';

export interface Escolha {
  versao: string;
  /** ISO 8601 do momento da escolha. */
  em: string;
  /** true = aceitou a medição (analytics e anúncios); false = recusou. */
  medicao: boolean;
}

export function lerEscolha(): Escolha | null {
  try {
    const bruto = window.localStorage.getItem(CHAVE);
    if (!bruto) return null;
    const e = JSON.parse(bruto) as Partial<Escolha>;
    if (e.versao !== VERSAO_AVISO || typeof e.medicao !== 'boolean' || typeof e.em !== 'string') return null;
    return e as Escolha;
  } catch {
    return null;
  }
}

export function gravarEscolha(medicao: boolean): Escolha {
  const escolha: Escolha = { versao: VERSAO_AVISO, em: new Date().toISOString(), medicao };
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(escolha));
  } catch {
    /* navegação privada sem armazenamento: vale nesta visita */
  }
  window.dispatchEvent(new CustomEvent('fenix:consentimento', { detail: escolha }));
  return escolha;
}

export const medicaoPermitida = (): boolean => lerEscolha()?.medicao === true;

/** Reabre o aviso (link «Preferências de cookies» do rodapé). */
export const pedirPreferencias = (): void => {
  window.dispatchEvent(new CustomEvent('fenix:cookies:abrir'));
};
