import React, { useState } from 'react';
import { Phone, MapPin, Clock, Send, Instagram, Facebook } from 'lucide-react';
import { FadeIn, SectionLabel, SectionTitle } from '../ui';
import WhatsAppModal from '../WhatsAppModal';
import { PHONE, PHONE_E164, SOCIAL, UNITS } from '../data/site';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    dependents: '',
    message: ''
  });
  const [isOpen, setIsOpen] = useState(false);
  const [formattedMsg, setFormattedMsg] = useState('');
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSend = () => {
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('Precisamos do seu nome e de um telefone para retornar o contato.');
      return;
    }
    setError('');

    const msg = `🦅 *FÊNIX - SOLICITAÇÃO DE PROPOSTA*
━━━━━━━━━━━━━━━━━━━━
👤 *Nome:* ${formData.name}
📞 *WhatsApp:* ${formData.phone}
📧 *E-mail:* ${formData.email || 'Não informado'}
📍 *Cidade:* ${formData.city || 'Não informada'}
👥 *Dependentes:* ${formData.dependents || '0'}
📝 *Mensagem:* ${formData.message || 'Sem observações'}
━━━━━━━━━━━━━━━━━━━━
🕒 _Gerado via site Fênix em ${new Date().toLocaleDateString('pt-BR')}_`;

    setFormattedMsg(msg);
    setIsOpen(true);
  };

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
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><Phone size={22} /></div>
                <div>
                  <h3 className="font-bold text-text-main mb-1 text-base">Plantão 24h</h3>
                  {/* py-1 -my-1: sobe a altura tocável para 24px sem mexer no
                      espaçamento visual. Só o texto dava 19px — abaixo do mínimo
                      recomendado, e é o telefone do plantão. */}
                  <a href={`tel:${PHONE_E164}`} className="inline-block py-1 -my-1 text-text-soft hover:text-primary transition-colors tabular">{PHONE}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><MapPin size={22} /></div>
                <div>
                  <h3 className="font-bold text-text-main mb-1 text-base">Endereço</h3>
                  <p className="text-text-soft">{UNITS[0].address}<br />{UNITS[0].city} - GO, {UNITS[0].cep}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><Clock size={22} /></div>
                <div>
                  <h3 className="font-bold text-text-main mb-1 text-base">Horário</h3>
                  <p className="text-text-soft">Atendimento 24 horas<br />Todos os dias, inclusive feriados</p>
                </div>
              </div>
              
              <div className="pt-6 border-t border-gray-200/50">
                <p className="text-sm font-bold text-text-main mb-3">Conecte-se conosco:</p>
                <div className="flex gap-3">
                  <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform" aria-label="Instagram">
                    <Instagram size={20} />
                  </a>
                  <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform" aria-label="Facebook">
                    <Facebook size={20} className="fill-current" />
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <form noValidate onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-2xl font-serif text-text-main mb-1">Solicite sua Proposta</h3>
              <p className="text-text-soft text-sm mb-6">Preencha o formulário e entraremos em contato.</p>

              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-text-main mb-1">Nome completo</label>
                  <input 
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                    aria-invalid={error && !formData.name.trim() ? 'true' : undefined}
                    aria-describedby={error ? 'form-erro' : undefined}
                    autoComplete="name"
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-200 form-input bg-white"
                    placeholder="Seu nome" 
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-text-main mb-1">Telefone / WhatsApp</label>
                    <input 
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      aria-required="true"
                      aria-invalid={error && !formData.phone.trim() ? 'true' : undefined}
                      aria-describedby={error ? 'form-erro' : undefined}
                      autoComplete="tel"
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-200 form-input bg-white"
                      placeholder="(00) 00000-0000" 
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-text-main mb-1">E-mail</label>
                    <input 
                      type="email" 
                      id="email"
                      autoComplete="email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-200 form-input bg-white" 
                      placeholder="seu@email.com" 
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="city" className="block text-sm font-bold text-text-main mb-1">Cidade</label>
                    <input 
                      type="text" 
                      id="city"
                      autoComplete="address-level2" 
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-200 form-input bg-white" 
                      placeholder="Sua cidade" 
                    />
                  </div>
                  <div>
                    <label htmlFor="dependents" className="block text-sm font-bold text-text-main mb-1">Nº de Dependentes</label>
                    <input 
                      type="number" 
                      id="dependents" 
                      value={formData.dependents}
                      onChange={handleInputChange}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-200 form-input bg-white" 
                      placeholder="0" 
                      min="0" 
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-text-main mb-1">Mensagem (opcional)</label>
                  <textarea 
                    id="message" 
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={3} 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 form-input bg-white resize-none" 
                    placeholder="Como podemos ajudar?" 
                  />
                </div>
                {error && (
                  <p id="form-erro" role="alert" className="text-red-600 text-sm font-semibold mt-1">{error}</p>
                )}
                <button
                  type="submit"
                  className="w-full min-h-[52px] py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary-dark transition-colors btn-shimmer flex items-center justify-center gap-2 mt-1 cursor-pointer"
                >
                  <Send size={18} /> Quero Receber Minha Proposta
                </button>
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
      />
    </section>
  );
};

export default Contact;
