import Image from "next/image";
import Link from "next/link";
import { Star, MapPin } from "lucide-react";
import type { Business } from "@/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BusinessCardProps {
  business: Business;
  variant?: "compact" | "featured" | "carousel";
  className?: string;
}

export function BusinessCard({ business, variant = "featured", className }: BusinessCardProps) {
  if (variant === "compact") {
    return (
      <Link
        href={`/business/${business.id}`}
        className={cn(
          "flex items-center gap-3 rounded-[20px] border border-[var(--border)] bg-[var(--card)] p-3 transition-colors hover:bg-[var(--secondary-bg)]",
          className,
        )}
      >
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
          <Image src={business.logoUrl} alt={business.name} fill className="object-cover" sizes="48px" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-[var(--foreground)]">{business.name}</p>
          <p className="truncate text-xs text-[var(--secondary-text)]">{business.category}</p>
        </div>
      </Link>
    );
  }

  return (
    <div
      className={cn(
        "flex shrink-0 flex-col overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-card)]",
        variant === "carousel" ? "w-72" : "w-full",
        className,
      )}
    >
      <div className="relative h-32 w-full overflow-hidden">
        <Image src={business.coverUrl} alt={business.name} fill className="object-cover" sizes="320px" />
      </div>
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[var(--border)]">
            <Image src={business.logoUrl} alt={business.name} fill className="object-cover" sizes="44px" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[var(--foreground)]">{business.name}</p>
            <p className="truncate text-xs text-[var(--secondary-text)]">{business.category}</p>
          </div>
        </div>
        <div className="flex items-center justify-between text-xs text-[var(--secondary-text)]">
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-[var(--warning)] text-[var(--warning)]" /> {business.rating} ({business.reviewsCount})
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {business.distanceLabel}
          </span>
        </div>
        <Button variant="secondary" size="sm" asChild>
          <Link href={`/business/${business.id}`}>Ver Negocio</Link>
        </Button>
      </div>
    </div>
  );
}
