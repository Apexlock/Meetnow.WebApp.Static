import { useQuery } from "@tanstack/react-query";
import { FeedService } from "@/services/feedService";

export function useFeedQuery() {
  return useQuery({
    queryKey: ["feed"],
    queryFn: () => FeedService.getFeed(),
  });
}
