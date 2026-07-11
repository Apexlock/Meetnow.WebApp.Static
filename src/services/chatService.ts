import { delay } from "@/lib/delay";
import type { Conversation } from "@/types";
import conversationsData from "@/mock/conversations.json";

const conversations = conversationsData as Conversation[];

export const ChatService = {
  async getConversations(): Promise<Conversation[]> {
    return delay(conversations);
  },

  async getConversationById(id: string): Promise<Conversation | undefined> {
    return delay(conversations.find((conversation) => conversation.id === id));
  },

  async getTotalUnreadCount(): Promise<number> {
    return delay(conversations.reduce((sum, conversation) => sum + conversation.unreadCount, 0));
  },
};
