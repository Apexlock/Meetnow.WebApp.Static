import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ReliabilityBadgeProps {
  reliability: number;
  className?: string;
}

export function ReliabilityBadge({ reliability, className }: ReliabilityBadgeProps) {
  return (
    <Badge variant="reliability" className={className}>
      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
      <span>{reliability}% Confiable</span>
    </Badge>
  );
}
