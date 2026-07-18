import React from 'react';
import { motion } from 'motion/react';
import { X, MapPin, MessageSquare, ArrowRight } from 'lucide-react';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  baseMessage?: string;
  type?: 'contact' | 'proposal' | 'registration';
  registrationData?: string; // Pre-formatted message for registration
}

const UNIT_CONTACTS = [
  {
    id: 'aparecida',
    name: 'Aparecida de Goiânia',
    role: 'Matriz',
    number: '556295382038',
    registrationNumber: '556281611010',
    color: 'from-primary to-secondary'
  },
  {
    id: 'catalao',
    name: 'Catalão',
    role: 'Filial',
    number: '5564996004747',
    registrationNumber: '5564996004747',
    color: 'from-gold to-gold-light'
  },
  {
    id: 'ipameri',
    name: 'Ipameri',
    role: 'Filial',
    number: '556295382038', // Routes to central but message specifies Ipameri
    registrationNumber: '556281611010',
    color: 'from-secondary to-accent'
  }
];

export default function WhatsAppModal({
  isOpen,
  onClose,
  baseMessage = 'Olá, gostaria de obter mais informações sobre os planos Fênix.',
  type = 'contact',
  registrationData = ''
}: WhatsAppModalProps) {
  if (!isOpen) return null;

  const handleSelectUnit = (unit: typeof UNIT_CONTACTS[0]) => {
    let finalNumber = type === 'registration' ? unit.registrationNumber : unit.number;
    let text = '';

    if (type === 'registration') {
      // For registration, we append the unit information and use pre-formatted details
      text = registrationData.replace('🦅 *FÊNIX - NOVO CADASTRO DE CLIENTE*', `🦅 *FÊNIX - NOVO CADASTRO DE CLIENTE* (${unit.name.toUpperCase()})`);
    } else if (type === 'proposal') {
      text = baseMessage + `\n\n📍 *Unidade de preferência:* ${unit.name}`;
    } else {
      text = `Olá! Gostaria de falar com o atendimento da unidade de *${unit.name}*. \n\n${baseMessage}`;
    }

    const url = `https://wa.me/${finalNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Modal Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="relative w-full max-w-md bg-white rounded-[2.5rem] p-8 shadow-volumetric border border-gray-100 overflow-hidden z-10"
      >
        {/* Background glow decorator */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gold/5 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 text-text-soft hover:text-text-main transition-colors"
          aria-label="Fechar modal"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-whatsapp/10 text-whatsapp flex items-center justify-center mx-auto mb-4">
            <MessageSquare size={24} />
          </div>
          <h3 className="text-2xl font-serif text-text-main font-bold">Falar no WhatsApp</h3>
          <p className="text-text-soft text-sm mt-1">
            Selecione qual unidade Fênix você deseja contatar:
          </p>
        </div>

        {/* Unit Buttons */}
        <div className="space-y-4">
          {UNIT_CONTACTS.map((unit) => (
            <button
              key={unit.id}
              onClick={() => handleSelectUnit(unit)}
              className="w-full flex items-center justify-between p-4 rounded-2xl border border-gray-100 hover:border-primary/20 bg-white hover:bg-primary/5 transition-all group hover:shadow-sm text-left"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${unit.color} text-white flex items-center justify-center shrink-0 shadow-sm`}>
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-text-main text-sm group-hover:text-primary transition-colors">
                    {unit.name}
                  </h4>
                  <span className="text-[10px] font-black uppercase text-text-soft tracking-wider">
                    {unit.role}
                  </span>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-bg-light group-hover:bg-primary/10 text-text-soft group-hover:text-primary flex items-center justify-center transition-colors">
                <ArrowRight size={16} />
              </div>
            </button>
          ))}
        </div>

        {/* Note */}
        <p className="text-[10px] text-center text-text-soft mt-6 uppercase tracking-wider font-bold">
          Atendimento Funerário 24 Horas
        </p>
      </motion.div>
    </div>
  );
}
