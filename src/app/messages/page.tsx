"use client";

import { useConversationsQuery } from "@/features/messages/hooks/useConversationsQuery";
import { ConversationPreview } from "@/features/messages/components/ConversationPreview";
import { HeroHeader } from "@/components/shared/HeroHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/ui/skeleton";

const CURRENT_USER_ID = "u-001";

export default function MessagesPage() {
  const { data: conversations, isLoading } = useConversationsQuery();

  return (
    <>
      <HeroHeader title="Mensajes" subtitle="Coordiná tu próxima actividad." />

      <section className="flex flex-col gap-3 px-6 py-4 sm:px-8">
        {isLoading &&
          Array.from({ length: 5 }).map((_, index) => <Skeleton key={index} className="h-[76px] w-full rounded-[20px]" />)}

        {!isLoading && conversations?.length === 0 && (
          <EmptyState
            headline="Todavía no tenés conversaciones."
            description="Unite a una actividad para empezar a conocer tu comunidad."
            ctaLabel="Explorar Cerca"
          />
        )}

        {!isLoading &&
          conversations?.map((conversation) => (
            <ConversationPreview key={conversation.id} conversation={conversation} currentUserId={CURRENT_USER_ID} />
          ))}
      </section>
    </>
  );
}
