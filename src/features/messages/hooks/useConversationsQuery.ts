import { useQuery } from "@tanstack/react-query";
import { ChatService } from "@/services/chatService";

export function useConversationsQuery() {
  return useQuery({
    queryKey: ["conversations"],
    queryFn: () => ChatService.getConversations(),
  });
}
