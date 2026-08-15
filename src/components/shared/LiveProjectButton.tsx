interface LiveProjectButtonProps {
  href: string;
  label?: string;
  variant?: 'light' | 'dark';
  className?: string;
}

export default function LiveProjectButton({
  href,
  label = 'Live Project',
  variant = 'light',
  className,
}: LiveProjectButtonProps) {
  const colors =
    variant === 'light'
      ? 'border-[#D7E2EA] text-[#D7E2EA] hover:bg-[#D7E2EA]/10'
      : 'border-[#0C0C0C]/30 text-[#0C0C0C] hover:bg-[#0C0C0C]/5';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block rounded-full border-2 px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest transition-colors ${colors} ${className ?? ''}`}
    >
      {label}
    </a>
  );
}
