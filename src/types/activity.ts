export type ActivityStatus = "upcoming" | "ongoing" | "completed" | "cancelled" | "full";

export interface Activity {
  id: string;
  title: string;
  category: string;
  categoryKey: string;
  categoryIcon: string;
  heroImage: string;
  organizerId: string;
  participantIds: string[];
  capacity: number;
  difficulty: string;
  neighborhood: string;
  distanceLabel: string;
  date: string;
  time: string;
  duration: string;
  description: string;
  equipment: string[];
  status: ActivityStatus;
  commentsCount: number;
  weather: string;
}
