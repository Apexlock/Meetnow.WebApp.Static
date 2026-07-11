export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  activityId: string;
  messages: Message[];
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
}
