import { delay } from "@/lib/delay";
import type { Activity } from "@/types";
import activitiesData from "@/mock/activities.json";

const activities = activitiesData as Activity[];

export const ActivityService = {
  async getActivities(): Promise<Activity[]> {
    return delay(activities);
  },

  async getActivityById(id: string): Promise<Activity | undefined> {
    return delay(activities.find((activity) => activity.id === id));
  },

  async getUpcomingActivities(): Promise<Activity[]> {
    return delay(activities.filter((activity) => activity.status === "upcoming" || activity.status === "ongoing"));
  },

  async getActivitiesByIds(ids: string[]): Promise<Activity[]> {
    const idSet = new Set(ids);
    return delay(activities.filter((activity) => idSet.has(activity.id)));
  },

  async getActivitiesByOrganizer(organizerId: string): Promise<Activity[]> {
    return delay(activities.filter((activity) => activity.organizerId === organizerId));
  },
};
