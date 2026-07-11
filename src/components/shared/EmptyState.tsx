import type { LucideIcon } from "lucide-react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  icon?: LucideIcon;
  headline: string;
  description: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
}

export function EmptyState({ icon: Icon = Sparkles, headline, description, ctaLabel, onCtaClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-[24px] border border-dashed border-[var(--border)] px-8 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--secondary-bg)] text-[var(--foreground)]">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-base font-semibold text-[var(--foreground)]">{headline}</p>
        <p className="max-w-xs text-sm text-[var(--secondary-text)]">{description}</p>
      </div>
      {ctaLabel && (
        <Button variant="primary" size="md" onClick={onCtaClick}>
          {ctaLabel}
        </Button>
      )}
    </div>
  );
}
