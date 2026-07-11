export type NotificationType =
  | "activity_joined"
  | "activity_reminder"
  | "message"
  | "nearby_activity"
  | "score_increase"
  | "moment_comment"
  | "invitation_accepted";

export interface AppNotification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  actorUserId: string;
  relatedActivityId: string;
  timestamp: string;
  read: boolean;
}
