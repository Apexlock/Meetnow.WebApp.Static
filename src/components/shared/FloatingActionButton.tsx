import Link from "next/link";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface FloatingActionButtonProps {
  href?: string;
  onClick?: () => void;
  label?: string;
  className?: string;
}

export function FloatingActionButton({ href, onClick, label = "Crear Actividad", className }: FloatingActionButtonProps) {
  const content = (
    <>
      <Plus className="h-5 w-5" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </>
  );
  const classes = cn(
    "fixed bottom-28 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--foreground)] text-[var(--background)] shadow-[var(--shadow-card)] transition-transform duration-200 ease-out hover:scale-105 active:scale-95",
    className,
  );

  if (href) {
    return (
      <Link href={href} aria-label={label} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" aria-label={label} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
