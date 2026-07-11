import { Avatar as BaseAvatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { VerifiedBadge } from "./VerifiedBadge";
import { cn } from "@/lib/utils";

interface AvatarProps {
  src: string;
  name: string;
  verified?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZE_MAP: Record<NonNullable<AvatarProps["size"]>, string> = {
  sm: "h-9 w-9",
  md: "h-12 w-12",
  lg: "h-16 w-16",
  xl: "h-24 w-24",
};

const BADGE_POSITION: Record<NonNullable<AvatarProps["size"]>, string> = {
  sm: "-bottom-0.5 -right-0.5",
  md: "-bottom-0.5 -right-0.5",
  lg: "bottom-0 right-0",
  xl: "bottom-1 right-1",
};

export function Avatar({ src, name, verified = false, size = "md", className }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <BaseAvatar className={SIZE_MAP[size]}>
        <AvatarImage src={src} alt={name} />
        <AvatarFallback>{initials}</AvatarFallback>
      </BaseAvatar>
      {verified && (
        <span className={cn("absolute rounded-full bg-[var(--card)]", BADGE_POSITION[size])}>
          <VerifiedBadge size={size === "xl" || size === "lg" ? "md" : "sm"} />
        </span>
      )}
    </span>
  );
}
