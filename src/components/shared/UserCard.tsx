import Link from "next/link";
import { MessageCircle } from "lucide-react";
import type { User } from "@/types";
import { Avatar } from "./Avatar";
import { CommunityScoreBadge } from "./CommunityScoreBadge";
import { ReliabilityBadge } from "./ReliabilityBadge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface UserCardProps {
  user: User;
  variant?: "compact" | "regular" | "large";
  className?: string;
}

export function UserCard({ user, variant = "regular", className }: UserCardProps) {
  if (variant === "compact") {
    return (
      <Link
        href={`/profile/${user.id}`}
        className={cn(
          "flex items-center gap-3 rounded-[20px] border border-[var(--border)] bg-[var(--card)] p-3 transition-colors hover:bg-[var(--secondary-bg)]",
          className,
        )}
      >
        <Avatar src={user.avatarUrl} name={user.fullName} verified={user.verified} size="md" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-[var(--foreground)]">{user.fullName}</p>
          <p className="truncate text-xs text-[var(--secondary-text)]">{user.neighborhood} · {user.distanceLabel}</p>
        </div>
      </Link>
    );
  }

  const isLarge = variant === "large";

  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <Avatar src={user.avatarUrl} name={user.fullName} verified={user.verified} size={isLarge ? "xl" : "lg"} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-semibold text-[var(--foreground)]">
            {user.fullName}, {user.age}
          </p>
          <p className="truncate text-sm text-[var(--secondary-text)]">{user.occupation}</p>
          <p className="truncate text-xs text-[var(--secondary-text)]">{user.neighborhood} · {user.distanceLabel}</p>
        </div>
      </div>

      {isLarge && <p className="text-sm text-[var(--secondary-text)]">{user.bio}</p>}

      <div className="flex flex-wrap gap-2">
        <CommunityScoreBadge title={user.communityTitle} score={user.communityScore} />
        <ReliabilityBadge reliability={user.reliability} />
      </div>

      <div className="flex items-center gap-2">
        <Button variant="primary" size="sm" className="flex-1">
          <MessageCircle className="h-4 w-4" />
          Mensaje
        </Button>
        <Button variant="outline" size="sm" asChild className="flex-1">
          <Link href={`/profile/${user.id}`}>Ver Perfil</Link>
        </Button>
      </div>
    </div>
  );
}
