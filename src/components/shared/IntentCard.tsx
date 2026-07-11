"use client";

import { useQuery } from "@tanstack/react-query";
import { CalendarDays, MapPin, Users } from "lucide-react";
import type { Intent } from "@/types";
import { UserService } from "@/services/userService";
import { Avatar } from "./Avatar";
import { CommunityScoreBadge } from "./CommunityScoreBadge";
import { Button } from "@/components/ui/button";
import { formatFriendlyDate } from "@/lib/format";

interface IntentCardProps {
  intent: Intent;
}

export function IntentCard({ intent }: IntentCardProps) {
  const { data: author } = useQuery({
    queryKey: ["user", intent.authorId],
    queryFn: () => UserService.getUserById(intent.authorId),
  });

  return (
    <div className="flex flex-col gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-3">
        {author && <Avatar src={author.avatarUrl} name={author.fullName} verified={author.verified} size="sm" />}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-[var(--foreground)]">{author?.fullName ?? "Miembro"}</p>
          {author && <CommunityScoreBadge title={author.communityTitle} score={author.communityScore} />}
        </div>
      </div>
      <p className="text-sm font-medium text-[var(--foreground)]">{intent.title}</p>
      <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--secondary-text)]">
        <span className="flex items-center gap-1">
          <CalendarDays className="h-3.5 w-3.5" /> {formatFriendlyDate(intent.preferredDate)}
        </span>
        <span className="flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" /> {intent.neighborhood}
        </span>
        <span className="flex items-center gap-1">
          <Users className="h-3.5 w-3.5" /> Faltan {intent.participantsNeeded}
        </span>
      </div>
      <Button variant="primary" size="sm">
        Me Interesa
      </Button>
    </div>
  );
}
