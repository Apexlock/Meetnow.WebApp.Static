import { create } from "zustand";

export type NavTab = "feed" | "discover" | "create" | "messages" | "profile";

interface UIState {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeTab: "feed",
  setActiveTab: (tab) => set({ activeTab: tab }),
}));
