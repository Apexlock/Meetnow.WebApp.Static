import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatisticsCardProps {
  icon: LucideIcon;
  value: string | number;
  label: string;
  trend?: string;
  className?: string;
}

export function StatisticsCard({ icon: Icon, value, label, trend, className }: StatisticsCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--secondary-bg)] text-[var(--foreground)]">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="flex flex-col">
        <span className="text-xl font-semibold tracking-tight text-[var(--foreground)]">{value}</span>
        <span className="text-xs text-[var(--secondary-text)]">{label}</span>
      </div>
      {trend && <span className="text-xs font-medium text-[var(--success)]">{trend}</span>}
    </div>
  );
}
