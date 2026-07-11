"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { HeroHeader } from "@/components/shared/HeroHeader";
import { FilterChip, FilterChipGroup } from "@/components/shared/FilterChip";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const CATEGORIES = ["Correr", "Pádel", "Fútbol", "Cine", "Café", "Ajedrez", "Fotografía", "Juegos de Mesa", "Senderismo", "Gimnasio"];

const activitySchema = z.object({
  title: z.string().min(3, "Dale a tu actividad un título corto y claro."),
  neighborhood: z.string().min(2, "Contales a otros dónde va a ser."),
  date: z.string().min(1, "Elegí una fecha."),
  description: z.string().min(10, "Describí tu actividad en pocas palabras."),
});

type ActivityFormValues = z.infer<typeof activitySchema>;

export default function CreatePage() {
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ActivityFormValues>({
    resolver: zodResolver(activitySchema),
  });

  const onSubmit = handleSubmit(async (values) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    toast.success("Actividad creada", {
      description: `"${values.title}" está lista. Tu comunidad va a poder unirse.`,
    });
    reset();
  });

  return (
    <>
      <HeroHeader title="Crear Actividad" subtitle="Compartí una experiencia con tu comunidad." />

      <form onSubmit={onSubmit} className="flex flex-col gap-6 py-6">
        <div className="flex flex-col gap-2">
          <label className="px-6 text-sm font-medium text-[var(--foreground)] sm:px-8">Categoría</label>
          <FilterChipGroup>
            {CATEGORIES.map((item) => (
              <FilterChip key={item} label={item} selected={category === item} onClick={() => setCategory(item)} />
            ))}
          </FilterChipGroup>
        </div>

        <div className="flex flex-col gap-2 px-6 sm:px-8">
          <label htmlFor="title" className="text-sm font-medium text-[var(--foreground)]">
            Título
          </label>
          <Input id="title" placeholder="Corrida matutina" {...register("title")} aria-invalid={Boolean(errors.title)} />
          {errors.title && <p className="text-xs text-[var(--danger)]">{errors.title.message}</p>}
        </div>

        <div className="flex flex-col gap-2 px-6 sm:px-8">
          <label htmlFor="neighborhood" className="text-sm font-medium text-[var(--foreground)]">
            Barrio
          </label>
          <Input id="neighborhood" placeholder="Palermo" {...register("neighborhood")} aria-invalid={Boolean(errors.neighborhood)} />
          {errors.neighborhood && <p className="text-xs text-[var(--danger)]">{errors.neighborhood.message}</p>}
        </div>

        <div className="flex flex-col gap-2 px-6 sm:px-8">
          <label htmlFor="date" className="text-sm font-medium text-[var(--foreground)]">
            Fecha
          </label>
          <Input id="date" type="date" {...register("date")} aria-invalid={Boolean(errors.date)} />
          {errors.date && <p className="text-xs text-[var(--danger)]">{errors.date.message}</p>}
        </div>

        <div className="flex flex-col gap-2 px-6 sm:px-8">
          <label htmlFor="description" className="text-sm font-medium text-[var(--foreground)]">
            Descripción
          </label>
          <textarea
            id="description"
            placeholder="Describí tu actividad..."
            rows={4}
            className="rounded-[16px] border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--secondary-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            {...register("description")}
            aria-invalid={Boolean(errors.description)}
          />
          {errors.description && <p className="text-xs text-[var(--danger)]">{errors.description.message}</p>}
        </div>

        <div className="px-6 sm:px-8">
          <Button type="submit" variant="primary" size="lg" loading={isSubmitting} className="w-full">
            Crear Actividad
          </Button>
        </div>
      </form>
    </>
  );
}
