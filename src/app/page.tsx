"use client";

import { Bell } from "lucide-react";
import { useFeedQuery } from "@/features/feed/hooks/useFeedQuery";
import { Logo } from "@/components/shared/Logo";
import { HeroHeader } from "@/components/shared/HeroHeader";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { MomentCard } from "@/components/shared/MomentCard";
import { IntentCard } from "@/components/shared/IntentCard";
import { BusinessCard } from "@/components/shared/BusinessCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { MomentCardSkeleton } from "@/components/shared/skeletons";
import { Button } from "@/components/ui/button";

export default function FeedPage() {
  const { data: feedItems, isLoading } = useFeedQuery();

  return (
    <>
      <Logo className="px-6 pt-6 sm:px-8" />
      <HeroHeader
        title="Qué bueno verte, Martin"
        subtitle="Mirá lo que está pasando cerca tuyo."
        action={
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" aria-label="Notificaciones">
              <Bell className="h-5 w-5" />
            </Button>
            <ThemeToggle />
          </div>
        }
      />

      <section className="flex flex-col gap-4 py-4">
        <SectionHeader title="Momentos de la Comunidad" subtitle="Actividades reales, compartidas por miembros reales." />

        <div className="flex flex-col gap-5 px-6 sm:px-8">
          {isLoading &&
            Array.from({ length: 3 }).map((_, index) => <MomentCardSkeleton key={index} />)}

          {!isLoading && feedItems?.length === 0 && (
            <EmptyState
              headline="Todavía no hay actividad en tu feed."
              description="Descubrí qué está pasando este fin de semana para verlo acá."
              ctaLabel="Explorar Cerca"
            />
          )}

          {!isLoading &&
            feedItems?.map((item) => {
              if (item.kind === "moment") return <MomentCard key={item.data.id} moment={item.data} />;
              if (item.kind === "intent") return <IntentCard key={item.data.id} intent={item.data} />;
              return <BusinessCard key={item.data.id} business={item.data} variant="featured" />;
            })}
        </div>
      </section>
    </>
  );
}
