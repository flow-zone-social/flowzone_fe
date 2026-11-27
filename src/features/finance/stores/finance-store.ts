import { create } from "zustand";

interface FinanceStoreState {
  isCreateTransactionOpen: boolean;
  setCreateTransactionOpen: (open: boolean) => void;
}

export const useFinanceStore = create<FinanceStoreState>()((set) => ({
  isCreateTransactionOpen: false,
  setCreateTransactionOpen: (open) => set({ isCreateTransactionOpen: open }),
}));
