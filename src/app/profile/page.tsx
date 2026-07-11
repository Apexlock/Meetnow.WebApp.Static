"use client";

import { CalendarCheck, Trophy, Users, Compass } from "lucide-react";
import { useCurrentUserQuery, useOrganizedActivitiesQuery } from "@/features/profile/hooks/useProfileQuery";
import { ProfileHeader } from "@/features/profile/components/ProfileHeader";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { StatisticsCard } from "@/components/shared/StatisticsCard";
import { ActivityCard } from "@/components/shared/ActivityCard";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { EmptyState } from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfilePage() {
  const { data: user, isLoading } = useCurrentUserQuery();
  const { data: organizedActivities } = useOrganizedActivitiesQuery(user?.id);

  if (isLoading || !user) {
    return (
      <div className="flex flex-col gap-4 p-6">
        <Skeleton className="h-40 w-full rounded-[24px]" />
        <Skeleton className="h-24 w-full rounded-[24px]" />
      </div>
    );
  }

  return (
    <>
      <ProfileHeader user={user} />

      <div className="flex justify-end px-6 pt-4 sm:px-8">
        <ThemeToggle />
      </div>

      <section className="grid grid-cols-2 gap-4 px-6 py-6 sm:grid-cols-4 sm:px-8">
        <StatisticsCard icon={CalendarCheck} value={user.activitiesCompleted} label="Actividades" />
        <StatisticsCard icon={Trophy} value={user.activitiesOrganized} label="Organizadas" />
        <StatisticsCard icon={Users} value={user.friendsMade} label="Amigos Hechos" />
        <StatisticsCard icon={Compass} value={`${user.reliability}%`} label="Asistencia" />
      </section>

      <section className="flex flex-col gap-3 px-6 sm:px-8">
        <p className="text-sm font-medium text-[var(--foreground)]">Intereses</p>
        <div className="flex flex-wrap gap-2">
          {user.interests.map((interest) => (
            <span
              key={interest}
              className="rounded-full bg-[var(--secondary-bg)] px-3 py-1 text-xs font-medium text-[var(--foreground)]"
            >
              {interest}
            </span>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4 py-6">
        <SectionHeader title="Actividades Organizadas" subtitle="Experiencias que Martin organizó." />
        <div className="flex flex-col gap-4 px-6 sm:px-8">
          {organizedActivities?.length === 0 && (
            <EmptyState
              headline="Todavía no organizaste actividades."
              description="Creá una actividad para empezar a construir tu comunidad."
              ctaLabel="Crear Actividad"
            />
          )}
          {organizedActivities?.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} variant="horizontal" />
          ))}
        </div>
      </section>
    </>
  );
}
