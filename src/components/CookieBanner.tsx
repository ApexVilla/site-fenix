import React, { useEffect, useRef, useState } from 'react';
import { GA4_ID, META_PIXEL_ID } from '../analytics';
import { gravarEscolha, lerEscolha } from '../consentimento';

/* Aviso de cookies. Só existe quando há medição configurada (GA4_ID ou META_PIXEL_ID): sem elas o site usa só o
   que é essencial e não precisa perguntar. «Aceitar» e «Recusar» têm o mesmo tamanho, a mesma cor de destaque e o
   mesmo peso; recusar não tira nada da página. A pessoa muda de ideia pelo rodapé («Preferências de cookies»). */

const botao =
  'min-h-[48px] px-6 py-3 rounded-xl font-bold border-2 border-primary text-primary bg-white hover:bg-primary hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2';

export default function CookieBanner() {
  const [aberto, setAberto] = useState(false);
  const aceitarRef = useRef<HTMLButtonElement>(null);
  const configurado = Boolean(GA4_ID || META_PIXEL_ID);

  useEffect(() => {
    if (!configurado) return;
    setAberto(lerEscolha() === null);
    const reabrir = () => setAberto(true);
    window.addEventListener('fenix:cookies:abrir', reabrir);
    return () => window.removeEventListener('fenix:cookies:abrir', reabrir);
  }, [configurado]);

  useEffect(() => {
    if (aberto) aceitarRef.current?.focus({ preventScroll: true });
  }, [aberto]);

  if (!configurado || !aberto) return null;

  const escolher = (aceitou: boolean) => {
    gravarEscolha(aceitou);
    setAberto(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookies-titulo"
      aria-describedby="cookies-texto"
      className="fixed inset-x-3 bottom-3 z-[9990] max-w-3xl mx-auto bg-white border border-gray-300 rounded-2xl shadow-volumetric p-5 sm:p-6"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setAberto(false);
      }}
    >
      <h2 id="cookies-titulo" className="text-lg font-serif font-bold text-text-main mb-1">Cookies e medição</h2>
      <p id="cookies-texto" className="text-sm text-text-soft leading-relaxed mb-4">
        Usamos medição (Google Analytics e Meta) para entender quais páginas ajudam as famílias e para medir nossos
        anúncios, e também anotamos no sistema da Fênix, de forma anônima, as páginas vistas e os cliques no WhatsApp,
        no telefone e no mapa. Tudo isso só funciona se você aceitar. Recusando, o site funciona do mesmo jeito. Veja os
        detalhes na{' '}
        <a href="/privacidad#cookies" className="text-primary font-bold underline underline-offset-2">Política de Privacidade</a>.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <button ref={aceitarRef} type="button" className={botao} onClick={() => escolher(true)}>Aceitar</button>
        <button type="button" className={botao} onClick={() => escolher(false)}>Recusar</button>
      </div>
    </div>
  );
}
