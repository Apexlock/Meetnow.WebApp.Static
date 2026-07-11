import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  markOnly?: boolean;
}

export function Logo({ className, markOnly = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg width="28" height="28" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="joinLogoGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#14B8A6" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="13" r="6" fill="#8B5CF6" />
        <circle cx="44" cy="13" r="6" fill="#14B8A6" />
        <path
          d="M20 25 V37 A12 12 0 0 0 32 49 A12 12 0 0 0 44 37 V25"
          fill="none"
          stroke="url(#joinLogoGradient)"
          strokeWidth="11"
          strokeLinecap="round"
        />
      </svg>
      {!markOnly && (
        <span className="text-xl font-bold tracking-tight text-[var(--foreground)]">join</span>
      )}
    </div>
  );
}
