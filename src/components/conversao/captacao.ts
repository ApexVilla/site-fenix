/* Envio do pedido de proposta ao sistema da Fênix (CRM).
 *
 * O formulário continua abrindo o WhatsApp da unidade, como sempre. Isto acontece ANTES, em paralelo: o pedido
 * entra no CRM como contato + oportunidade, com a prova do consentimento, para a equipe atender mesmo que a
 * pessoa feche o WhatsApp sem enviar.
 *
 * A página é estática e não guarda segredo: o navegador chama `/api/captacao` no próprio site e o nginx
 * (deploy/fenix/nginx) acrescenta a credencial e repassa ao CRM. Falha aqui NUNCA bloqueia o WhatsApp.
 */

/** Texto exato do consentimento exibido ao lado da caixa. É o que o CRM guarda como prova. */
export const TEXTO_CONSENTIMENTO =
  'Li e aceito a Política de Privacidade e autorizo a Fênix Funerária a usar estes dados para responder ao meu pedido.';

const UTM_CHAVES = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;

export interface PedidoCaptacao {
  nome: string;
  telefone: string;
  email?: string;
  /** Campos extras do formulário: viram parâmetros `fenix_*` na origem, para relatório por plano/cidade. */
  extras?: Record<string, string | undefined>;
}

/** Endereço da página com os parâmetros extras, sem fragmento. Só http(s), como o CRM exige. */
function origemUrl(extras: PedidoCaptacao['extras']): string | undefined {
  try {
    const url = new URL(window.location.href);
    url.hash = '';
    for (const [chave, valor] of Object.entries(extras ?? {})) {
      const limpo = (valor ?? '').trim().slice(0, 80);
      if (limpo) url.searchParams.set(`fenix_${chave}`, limpo);
    }
    return /^https?:$/.test(url.protocol) ? url.toString().slice(0, 1900) : undefined;
  } catch {
    return undefined;
  }
}

/** UTM do endereço atual (só o que a pessoa trouxe na URL) e a página de origem do clique. */
function utmAtual(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  for (const chave of UTM_CHAVES) {
    const valor = params.get(chave)?.trim();
    if (valor) utm[chave] = valor.slice(0, 300);
  }
  if (document.referrer) {
    try {
      const ref = new URL(document.referrer);
      if (ref.hostname !== window.location.hostname) utm.referrer = ref.origin;
    } catch {
      /* referrer inválido: ignora */
    }
  }
  return utm;
}

/** Devolve true se o CRM confirmou (200/201). Qualquer erro, recusa ou demora devolve false. */
export async function enviarCaptacao(pedido: PedidoCaptacao): Promise<boolean> {
  const controle = new AbortController();
  const limite = window.setTimeout(() => controle.abort(), 8000);
  try {
    const resposta = await fetch('/api/captacao', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      signal: controle.signal,
      keepalive: true,
      body: JSON.stringify({
        nome: pedido.nome.trim(),
        telefone: pedido.telefone.trim(),
        email: pedido.email?.trim() || undefined,
        consentimento: true,
        origem_url: origemUrl(pedido.extras),
        utm: utmAtual(),
        user_agent: navigator.userAgent.slice(0, 500),
      }),
    });
    return resposta.status === 200 || resposta.status === 201;
  } catch {
    return false;
  } finally {
    window.clearTimeout(limite);
  }
}
