import { useQuery } from "@tanstack/react-query";
import { ActivityService } from "@/services/activityService";
import { BusinessService } from "@/services/businessService";

export function useDiscoverActivitiesQuery() {
  return useQuery({
    queryKey: ["discover", "activities"],
    queryFn: () => ActivityService.getActivities(),
  });
}

export function useFeaturedBusinessesQuery() {
  return useQuery({
    queryKey: ["discover", "businesses"],
    queryFn: () => BusinessService.getFeaturedBusinesses(),
  });
}
