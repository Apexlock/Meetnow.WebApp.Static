import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface CommunityScoreBadgeProps {
  title: string;
  score: number;
  className?: string;
}

function formatScore(score: number): string {
  // Manual thousands separator (Argentine convention) instead of toLocaleString,
  // which can render differently between server and client and trigger hydration warnings.
  return score.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function CommunityScoreBadge({ title, score, className }: CommunityScoreBadgeProps) {
  return (
    <Badge variant="community" className={className}>
      <Sparkles className="h-3 w-3" aria-hidden="true" />
      <span>
        {title} · {formatScore(score)} pts
      </span>
    </Badge>
  );
}
