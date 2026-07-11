import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-[16px] bg-[var(--secondary-bg)]", className)}
      aria-hidden="true"
      {...props}
    />
  );
}

export { Skeleton };
