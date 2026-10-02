interface CommercialPartnerProps {
  compact?: boolean;
  inverse?: boolean;
}

export default function CommercialPartner({ compact = false, inverse = false }: CommercialPartnerProps) {
  return (
    <div
      role="img"
      aria-label="PERFILAB, aliado comercial parceiro da Fênix Funerária"
      className={`inline-flex flex-col ${compact ? 'gap-1' : 'gap-2'}`}
    >
      <span className={`font-sans font-black italic uppercase leading-none ${compact ? 'text-2xl' : 'text-3xl'}`}>
        <span className="text-[#ff5b00]">PERFI</span>
        <span className="text-[#5b5b5b]">LAB</span>
      </span>
      <span className={`text-xs font-semibold ${inverse ? 'text-white/75' : 'text-text-soft'}`}>
        Aliado comercial parceiro
      </span>
    </div>
  );
}