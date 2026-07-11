import { useQuery } from "@tanstack/react-query";
import { ActivityService } from "@/services/activityService";

export function useUpcomingActivitiesQuery() {
  return useQuery({
    queryKey: ["activities", "upcoming"],
    queryFn: () => ActivityService.getUpcomingActivities(),
  });
}

export function useAllActivitiesQuery() {
  return useQuery({
    queryKey: ["activities", "all"],
    queryFn: () => ActivityService.getActivities(),
  });
}
