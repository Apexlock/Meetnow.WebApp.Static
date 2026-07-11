import { Skeleton } from "@/components/ui/skeleton";

export function UserCardSkeleton() {
  return (
    <div className="flex flex-col gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-5">
      <div className="flex items-center gap-3">
        <Skeleton className="h-16 w-16 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <Skeleton className="h-6 w-1/3 rounded-full" />
      <Skeleton className="h-9 w-full" />
    </div>
  );
}
