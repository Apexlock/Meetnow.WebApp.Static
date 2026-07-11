import { Skeleton } from "@/components/ui/skeleton";

export function BusinessCardSkeleton() {
  return (
    <div className="flex w-72 shrink-0 flex-col overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--card)]">
      <Skeleton className="h-32 w-full rounded-none" />
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center gap-3">
          <Skeleton className="h-11 w-11 rounded-full" />
          <Skeleton className="h-4 w-1/2" />
        </div>
        <Skeleton className="h-9 w-full" />
      </div>
    </div>
  );
}
