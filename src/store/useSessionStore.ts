import { create } from "zustand";
import type { User } from "@/types";

interface SessionState {
  currentUser: User | null;
  setCurrentUser: (user: User) => void;
}

// The MVP always starts "logged in" as Martin Alvarez. This store is populated
// once on app load via UserService.getCurrentUser() and read everywhere else.
export const useSessionStore = create<SessionState>((set) => ({
  currentUser: null,
  setCurrentUser: (user) => set({ currentUser: user }),
}));
