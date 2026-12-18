import { cn } from "@/lib/cn";

interface KaaryenLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

/** Minimalist Swiss-inspired K monogram paired with the Kaaryen wordmark. */
export function KaaryenLogo({ size = 32, showWordmark = true, className }: KaaryenLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="9.25" fill="#171A21" />
        <path d="M13 11V29" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        <path
          d="M26.5 11.5L16 20L27 29"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="27.5" cy="11.5" r="2.2" fill="#2457D6" />
      </svg>

      {showWordmark && (
        <span className="font-display text-lg font-bold tracking-tight text-ink-primary">
          Kaaryen
        </span>
      )}
    </span>
  );
}
