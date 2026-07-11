import {
  Footprints,
  CircleDot,
  Clapperboard,
  Coffee,
  Crown,
  Camera,
  Dices,
  Mountain,
  Dumbbell,
  ChefHat,
  Languages,
  Sparkle,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Footprints,
  CircleDot,
  Clapperboard,
  Coffee,
  Crown,
  Camera,
  Dices,
  Mountain,
  Dumbbell,
  ChefHat,
  Languages,
};

interface ActivityBadgeProps {
  label: string;
  icon?: string;
  className?: string;
}

export function ActivityBadge({ label, icon, className }: ActivityBadgeProps) {
  const Icon = (icon && ICONS[icon]) || Sparkle;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-[var(--secondary-bg)] px-3 py-1 text-xs font-medium text-[var(--foreground)]",
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}
