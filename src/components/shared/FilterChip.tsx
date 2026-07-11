"use client";

import { cn } from "@/lib/utils";

interface FilterChipProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}

export function FilterChip({ label, selected = false, onClick, disabled = false }: FilterChipProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ease-out disabled:pointer-events-none disabled:opacity-50",
        selected
          ? "border-transparent bg-[var(--foreground)] text-[var(--background)]"
          : "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--secondary-bg)]",
      )}
    >
      {label}
    </button>
  );
}

export function FilterChipGroup({ children }: { children: React.ReactNode }) {
  return (
    <div className="no-scrollbar flex items-center gap-2 overflow-x-auto px-6 pb-1 sm:px-8" role="group">
      {children}
    </div>
  );
}
