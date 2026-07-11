export interface User {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  age: number;
  avatarUrl: string;
  coverUrl: string;
  bio: string;
  occupation: string;
  neighborhood: string;
  distanceLabel: string;
  verified: boolean;
  communityScore: number;
  communityTitle: string;
  reliability: number;
  activitiesCompleted: number;
  activitiesOrganized: number;
  friendsMade: number;
  memberSince: string;
  interests: string[];
}
