import Image from "next/image";
import { MessageCircle, UserPlus } from "lucide-react";
import type { User } from "@/types";
import { Avatar } from "@/components/shared/Avatar";
import { CommunityScoreBadge } from "@/components/shared/CommunityScoreBadge";
import { ReliabilityBadge } from "@/components/shared/ReliabilityBadge";
import { Button } from "@/components/ui/button";

interface ProfileHeaderProps {
  user: User;
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    <div className="flex flex-col overflow-hidden rounded-b-[24px]">
      <div className="relative h-40 w-full sm:h-52">
        <Image src={user.coverUrl} alt="" fill className="object-cover" priority sizes="100vw" />
      </div>
      <div className="flex flex-col gap-4 px-6 pb-2 pt-0 sm:px-8">
        <div className="-mt-10 flex items-end justify-between">
          <Avatar src={user.avatarUrl} name={user.fullName} verified={user.verified} size="xl" className="ring-4 ring-[var(--background)]" />
          <div className="flex gap-2">
            <Button variant="outline" size="icon" aria-label="Invitar">
              <UserPlus className="h-4 w-4" />
            </Button>
            <Button variant="primary" size="sm">
              <MessageCircle className="h-4 w-4" />
              Mensaje
            </Button>
          </div>
        </div>
        <div>
          <p className="text-xl font-semibold text-[var(--foreground)]">
            {user.fullName}, {user.age}
          </p>
          <p className="text-sm text-[var(--secondary-text)]">
            {user.occupation} · {user.neighborhood}
          </p>
        </div>
        <p className="text-sm text-[var(--foreground)]">{user.bio}</p>
        <div className="flex flex-wrap gap-2">
          <CommunityScoreBadge title={user.communityTitle} score={user.communityScore} />
          <ReliabilityBadge reliability={user.reliability} />
        </div>
      </div>
    </div>
  );
}
