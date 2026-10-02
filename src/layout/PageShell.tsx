import React, { useId } from 'react';
import { ChevronRight, Phone, ArrowRight } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingContact from '../FloatingContact';
import WhatsAppLink from '../components/conversao/WhatsAppLink';
import type { ContextoWhatsApp, UnidadeId } from '../components/conversao/whatsapp';
import { SectionLabel, WhatsAppIcon } from '../ui';
import { useRoute } from '../router';
import { PHONE, PHONE_E164, UNITS } from '../data/site';

/**
 * Moldura das páginas internas (planos, unidades, serviços, guias, blog…).
 *
 *   <PageShell eyebrow="Planos" title="Plano Fênix" lead="Resumo em uma frase.">
 *     <Prose> ...texto longo... </Prose>
 *   </PageShell>
 *
 * Entrega barra do topo, faixa de título com o H1 (um por página), trilha de
 * navegação visível, área de conteúdo, bloco de contato no fim, rodapé e botão
 * flutuante do WhatsApp. A trilha vem dos metadados da rota (`breadcrumb` e
 * `parents` em `route`) — a mesma fonte do BreadcrumbList do JSON-LD.
 *
 * O link "pular para o conteúdo" e a barra fixa de contato do celular vêm do
 * App (valem para todas as páginas); o alvo do link é o `<main id="conteudo">`
 * daqui.
 */

export interface PageShellProps {
  /** Texto do H1 */
  title: React.ReactNode;
  /** Etiqueta curta acima do título (ex.: "Planos", "Guia") */
  eyebrow?: string;
  /** Parágrafo de abertura, dentro da faixa de título */
  lead?: React.ReactNode;
  /** Largura do conteúdo: "prose" para texto corrido, "wide" para grades e tabelas */
  width?: 'prose' | 'wide';
  /** Bloco de contato no fim: `false` esconde; um objeto ajusta os textos */
  cta?: false | CtaBlockProps;
  /** Conteúdo extra dentro da faixa de título, logo depois do H1 e do `lead` (ex.: botões de plantão na primeira dobra) */
  heroExtra?: React.ReactNode;
  children: React.ReactNode;
}

export default function PageShell({ title, eyebrow, lead, width = 'wide', cta, heroExtra, children }: PageShellProps) {
  return (
    <div className="font-sans text-text-main bg-bg-light min-h-screen flex flex-col">
      <Navbar />

      <main id="conteudo" tabIndex={-1} className="flex-grow focus:outline-none">
        <header className="page-hero">
          <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-36 pb-14 md:pt-44 md:pb-20">
            <Breadcrumbs />
            {eyebrow && <SectionLabel tone="dark">{eyebrow}</SectionLabel>}
            <h1 className="text-[2rem] sm:text-5xl lg:text-6xl font-serif text-white leading-[1.1] tracking-[-0.02em] text-balance max-w-4xl">
              {title}
            </h1>
            {lead && <p className="mt-6 text-base sm:text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl text-pretty">{lead}</p>}
            {heroExtra && <div className="mt-8">{heroExtra}</div>}
          </div>
        </header>

        <div className={`mx-auto px-5 lg:px-8 py-12 md:py-20 ${width === 'prose' ? 'max-w-3xl' : 'max-w-7xl'}`}>
          {children}
        </div>

        {cta !== false && (
          <div className="max-w-7xl mx-auto px-5 lg:px-8 pb-16 md:pb-24">
            <CtaBlock {...cta} />
          </div>
        )}
      </main>

      <Footer />
      <FloatingContact />
    </div>
  );
}

/* ========== TRILHA DE NAVEGAÇÃO ========== */

/** Trilha visível. Lê a rota atual; pode ser usada fora da faixa de título com `tone="light"`. */
export function Breadcrumbs({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { crumbs } = useRoute();
  if (crumbs.length < 2) return null;
  const dark = tone === 'dark';

  return (
    <nav aria-label="Trilha de navegação" className="mb-6">
      <ol className={`flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm ${dark ? 'text-white/75' : 'text-text-soft'}`}>
        {crumbs.map((crumb, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight size={14} aria-hidden="true" className="opacity-60" />}
              {last ? (
                <span aria-current="page" className={`font-bold ${dark ? 'text-white' : 'text-text-main'}`}>{crumb.name}</span>
              ) : (
                <a href={crumb.path} className={`inline-flex items-center min-h-[48px] underline-offset-4 hover:underline ${dark ? 'hover:text-white' : 'hover:text-primary'}`}>
                  {crumb.name}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ========== TEXTO LONGO ========== */

/** Tipografia de texto corrido (títulos, parágrafos, listas, links, tabelas). Estilos em `.prose-fenix`, index.css. */
export function Prose({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`prose-fenix ${className}`}>{children}</div>;
}

/* ========== BLOCO DE CONTATO ========== */

export interface CtaBlockProps {
  title?: string;
  text?: string;
  /** Mensagem que já vai escrita no WhatsApp — varie por página (plano, unidade, urgência) */
  whatsappMessage?: string;
  /** Alternativa a `whatsappMessage`: usa a mensagem pronta do contexto (ver components/conversao/whatsapp.ts) */
  contexto?: ContextoWhatsApp;
  /** Com a unidade definida, telefone e WhatsApp vão direto para ela (sem seletor) */
  unidade?: UnidadeId;
  /** Mostra o botão "Conheça os planos" (padrão: sim) */
  showPlans?: boolean;
}

/** Ligar 24h · WhatsApp · Conhecer os planos. Use no fim de qualquer página. */
export function CtaBlock({
  title = 'Precisa de ajuda agora?',
  text = 'Nosso plantão atende 24 horas por dia, todos os dias. Ligue ou chame no WhatsApp — a equipe orienta a família em cada passo.',
  whatsappMessage,
  contexto = 'geral',
  unidade,
  showPlans = true,
}: CtaBlockProps) {
  // Um id por bloco: a página pode ter um no meio do texto e outro no fim.
  const titleId = useId();
  const unit = UNITS.find((u) => u.id === unidade);
  const plantao = unit ? unit.phones[0] : { tel: PHONE_E164, display: PHONE };

  return (
    <section aria-labelledby={titleId} className="on-dark rounded-[2rem] bg-primary text-white px-6 py-10 md:px-12 md:py-14 shadow-volumetric">
      <div className="max-w-3xl">
        <h2 id={titleId} className="font-serif text-2xl sm:text-3xl md:text-4xl leading-tight mb-4">{title}</h2>
        <p className="text-white/90 text-base md:text-lg leading-relaxed mb-8 text-pretty">{text}</p>
      </div>
      <div className="flex flex-col sm:flex-row flex-wrap gap-4">
        <a
          href={`tel:${plantao.tel}`}
          data-evento="clique_telefone"
          data-unidade={unit?.id ?? UNITS[0].id}
          data-contexto={contexto}
          data-origem="bloco-contato"
          className="inline-flex items-center justify-center gap-3 min-h-[52px] px-7 rounded-2xl bg-white text-primary font-bold hover:bg-bg-light transition-colors"
        >
          <Phone size={20} aria-hidden="true" />
          <span>Ligar 24h · <span className="tabular">{plantao.display}</span></span>
        </a>
        {/* Link de verdade para o WhatsApp (funciona sem JavaScript); com o
            site carregado, abre o seletor de unidade. */}
        <WhatsAppLink
          contexto={contexto}
          unidade={unidade}
          texto={whatsappMessage}
          origem="bloco-contato"
          className="inline-flex items-center justify-center gap-3 min-h-[52px] px-7 rounded-2xl bg-whatsapp text-text-main font-bold hover:brightness-105 transition cursor-pointer"
        >
          <WhatsAppIcon size={22} />
          Falar no WhatsApp
        </WhatsAppLink>
        {showPlans && (
          <a
            href="/planos"
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-2xl border-2 border-white/40 text-white font-bold hover:bg-white/10 transition-colors"
          >
            Conheça os planos <ArrowRight size={18} aria-hidden="true" />
          </a>
        )}
      </div>
    </section>
  );
}
