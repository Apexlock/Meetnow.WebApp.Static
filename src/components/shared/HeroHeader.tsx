import type { ReactNode } from "react";

interface HeroHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  search?: ReactNode;
}

export function HeroHeader({ title, subtitle, action, search }: HeroHeaderProps) {
  return (
    <header className="flex flex-col gap-4 px-6 pb-2 pt-8 sm:px-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">{title}</h1>
          {subtitle && <p className="text-sm text-[var(--secondary-text)]">{subtitle}</p>}
        </div>
        {action}
      </div>
      {search}
    </header>
  );
}
