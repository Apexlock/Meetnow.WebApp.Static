"use client";

import Image from "next/image";
import { Heart, MessageCircle, MapPin } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Moment } from "@/types";
import { UserService } from "@/services/userService";
import { Avatar } from "./Avatar";
import { Button } from "@/components/ui/button";
import { formatFriendlyDate } from "@/lib/format";

interface MomentCardProps {
  moment: Moment;
}

export function MomentCard({ moment }: MomentCardProps) {
  const { data: organizer } = useQuery({
    queryKey: ["user", moment.organizerId],
    queryFn: () => UserService.getUserById(moment.organizerId),
  });

  return (
    <article className="flex flex-col overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-card)]">
      <div className="relative h-72 w-full overflow-hidden sm:h-80">
        <Image src={moment.coverImage} alt={moment.caption} fill className="object-cover" sizes="(max-width: 768px) 100vw, 600px" />
      </div>
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center gap-3">
          {organizer && <Avatar src={organizer.avatarUrl} name={organizer.fullName} verified={organizer.verified} size="sm" />}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[var(--foreground)]">{organizer?.fullName ?? "Miembro"}</p>
            <p className="truncate text-xs text-[var(--secondary-text)]">
              {formatFriendlyDate(moment.date)} · {moment.neighborhood}
            </p>
          </div>
        </div>
        <p className="text-sm text-[var(--foreground)]">{moment.caption}</p>
        <div className="flex items-center justify-between text-sm text-[var(--secondary-text)]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Heart className="h-4 w-4" /> {moment.likes}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="h-4 w-4" /> {moment.commentsCount}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" /> {moment.neighborhood}
            </span>
          </div>
          <Button variant="ghost" size="sm">
            Ver Detalles
          </Button>
        </div>
      </div>
    </article>
  );
}
