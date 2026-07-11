import { delay } from "@/lib/delay";
import type { User } from "@/types";
import usersData from "@/mock/users.json";

const users = usersData as User[];

export const UserService = {
  async getUsers(): Promise<User[]> {
    return delay(users);
  },

  async getUserById(id: string): Promise<User | undefined> {
    return delay(users.find((user) => user.id === id));
  },

  async getUsersByIds(ids: string[]): Promise<User[]> {
    const idSet = new Set(ids);
    return delay(users.filter((user) => idSet.has(user.id)));
  },

  async getCurrentUser(): Promise<User> {
    const martin = users.find((user) => user.id === "u-001");
    if (!martin) throw new Error("Mock user not found");
    return delay(martin);
  },
};
