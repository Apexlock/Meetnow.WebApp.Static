import { useQuery } from "@tanstack/react-query";
import { UserService } from "@/services/userService";
import { ActivityService } from "@/services/activityService";

export function useCurrentUserQuery() {
  return useQuery({
    queryKey: ["session", "currentUser"],
    queryFn: () => UserService.getCurrentUser(),
  });
}

export function useOrganizedActivitiesQuery(userId: string | undefined) {
  return useQuery({
    queryKey: ["activities", "organizer", userId],
    queryFn: () => ActivityService.getActivitiesByOrganizer(userId as string),
    enabled: Boolean(userId),
  });
}
