import { create } from "zustand";

interface ExploreStoreState {
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
}

export const useExploreStore = create<ExploreStoreState>()((set) => ({
  selectedId: null,
  setSelectedId: (id) => set({ selectedId: id }),
}));
