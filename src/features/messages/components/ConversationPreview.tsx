"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Conversation } from "@/types";
import { UserService } from "@/services/userService";
import { Avatar } from "@/components/shared/Avatar";
import { formatRelativeTime } from "@/lib/format";

interface ConversationPreviewProps {
  conversation: Conversation;
  currentUserId: string;
}

export function ConversationPreview({ conversation, currentUserId }: ConversationPreviewProps) {
  const otherUserId = conversation.participantIds.find((id) => id !== currentUserId);
  const { data: otherUser } = useQuery({
    queryKey: ["user", otherUserId],
    queryFn: () => UserService.getUserById(otherUserId as string),
    enabled: Boolean(otherUserId),
  });

  // Relative time ("hace 5 min") depends on the current instant, which can differ
  // between server render and client hydration. Computing it only after mount
  // avoids a hydration mismatch.
  const [relativeTime, setRelativeTime] = useState("");
  useEffect(() => {
    setRelativeTime(formatRelativeTime(conversation.lastMessageAt));
  }, [conversation.lastMessageAt]);

  if (!otherUser) return null;

  return (
    <div className="flex items-center gap-3 rounded-[20px] border border-[var(--border)] bg-[var(--card)] p-4 transition-colors hover:bg-[var(--secondary-bg)]">
      <Avatar src={otherUser.avatarUrl} name={otherUser.fullName} verified={otherUser.verified} size="md" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-semibold text-[var(--foreground)]">{otherUser.fullName}</p>
          <span className="shrink-0 text-xs text-[var(--secondary-text)]">{relativeTime}</span>
        </div>
        <p className="truncate text-sm text-[var(--secondary-text)]">{conversation.lastMessage}</p>
      </div>
      {conversation.unreadCount > 0 && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--community)] px-1.5 text-[11px] font-semibold text-white">
          {conversation.unreadCount}
        </span>
      )}
    </div>
  );
}
