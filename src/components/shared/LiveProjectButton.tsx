interface LiveProjectButtonProps {
  href: string;
  label?: string;
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

export default function LiveProjectButton({
  href,
  label = 'Live Project',
  variant = 'light',
  size = 'md',
  className,
}: LiveProjectButtonProps) {
  const colors =
    variant === 'light'
      ? 'border-[#D7E2EA] text-[#D7E2EA] hover:bg-[#D7E2EA]/10'
      : 'border-[#0C0C0C]/30 text-[#0C0C0C] hover:bg-[#0C0C0C]/5';

  const sizes =
    size === 'sm'
      ? 'px-4 py-1.5 sm:px-6 sm:py-2 text-[10px] sm:text-xs'
      : 'px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block rounded-full border-2 font-medium uppercase tracking-widest transition-colors ${sizes} ${colors} ${className ?? ''}`}
    >
      {label}
    </a>
  );
}
