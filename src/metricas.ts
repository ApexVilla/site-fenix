/* Métricas próprias do site → CRM da Fênix (PRJ-000847, fase 2).
 *
 * Só enviamos DEPOIS do aceite do aviso de cookies (src/consentimento.ts) e só o que o relatório do CRM usa:
 * tipo do evento, caminho da página, unidade, plano e a origem da visita (UTM da primeira página ou site de onde veio).
 * Não enviamos IP (o servidor não guarda), texto digitado, nem identificador de pessoa: a «sessão» é um sorteio
 * deste navegador, vale até fechar a aba e não liga a ninguém.
 * Falha de rede é ignorada: medição nunca atrapalha a página nem o WhatsApp. */

import { medicaoPermitida } from './consentimento';

const ENDPOINT = '/api/site-eventos';
const CHAVE_SESSAO = 'fenix_sessao';
const MAX_LOTE = 20;
const ESPERA_MS = 1500;

/** Mesmos tipos aceitos pelo servidor (SiteEventos::TIPOS); o resto nem sai do navegador. */
const TIPOS = new Set([
  'page_view', 'clique_whatsapp', 'clique_telefone', 'clique_como_chegar', 'abrir_whatsapp',
  'envio_formulario', 'clique_proposta_plano_fenix', 'clique_proposta_plano_ametista',
]);

interface Sessao {
  id: string;
  utm: Record<string, string>;
  referrer: string;
}

interface Evento {
  tipo: string;
  pagina?: string;
  unidade?: string;
  plano?: string;
  origem?: string;
}

const UTM_CHAVES = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

function novoId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

/** A sessão nasce na primeira chamada com consentimento: guarda a origem da visita (UTM e site de onde veio). */
function sessao(): Sessao | null {
  try {
    const guardada = window.sessionStorage.getItem(CHAVE_SESSAO);
    if (guardada) return JSON.parse(guardada) as Sessao;
    const url = new URL(window.location.href);
    const utm: Record<string, string> = {};
    for (const k of UTM_CHAVES) {
      const v = url.searchParams.get(k);
      if (v) utm[k] = v.slice(0, 100);
    }
    let referrer = '';
    try {
      const r = document.referrer ? new URL(document.referrer) : null;
      if (r && r.hostname !== window.location.hostname) referrer = r.hostname;
    } catch {
      /* referrer inválido */
    }
    const nova: Sessao = { id: novoId(), utm, referrer };
    window.sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify(nova));
    return nova;
  } catch {
    return null;
  }
}

let fila: Evento[] = [];
let relogio: number | undefined;

function enviar(usarBeacon: boolean): void {
  if (fila.length === 0) return;
  const s = sessao();
  const lote = fila.slice(0, MAX_LOTE);
  fila = fila.slice(MAX_LOTE);
  if (!s || !medicaoPermitida()) return;
  const corpo = JSON.stringify({ sessao: s.id, utm: s.utm, referrer: s.referrer, eventos: lote });
  try {
    if (usarBeacon && 'sendBeacon' in navigator && navigator.sendBeacon(ENDPOINT, new Blob([corpo], { type: 'application/json' }))) return;
    void fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: corpo, keepalive: true }).catch(() => {});
  } catch {
    /* sem rede, bloqueador… */
  }
  if (fila.length > 0) enviar(usarBeacon);
}

/** Entra na fila (e sai em até 1,5 s, em lote). Sem aceite dos cookies não faz nada. */
export function registrarMetrica(tipo: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined' || !TIPOS.has(tipo) || !medicaoPermitida()) return;
  const txt = (v: unknown, max: number): string | undefined => (typeof v === 'string' && v ? v.slice(0, max) : undefined);
  fila.push({
    tipo,
    pagina: txt(params.pagina, 200) ?? window.location.pathname,
    unidade: txt(params.unidade, 20),
    plano: txt(params.plano, 40),
    origem: txt(params.origem, 60),
  });
  if (fila.length >= MAX_LOTE) {
    enviar(false);
    return;
  }
  window.clearTimeout(relogio);
  relogio = window.setTimeout(() => enviar(false), ESPERA_MS);
}

/** Ao aceitar, conta a página em que a pessoa está (o page_view de antes do aceite não foi enviado). */
export function aoAceitarMedicao(): void {
  registrarMetrica('page_view', { pagina: window.location.pathname });
}

/** Ao fechar a aba, o que sobrou na fila sai por beacon. */
export function ligarEnvioAoSair(): () => void {
  const sair = () => {
    if (document.visibilityState === 'hidden') {
      window.clearTimeout(relogio);
      enviar(true);
    }
  };
  document.addEventListener('visibilitychange', sair);
  return () => document.removeEventListener('visibilitychange', sair);
}

/** Recusar depois de aceitar: esquece a fila e a sessão. */
export function esquecerMetricas(): void {
  fila = [];
  window.clearTimeout(relogio);
  try {
    window.sessionStorage.removeItem(CHAVE_SESSAO);
  } catch {
    /* nada a apagar */
  }
}
