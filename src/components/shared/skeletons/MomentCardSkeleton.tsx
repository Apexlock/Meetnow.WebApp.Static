import { Skeleton } from "@/components/ui/skeleton";

export function MomentCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--card)]">
      <Skeleton className="h-72 w-full rounded-none sm:h-80" />
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-9 rounded-full" />
          <Skeleton className="h-4 w-1/3" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  );
}
