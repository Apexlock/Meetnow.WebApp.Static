"use client";

import { useMemo, useState } from "react";
import { useDiscoverActivitiesQuery, useFeaturedBusinessesQuery } from "@/features/discover/hooks/useDiscoverQuery";
import { HeroHeader } from "@/components/shared/HeroHeader";
import { SearchBar } from "@/components/shared/SearchBar";
import { FilterChip, FilterChipGroup } from "@/components/shared/FilterChip";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ActivityCard } from "@/components/shared/ActivityCard";
import { BusinessCard } from "@/components/shared/BusinessCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { FloatingActionButton } from "@/components/shared/FloatingActionButton";
import { ActivityCardSkeleton } from "@/components/shared/skeletons";

const FILTERS = ["Cerca", "Verificado", "Hoy", "Fin de semana", "Gimnasio", "Cine", "Fútbol", "Pádel", "Café", "Fotografía"];

export default function DiscoverPage() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const { data: activities, isLoading } = useDiscoverActivitiesQuery();
  const { data: businesses } = useFeaturedBusinessesQuery();

  const filteredActivities = useMemo(() => {
    if (!activities) return [];
    return activities.filter((activity) => {
      const matchesQuery = activity.title.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = !activeFilter || activity.category.toLowerCase().includes(activeFilter.toLowerCase());
      return matchesQuery && matchesFilter;
    });
  }, [activities, query, activeFilter]);

  return (
    <>
      <HeroHeader
        title="Descubrir"
        subtitle="¿Qué puedo hacer hoy?"
        search={<SearchBar value={query} onChange={setQuery} />}
      />

      <FilterChipGroup>
        {FILTERS.map((filter) => (
          <FilterChip
            key={filter}
            label={filter}
            selected={activeFilter === filter}
            onClick={() => setActiveFilter(activeFilter === filter ? null : filter)}
          />
        ))}
      </FilterChipGroup>

      {businesses && businesses.length > 0 && (
        <section className="flex flex-col gap-4 py-6">
          <SectionHeader title="Negocios Destacados" subtitle="Lugares locales que organizan actividades cerca tuyo." />
          <div className="no-scrollbar flex gap-4 overflow-x-auto px-6 pb-1 sm:px-8">
            {businesses.map((business) => (
              <BusinessCard key={business.id} business={business} variant="carousel" />
            ))}
          </div>
        </section>
      )}

      <section className="flex flex-col gap-4 py-2">
        <SectionHeader title="Actividades Cerca Tuyo" subtitle="Elegidas según tus intereses." />
        <div className="grid grid-cols-1 gap-5 px-6 sm:grid-cols-2 sm:px-8">
          {isLoading && Array.from({ length: 4 }).map((_, index) => <ActivityCardSkeleton key={index} />)}

          {!isLoading && filteredActivities.length === 0 && (
            <div className="sm:col-span-2">
              <EmptyState
                headline="Ninguna actividad coincide con tu búsqueda."
                description="Probá con otro filtro o descubrí qué está pasando este fin de semana."
                ctaLabel="Limpiar Filtros"
                onCtaClick={() => {
                  setQuery("");
                  setActiveFilter(null);
                }}
              />
            </div>
          )}

          {!isLoading && filteredActivities.map((activity) => <ActivityCard key={activity.id} activity={activity} />)}
        </div>
      </section>

      <FloatingActionButton href="/create" />
    </>
  );
}