export interface Moment {
  id: string;
  activityId: string;
  organizerId: string;
  participantIds: string[];
  coverImage: string;
  caption: string;
  likes: number;
  commentsCount: number;
  date: string;
  neighborhood: string;
  tags: string[];
}
