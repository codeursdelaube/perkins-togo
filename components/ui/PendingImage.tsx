/** Emplacement d'une image que l'entreprise doit fournir. Jamais remplacé par une photo de banque. */
export function PendingImage({
  label,
  ratio = '4/3',
  className = '',
}: {
  label: string;
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex w-full items-center justify-center rounded-2xl border border-gold/60 bg-[#E9E6DF] p-6 text-center ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <span className="max-w-[16rem] text-sm font-semibold text-ink/65">{label}</span>
    </div>
  );
}
