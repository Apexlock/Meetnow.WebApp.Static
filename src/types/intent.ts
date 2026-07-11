export interface Intent {
  id: string;
  authorId: string;
  category: string;
  title: string;
  description: string;
  preferredDate: string;
  neighborhood: string;
  participantsNeeded: number;
  expiresAt: string;
}
