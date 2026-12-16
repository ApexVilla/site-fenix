import { UNITS } from './data/site';
import { medicaoPermitida } from './consentimento';
import { aoAceitarMedicao, esquecerMetricas, ligarEnvioAoSair, registrarMetrica } from './metricas';

/**
 * Medição do site — camada única, sem biblioteca de terceiros.
 *
 * Todo evento vai para `window.dataLayer.push({ event, ...params })` e, se
 * existirem na página, para `gtag('event', …)` e `fbq('trackCustom', …)`.
 *
 * ┌──────────────────────────────────────────────────────────────────────┐
 * │ ONDE ENTRAM OS IDs (ponto único)                                     │
 * │ A Fênix ainda não informou os IDs do GA4 nem do Meta Pixel. Enquanto │
 * │ as constantes abaixo estiverem vazias, NENHUM script de terceiro é   │
 * │ carregado: os eventos só se acumulam em `window.dataLayer`.          │
 * │ Preenchidas, o aviso de cookies aparece (components/CookieBanner) e  │
 * │ os scripts só carregam se a pessoa ACEITAR (src/consentimento.ts),   │
 * │ depois da primeira interação. Pendência: content/confirmar/.         │
 * └──────────────────────────────────────────────────────────────────────┘
 */
export const GA4_ID = 'G-D2TMRFVSY6';
export const META_PIXEL_ID = '1672553031028589';

/**
 * Eventos:
 *  - clique_telefone        qualquer link `tel:`
 *  - clique_whatsapp        qualquer link para o WhatsApp (wa.me)
 *  - abrir_whatsapp         botão que abre o seletor de unidade (a conversa
 *                           em si é contada no clique_whatsapp seguinte)
 *  - clique_como_chegar     link de mapa
 *  - clique_proposta_plano_fenix / clique_proposta_plano_ametista
 *  - envio_formulario       formulário de proposta enviado (sem dados pessoais)
 *  - formulario_bloqueado   envio barrado pelo filtro de robôs
 *  - captacao_crm           pedido enviado ao CRM da Fênix (ok = true/false; sem dados pessoais)
 *  - page_view              troca de página sem recarregar
 *  - o que chegar pelo evento `fenix:evento` (ex.: busca da FAQ)
 *
 * Como marcar um link: `data-evento="clique_whatsapp" data-unidade="catalao"
 * data-contexto="plano-ametista"` (e, se quiser dizer em que parte da página o
 * botão está, `data-origem="rodape"`). Links `tel:` e `wa.me` sem `data-evento` são
 * reconhecidos sozinhos, e a unidade é deduzida pelo número.
 *
 * De qualquer lugar do código: `track('nome_do_evento', { ... })` ou
 * `window.dispatchEvent(new CustomEvent('fenix:evento', { detail: { nome, ...params } }))`.
 */

export type EventParams = Record<string, string | number | boolean | undefined>;

type Gtag = (...args: unknown[]) => void;
interface Fbq {
  (...args: unknown[]): void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: unknown;
  callMethod?: (...args: unknown[]) => void;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    fbq?: Fbq;
    _fbq?: Fbq;
    /** Cliques feitos antes de este módulo carregar (fila criada no index.html). */
    __fenixCliques?: MouseEvent[] | null;
  }
}

/** Identificador do evento, o mesmo que a Conversions API usará para a Meta não contar duas vezes. */
const idEvento = (): string =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

/** Registra um evento. Nunca lança erro: medição não pode quebrar a página. */
export function track(nome: string, params: EventParams = {}): void {
  if (typeof window === 'undefined' || !nome) return;
  const limpos: EventParams = {};
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== '') limpos[k] = v;
  registrarMetrica(nome, limpos);
  try {
    (window.dataLayer = window.dataLayer || []).push({ event: nome, ...limpos });
    if (typeof window.gtag === 'function') {
      window.gtag('event', nome, limpos);
      if (nome === 'envio_formulario') window.gtag('event', 'generate_lead', limpos);
    }
    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', nome, limpos);
      // Eventos padrão da Meta: são eles que o otimizador de anúncios entende.
      if (nome === 'envio_formulario') window.fbq('track', 'Lead', { content_name: String(limpos.plano ?? '') }, { eventID: idEvento() });
      else if (nome === 'clique_whatsapp' || nome === 'clique_telefone') window.fbq('track', 'Contact', {}, { eventID: idEvento() });
    }
  } catch {
    /* bloqueador de anúncios, extensão… segue a vida */
  }
}

/* ========== CLIQUES (delegação) ========== */

const soDigitos = (s: string) => s.replace(/\D/g, '');

/** Unidade dona de um telefone ou WhatsApp, pelo número. */
function unidadeDoNumero(numero: string): string | undefined {
  const n = soDigitos(numero);
  if (!n) return undefined;
  return UNITS.find(
    (u) => u.whatsapp === n || u.whatsappInscricao === n || u.phones.some((p) => soDigitos(p.tel) === n),
  )?.id;
}

function eventoDoLink(a: HTMLAnchorElement): { nome: string; unidade?: string } | null {
  const href = a.getAttribute('href') ?? '';
  if (href.startsWith('tel:')) {
    // 190, 192, 188…: números de emergência citados no guia e no blog. Não são
    // contato com a Fênix, então não contam como conversão.
    if (soDigitos(href).length <= 4) return null;
    return { nome: 'clique_telefone', unidade: unidadeDoNumero(href) };
  }
  if (/(^|\/\/)(wa\.me|api\.whatsapp\.com)\//.test(href)) {
    return { nome: 'clique_whatsapp', unidade: unidadeDoNumero(href.split('?')[0]) };
  }
  if (/google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps/.test(href)) return { nome: 'clique_como_chegar' };
  return null;
}

function registrarClique(event: Event, antesDoJs = false): void {
  const alvo = event.target as Element | null;
  if (!alvo?.closest) return;

  const marcado = alvo.closest<HTMLElement>('[data-evento]:not(form)');
  const link = alvo.closest<HTMLAnchorElement>('a[href]');
  const deduzido = link ? eventoDoLink(link) : null;
  let nome = marcado?.dataset.evento || deduzido?.nome;
  if (!nome) return;
  // Antes de o JavaScript chegar, o botão que abriria o seletor de unidade é
  // um link comum: o clique já levou a pessoa direto para a conversa.
  if (antesDoJs && nome === 'abrir_whatsapp' && deduzido) nome = deduzido.nome;

  const el = marcado ?? link!;
  track(nome, {
    unidade: el.dataset.unidade || deduzido?.unidade,
    contexto: el.dataset.contexto,
    origem: el.dataset.origem,
    pagina: window.location.pathname,
    // Só o rótulo visível; o endereço do link fica de fora porque o texto
    // pré-preenchido do WhatsApp pode conter o que a pessoa digitou.
    rotulo: (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80),
  });
}

const onClick = (event: Event) => registrarClique(event);

/* ========== FORMULÁRIOS ========== */

// Formulários validados pelo navegador podem só declarar `data-evento`; os
// validados por código (o de proposta) chamam `track()` depois de validar.
function onSubmit(event: Event): void {
  const form = event.target as HTMLFormElement | null;
  const nome = form?.dataset?.evento;
  if (!nome || form.hasAttribute('data-evento-manual')) return;
  track(nome, { contexto: form.dataset.contexto, pagina: window.location.pathname });
}

/* ========== EVENTOS VINDOS DE OUTROS MÓDULOS ========== */

function onCustom(event: Event): void {
  const detail = (event as CustomEvent<{ nome?: string } & EventParams>).detail;
  if (!detail || typeof detail.nome !== 'string') return;
  const { nome, ...params } = detail;
  track(nome, { pagina: window.location.pathname, ...params });
}

/* ========== SCRIPTS DE TERCEIROS (só com ID preenchido) ========== */

let tagsCarregadas = false;

function carregarTags(): void {
  if (tagsCarregadas || !medicaoPermitida()) return;
  tagsCarregadas = true;

  if (GA4_ID) {
    window.dataLayer = window.dataLayer || [];
    // O gtag.js lê objetos `arguments` da fila, não arrays.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID);
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
    document.head.appendChild(s);
  }

  if (META_PIXEL_ID && !window.fbq) {
    const fbq: Fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue!.push(args);
    };
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
    fbq('init', META_PIXEL_ID);
    fbq('track', 'PageView');
  }
}

/** Desliga a medição quando a pessoa recusa depois de ter aceitado: para de enviar e apaga os cookies dela. */
function revogarTags(): void {
  try {
    if (GA4_ID) (window as unknown as Record<string, unknown>)[`ga-disable-${GA4_ID}`] = true;
    if (typeof window.fbq === 'function') window.fbq('consent', 'revoke');
    for (const par of document.cookie.split(';')) {
      const nome = par.split('=')[0].trim();
      if (/^(_ga|_ga_.+|_gid|_gat.*|_fbp|_fbc)$/.test(nome)) {
        for (const dominio of [window.location.hostname, `.${window.location.hostname.replace(/^www\./, '')}`]) {
          document.cookie = `${nome}=; Max-Age=0; path=/; domain=${dominio}`;
        }
        document.cookie = `${nome}=; Max-Age=0; path=/`;
      }
    }
  } catch {
    /* sem cookie para apagar */
  }
}

/** Reativa o que foi desligado por uma recusa anterior (a pessoa mudou de ideia nas preferências). */
function reativarTags(): void {
  if (GA4_ID) delete (window as unknown as Record<string, unknown>)[`ga-disable-${GA4_ID}`];
  if (typeof window.fbq === 'function') window.fbq('consent', 'grant');
}

/**
 * Agenda os scripts de terceiros: SÓ com a escolha «aceitar» gravada (src/consentimento.ts), e depois da primeira
 * interação ou do ócio. Sem escolha ou com «recusar», nada de terceiro carrega. A escolha pode mudar a qualquer
 * momento (evento `fenix:consentimento`).
 */
function agendarTags(): () => void {
  if (!GA4_ID && !META_PIXEL_ID) return () => {};
  const aoEscolher = (event: Event) => {
    const aceitou = (event as CustomEvent<{ medicao: boolean }>).detail?.medicao === true;
    if (aceitou) {
      aoAceitarMedicao();
      if (tagsCarregadas) reativarTags();
      else carregarTags();
    } else {
      esquecerMetricas();
      if (tagsCarregadas) revogarTags();
    }
  };
  window.addEventListener('fenix:consentimento', aoEscolher);
  const parar = (...fns: Array<() => void>) => () => fns.forEach((f) => f());
  const semEscuta = () => window.removeEventListener('fenix:consentimento', aoEscolher);
  if (!medicaoPermitida()) return semEscuta;
  // Quem já tinha aceitado e abre o site de novo: a primeira página também conta (as trocas de página sem recarregar
  // entram por `track('page_view')`; o aceite no ato entra por `aoAceitarMedicao`).
  aoAceitarMedicao();
  const gatilhos = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
  const disparar = () => {
    gatilhos.forEach((g) => window.removeEventListener(g, disparar));
    carregarTags();
  };
  gatilhos.forEach((g) => window.addEventListener(g, disparar, { once: true, passive: true }));
  if ('requestIdleCallback' in window) window.requestIdleCallback(disparar, { timeout: 6000 });
  else setTimeout(disparar, 4000);
  return parar(semEscuta, () => gatilhos.forEach((g) => window.removeEventListener(g, disparar)));
}

/* ========== LIGAR / DESLIGAR ========== */

let ligado = false;

/** Liga a medição (chamado uma vez pelo App). Devolve a função que desliga. */
export function initAnalytics(): () => void {
  if (typeof window === 'undefined' || ligado) return () => {};
  ligado = true;
  window.dataLayer = window.dataLayer || [];

  // Cliques dados antes de o JavaScript chegar — quem liga para o plantão não
  // espera a página carregar. O index.html guardou; aqui eles são contados.
  const fila = window.__fenixCliques;
  window.__fenixCliques = null;
  fila?.forEach((e) => registrarClique(e, true));

  document.addEventListener('click', onClick, true);
  document.addEventListener('submit', onSubmit, true);
  window.addEventListener('fenix:evento', onCustom);
  const cancelarTags = agendarTags();
  const cancelarEnvio = ligarEnvioAoSair();

  return () => {
    ligado = false;
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('submit', onSubmit, true);
    window.removeEventListener('fenix:evento', onCustom);
    cancelarTags();
    cancelarEnvio();
  };
}
