import { create } from "zustand";

type AppState = {
  refreshKey: number;
  refresh: () => void;
};
export const useAppStore = create<AppState>((set) => ({
  refreshKey: 0,
  refresh: () => set((s) => ({ refreshKey: s.refreshKey + 1 }))
}));
