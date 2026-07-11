import Link from "next/link";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  seeAllHref?: string;
}

export function SectionHeader({ title, subtitle, seeAllHref }: SectionHeaderProps) {
  return (
    <div className="flex items-end justify-between gap-4 px-6 sm:px-8">
      <div className="flex flex-col gap-0.5">
        <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">{title}</h2>
        {subtitle && <p className="text-sm text-[var(--secondary-text)]">{subtitle}</p>}
      </div>
      {seeAllHref && (
        <Link
          href={seeAllHref}
          className="shrink-0 text-sm font-medium text-[var(--foreground)] underline-offset-4 hover:underline"
        >
          Ver Todo
        </Link>
      )}
    </div>
  );
}
