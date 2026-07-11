import { delay } from "@/lib/delay";
import type { AppNotification } from "@/types";
import notificationsData from "@/mock/notifications.json";

const notifications = notificationsData as AppNotification[];

export const NotificationService = {
  async getNotifications(): Promise<AppNotification[]> {
    return delay(notifications);
  },

  async getUnreadCount(): Promise<number> {
    return delay(notifications.filter((notification) => !notification.read).length);
  },
};
