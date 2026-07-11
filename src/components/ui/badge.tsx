import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[var(--secondary-bg)] text-[var(--foreground)]",
        verified: "border-transparent bg-[var(--verification-soft)] text-[var(--verification)]",
        community: "border-transparent bg-[var(--community-soft)] text-[var(--community)]",
        reliability: "border-transparent bg-[var(--reliability-soft)] text-[var(--reliability)]",
        outline: "border-[var(--border)] bg-transparent text-[var(--secondary-text)]",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
