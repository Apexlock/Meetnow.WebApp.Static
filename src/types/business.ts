export interface Business {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
  coverUrl: string;
  description: string;
  openingHours: string;
  rating: string;
  reviewsCount: number;
  neighborhood: string;
  distanceLabel: string;
  followers: number;
  upcomingActivityIds: string[];
  website: string;
}
