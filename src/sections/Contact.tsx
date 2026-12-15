import React, { useEffect, useRef, useState } from 'react';
import { Phone, MapPin, Clock, Send, Instagram, Facebook, CheckCircle2 } from 'lucide-react';
import { FadeIn, SectionLabel, SectionTitle, WhatsAppIcon } from '../ui';
import WhatsAppModal from '../WhatsAppModal';
import WhatsAppLink from '../components/conversao/WhatsAppLink';
import { mascaraTelefone, telefoneValido } from '../components/conversao/telefone';
import { enviarCaptacao } from '../components/conversao/captacao';
import { track } from '../analytics';
import { PHONE, PHONE_E164, PLANS, SOCIAL, UNITS, formatPrice } from '../data/site';

/* Formulário de proposta. O envio monta a mensagem e abre o WhatsApp da
   unidade escolhida (WhatsAppModal). Em paralelo, o pedido segue para o CRM da
   Fênix (components/conversao/captacao.ts) para a equipe atender; se o CRM
   falhar, o WhatsApp abre do mesmo jeito.

   - Telefone com máscara e validação de DDD + número (10 ou 11 dígitos).
   - Erros por campo, ligados ao campo por `aria-describedby`; o foco vai para
     o primeiro campo com erro.
   - Consentimento (LGPD) obrigatório, com link para a política de privacidade.
   - Filtro de robôs sem CAPTCHA: um campo-isca invisível (quem o preenche não
     é gente) e um tempo mínimo entre abrir a página e enviar.
   - Depois de abrir o WhatsApp, uma mensagem de sucesso em `role="status"`. */

type Campo = 'name' | 'phone' | 'email' | 'consent';
type Erros = Partial<Record<Campo, string>>;

/** Menos que isto entre a página ficar pronta e o envio: ninguém digita tão rápido. */
const TEMPO_MINIMO_MS = 3000;

const inputClass =
  'w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-300 form-input bg-white aria-[invalid=true]:border-red-700';
const labelClass = 'block text-sm font-bold text-text-main mb-1';

const FieldError = ({ id, message }: { id: string; message?: string }) =>
  message ? (
    <p id={id} className="text-red-700 text-sm font-semibold mt-1.5">
      {message}
    </p>
  ) : null;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    plan: '',
    dependents: '',
    message: '',
    // Campo-isca: fica vazio em qualquer envio feito por uma pessoa.
    website: '',
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Erros>({});
  const [notice, setNotice] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [formattedMsg, setFormattedMsg] = useState('');
  const [sent, setSent] = useState<{ city: string; url: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const readyAt = useRef(0);

  useEffect(() => {
    readyAt.current = Date.now();
  }, []);

  // "Solicitar Proposta" num cartão de plano já deixa o plano escolhido aqui.
  useEffect(() => {
    const onPlano = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (PLANS.some((p) => p.id === id)) setFormData((prev) => ({ ...prev, plan: id }));
    };
    window.addEventListener('fenix:plano', onPlano);
    return () => window.removeEventListener('fenix:plano', onPlano);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const campo = name as keyof typeof formData;
    setFormData((prev) => ({ ...prev, [campo]: campo === 'phone' ? mascaraTelefone(value) : value }));
    if (campo in errors) setErrors((prev) => ({ ...prev, [campo]: undefined }));
  };

  const validate = (): Erros => {
    const found: Erros = {};
    if (formData.name.trim().length < 2) found.name = 'Informe o seu nome.';
    if (!formData.phone.trim()) found.phone = 'Informe um telefone com DDD para retornarmos o contato.';
    else if (!telefoneValido(formData.phone)) found.phone = 'Confira o telefone: DDD + número, com 10 ou 11 dígitos. Exemplo: (62) 99999-0000.';
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      found.email = 'Confira o e-mail. Exemplo: nome@email.com. Se preferir, deixe em branco.';
    }
    if (!consent) found.consent = 'Para enviar, é preciso aceitar a Política de Privacidade.';
    return found;
  };

  const handleSend = () => {
    setSent(null);
    setNotice('');

    const found = validate();
    setErrors(found);
    const primeiro = (['name', 'phone', 'email', 'consent'] as const).find((c) => found[c]);
    if (primeiro) {
      formRef.current?.querySelector<HTMLElement>(`[name="${primeiro}"]`)?.focus();
      return;
    }

    // Filtro de robôs. A isca preenchida recebe a mesma resposta de um envio
    // normal (sem abrir nada), para não ensinar o robô a contornar o filtro.
    if (formData.website) {
      track('formulario_bloqueado', { formulario: 'proposta', motivo: 'isca' });
      setNotice('Recebemos o seu pedido. Em breve a nossa equipe entra em contato.');
      return;
    }
    if (Date.now() - readyAt.current < TEMPO_MINIMO_MS) {
      track('formulario_bloqueado', { formulario: 'proposta', motivo: 'tempo' });
      setNotice('Quase lá. Confira os seus dados e toque em enviar mais uma vez.');
      return;
    }

    const plano = PLANS.find((p) => p.id === formData.plan);
    const msg = `🦅 *FÊNIX - SOLICITAÇÃO DE PROPOSTA*
━━━━━━━━━━━━━━━━━━━━
👤 *Nome:* ${formData.name.trim()}
📞 *WhatsApp:* ${formData.phone}
📧 *E-mail:* ${formData.email.trim() || 'Não informado'}
📍 *Cidade:* ${formData.city.trim() || 'Não informada'}
📋 *Plano de interesse:* ${plano ? plano.name : 'Ainda não sei'}
👥 *Dependentes:* ${formData.dependents || '0'}
📝 *Mensagem:* ${formData.message.trim() || 'Sem observações'}
━━━━━━━━━━━━━━━━━━━━
🕒 _Gerado via site Fênix em ${new Date().toLocaleDateString('pt-BR')}_`;

    // O CRM recebe o pedido sem esperar: o WhatsApp não depende dele.
    void enviarCaptacao({
      nome: formData.name,
      telefone: formData.phone,
      email: formData.email,
      extras: { plano: formData.plan || undefined, cidade: formData.city || undefined, dependentes: formData.dependents || undefined },
    }).then((ok) => track('captacao_crm', { formulario: 'proposta', ok, plano: formData.plan || 'indefinido' }));

    setFormattedMsg(msg);
    setIsOpen(true);
  };

  const describedBy = (...ids: (string | false | undefined)[]) => ids.filter(Boolean).join(' ') || undefined;

  return (
    <section id="contact" className="py-12 md:py-20 bg-bg-light section-pattern">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <FadeIn>
            <SectionLabel>Fale Conosco</SectionLabel>
            <SectionTitle>Estamos aqui para ajudar</SectionTitle>
            <p className="text-text-soft mb-10 text-sm sm:text-base">Nossa equipe está disponível 24h por dia, 7 dias por semana. Entre em contato ou preencha o formulário para receber sua proposta.</p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><Phone size={22} aria-hidden="true" /></div>
                <div>
                  <h3 className="font-bold text-text-main text-base">Plantão 24h</h3>
                  {/* O telefone do plantão é o contato mais importante da
                      página: alvo de toque de 48 px, não só a altura do texto. */}
                  <a
                    href={`tel:${PHONE_E164}`}
                    data-evento="clique_telefone"
                    data-unidade={UNITS[0].id}
                    data-origem="home-contato"
                    className="inline-flex items-center min-h-[48px] text-primary font-bold underline underline-offset-4 decoration-primary/40 hover:decoration-primary tabular"
                  >
                    {PHONE}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><WhatsAppIcon size={22} /></div>
                <div>
                  <h3 className="font-bold text-text-main text-base">WhatsApp</h3>
                  <WhatsAppLink
                    contexto="geral"
                    origem="home-contato"
                    className="inline-flex items-center min-h-[48px] text-primary font-bold underline underline-offset-4 decoration-primary/40 hover:decoration-primary"
                  >
                    Conversar com uma das unidades
                  </WhatsAppLink>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><MapPin size={22} aria-hidden="true" /></div>
                <div>
                  <h3 className="font-bold text-text-main mb-1 text-base">Endereço</h3>
                  <p className="text-text-soft">{UNITS[0].address}<br />{UNITS[0].city} - GO, {UNITS[0].cep}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><Clock size={22} aria-hidden="true" /></div>
                <div>
                  <h3 className="font-bold text-text-main mb-1 text-base">Horário</h3>
                  <p className="text-text-soft">Atendimento 24 horas<br />Todos os dias, inclusive feriados</p>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200/50">
                <p className="text-sm font-bold text-text-main mb-3">Conecte-se conosco:</p>
                <div className="flex gap-3">
                  <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform" aria-label="Instagram da Fênix Funerária">
                    <Instagram size={20} aria-hidden="true" />
                  </a>
                  <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform" aria-label="Facebook da Fênix Funerária">
                    <Facebook size={20} className="fill-current" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <form
              ref={formRef}
              noValidate
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              aria-labelledby="proposta-titulo"
              data-evento="envio_formulario"
              data-evento-manual=""
              className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm"
            >
              <h3 id="proposta-titulo" className="text-2xl font-serif text-text-main mb-1">Solicite sua Proposta</h3>
              <p className="text-text-soft text-sm mb-6">Preencha e envie pelo WhatsApp: a unidade responde por lá. Nome e telefone são obrigatórios.</p>

              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className={labelClass}>Nome completo</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={describedBy(errors.name && 'erro-name')}
                    autoComplete="name"
                    autoCapitalize="words"
                    className={inputClass}
                    placeholder="Seu nome"
                  />
                  <FieldError id="erro-name" message={errors.name} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className={labelClass}>Telefone / WhatsApp</label>
                    <input
                      type="tel"
                      inputMode="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      aria-required="true"
                      aria-invalid={errors.phone ? 'true' : undefined}
                      aria-describedby={describedBy('dica-phone', errors.phone && 'erro-phone')}
                      autoComplete="tel-national"
                      maxLength={16}
                      className={`${inputClass} tabular`}
                      placeholder="(62) 99999-0000"
                    />
                    <p id="dica-phone" className="sr-only">Com DDD. Exemplo: (62) 99999-0000.</p>
                    <FieldError id="erro-phone" message={errors.phone} />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>E-mail <span className="font-normal text-text-soft">(opcional)</span></label>
                    <input
                      type="email"
                      inputMode="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={formData.email}
                      onChange={handleInputChange}
                      aria-invalid={errors.email ? 'true' : undefined}
                      aria-describedby={describedBy(errors.email && 'erro-email')}
                      className={inputClass}
                      placeholder="seu@email.com"
                    />
                    <FieldError id="erro-email" message={errors.email} />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="city" className={labelClass}>Cidade</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      autoComplete="address-level2"
                      autoCapitalize="words"
                      value={formData.city}
                      onChange={handleInputChange}
                      className={inputClass}
                      placeholder="Sua cidade"
                    />
                  </div>
                  <div>
                    <label htmlFor="dependents" className={labelClass}>Nº de Dependentes</label>
                    <input
                      type="number"
                      inputMode="numeric"
                      id="dependents"
                      name="dependents"
                      autoComplete="off"
                      value={formData.dependents}
                      onChange={handleInputChange}
                      className={inputClass}
                      placeholder="0"
                      min="0"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="plan" className={labelClass}>Plano de interesse</label>
                  <select
                    id="plan"
                    name="plan"
                    autoComplete="off"
                    value={formData.plan}
                    onChange={handleInputChange}
                    className={inputClass}
                  >
                    <option value="">Ainda não sei</option>
                    {PLANS.map((p) => (
                      <option key={p.id} value={p.id}>{p.name} — {formatPrice(p.price)}/mês</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className={labelClass}>Mensagem <span className="font-normal text-text-soft">(opcional)</span></label>
                  <textarea
                    id="message"
                    name="message"
                    autoComplete="off"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 form-input bg-white resize-none"
                    placeholder="Como podemos ajudar?"
                  />
                </div>

                {/* Campo-isca: fora da tela, fora do Tab e fora do leitor de
                    tela. Pessoas nunca o veem; robôs que preenchem tudo, sim. */}
                <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                  <label htmlFor="website">Não preencha este campo</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleInputChange}
                  />
                </div>

                <div>
                  <label htmlFor="consent" className="flex items-start gap-3 min-h-[48px] py-1 cursor-pointer text-sm text-text-soft leading-relaxed">
                    <input
                      type="checkbox"
                      id="consent"
                      name="consent"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                      }}
                      required
                      aria-required="true"
                      aria-invalid={errors.consent ? 'true' : undefined}
                      aria-describedby={describedBy(errors.consent && 'erro-consent')}
                      className="mt-0.5 w-6 h-6 shrink-0 rounded accent-primary cursor-pointer"
                    />
                    <span>
                      Li e aceito a{' '}
                      <a href="/privacidad" className="text-primary font-bold underline underline-offset-2">Política de Privacidade</a>{' '}
                      e autorizo a Fênix Funerária a usar estes dados para responder ao meu pedido.
                    </span>
                  </label>
                  <FieldError id="erro-consent" message={errors.consent} />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[52px] py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary-dark transition-colors btn-shimmer flex items-center justify-center gap-2 mt-1 cursor-pointer"
                >
                  <Send size={18} aria-hidden="true" /> Quero Receber Minha Proposta
                </button>

                {/* Sempre no HTML (vazio): o leitor de tela só anuncia o que
                    entra numa região `status` que já existia. */}
                <div role="status" aria-live="polite">
                  {sent && (
                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-primary/5 border border-primary/15 text-text-main text-sm leading-relaxed">
                      <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <p>
                        <strong>Abrimos o WhatsApp da unidade de {sent.city} com o seu pedido já escrito.</strong>{' '}
                        Falta só tocar em enviar por lá. Se o WhatsApp não abriu,{' '}
                        <a href={sent.url} target="_blank" rel="noopener noreferrer" data-evento="clique_whatsapp" data-contexto="proposta" data-origem="formulario-reabrir" className="text-primary font-bold underline underline-offset-2">abra a conversa por aqui</a>{' '}
                        ou ligue para <a href={`tel:${PHONE_E164}`} data-origem="formulario-sucesso" className="text-primary font-bold underline underline-offset-2 tabular whitespace-nowrap">{PHONE}</a>.
                      </p>
                    </div>
                  )}
                  {notice && (
                    <p className="p-4 rounded-2xl bg-primary/5 border border-primary/15 text-text-main text-sm">{notice}</p>
                  )}
                </div>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
      <WhatsAppModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        baseMessage={formattedMsg}
        type="proposal"
        onSelect={(unit, url) => {
          setSent({ city: unit.city, url });
          track('envio_formulario', {
            formulario: 'proposta',
            unidade: unit.id,
            plano: formData.plan || 'indefinido',
            pagina: window.location.pathname,
          });
        }}
      />
    </section>
  );
};

export default Contact;
