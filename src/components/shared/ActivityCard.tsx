import Image from "next/image";
import Link from "next/link";
import { MapPin, Users } from "lucide-react";
import type { Activity } from "@/types";
import { ActivityBadge } from "./ActivityBadge";
import { Button } from "@/components/ui/button";
import { formatFriendlyDate, formatSpotsLeft } from "@/lib/format";
import { cn } from "@/lib/utils";

interface ActivityCardProps {
  activity: Activity;
  variant?: "horizontal" | "vertical" | "featured" | "compact";
  className?: string;
}

export function ActivityCard({ activity, variant = "vertical", className }: ActivityCardProps) {
  const spots = formatSpotsLeft(activity.capacity, activity.participantIds.length);
  const dateLabel = formatFriendlyDate(activity.date);

  if (variant === "compact") {
    return (
      <Link
        href={`/discover/${activity.id}`}
        className={cn(
          "flex items-center gap-3 rounded-[20px] border border-[var(--border)] bg-[var(--card)] p-3 transition-colors hover:bg-[var(--secondary-bg)]",
          className,
        )}
      >
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[14px]">
          <Image src={activity.heroImage} alt={activity.title} fill className="object-cover" sizes="56px" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-[var(--foreground)]">{activity.title}</p>
          <p className="truncate text-xs text-[var(--secondary-text)]">
            {dateLabel} · {activity.distanceLabel}
          </p>
        </div>
      </Link>
    );
  }

  if (variant === "horizontal") {
    return (
      <Link
        href={`/discover/${activity.id}`}
        className={cn(
          "flex gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--shadow-card)] transition-transform duration-200 ease-out hover:-translate-y-0.5",
          className,
        )}
      >
        <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-[16px]">
          <Image src={activity.heroImage} alt={activity.title} fill className="object-cover" sizes="112px" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <ActivityBadge label={activity.category} icon={activity.categoryIcon} />
            <p className="mt-2 truncate text-sm font-semibold text-[var(--foreground)]">{activity.title}</p>
            <p className="truncate text-xs text-[var(--secondary-text)]">
              {dateLabel} · {activity.time}
            </p>
          </div>
          <div className="flex items-center justify-between text-xs text-[var(--secondary-text)]">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> {activity.distanceLabel}
            </span>
            <span>{spots}</span>
          </div>
        </div>
      </Link>
    );
  }

  const isFeatured = variant === "featured";

  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className={cn("relative w-full overflow-hidden", isFeatured ? "h-56" : "h-40")}>
        <Image
          src={activity.heroImage}
          alt={activity.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
        />
        <div className="absolute left-3 top-3">
          <ActivityBadge label={activity.category} icon={activity.categoryIcon} className="bg-[var(--card)]/90" />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="text-base font-semibold text-[var(--foreground)]">{activity.title}</p>
          <p className="text-sm text-[var(--secondary-text)]">
            {dateLabel} · {activity.time}
          </p>
        </div>
        <div className="flex items-center justify-between text-sm text-[var(--secondary-text)]">
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" /> {activity.distanceLabel}
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-4 w-4" /> {spots}
          </span>
        </div>
        <Button variant="primary" size="md" asChild>
          <Link href={`/discover/${activity.id}`}>Unirme a la Actividad</Link>
        </Button>
      </div>
    </div>
  );
}
