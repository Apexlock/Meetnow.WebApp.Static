import { BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface VerifiedBadgeProps {
  size?: "sm" | "md";
  className?: string;
}

export function VerifiedBadge({ size = "sm", className }: VerifiedBadgeProps) {
  const dimension = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center rounded-full text-[var(--verification)]", className)}
      role="img"
      aria-label="Identidad Verificada"
      title="Identidad Verificada"
    >
      <BadgeCheck className={dimension} fill="var(--verification-soft)" strokeWidth={2} />
    </span>
  );
}
