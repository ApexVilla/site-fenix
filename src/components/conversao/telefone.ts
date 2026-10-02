/* Telefone brasileiro: máscara enquanto digita e validação no envio. */

/** Só os dígitos, sem o DDI 55 quando a pessoa cola o número completo. */
export function digitosTelefone(valor: string): string {
  let d = valor.replace(/\D/g, '');
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
  if (d.length > 10 && d.startsWith('0')) d = d.slice(1);
  return d.slice(0, 11);
}

/** "(62) 99999-0000" (celular) ou "(62) 3283-0202" (fixo), conforme a quantidade de dígitos. */
export function mascaraTelefone(valor: string): string {
  const d = digitosTelefone(valor);
  if (!d) return '';
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/**
 * Válido quando tem DDD + número: 10 dígitos (fixo) ou 11 (celular, começando
 * por 9). DDD brasileiro não tem zero em nenhuma das duas casas.
 */
export function telefoneValido(valor: string): boolean {
  const d = digitosTelefone(valor);
  if (d.length !== 10 && d.length !== 11) return false;
  if (!/^[1-9][1-9]/.test(d)) return false;
  if (/^(\d)\1+$/.test(d)) return false;
  return d.length === 11 ? d[2] === '9' : /[2-8]/.test(d[2]);
}
