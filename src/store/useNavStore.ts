import { create } from "zustand";
import type { CategoryId, ScreenName } from "../types";

interface NavState {
  screen: ScreenName;
  history: ScreenName[];
  selectedProductId: string;
  selectedCategory: CategoryId;
  searchQuery: string;
  isDeliveryMethodOpen: boolean;
  isDeliveryDaysOpen: boolean;
  navigate: (screen: ScreenName, params?: { productId?: string; category?: CategoryId }) => void;
  replace: (screen: ScreenName) => void;
  goBack: () => void;
  setCategory: (category: CategoryId) => void;
  setSearchQuery: (query: string) => void;
  openDeliveryMethod: () => void;
  closeDeliveryMethod: () => void;
  openDeliveryDays: () => void;
  closeDeliveryDays: () => void;
}

export const useNavStore = create<NavState>((set) => ({
  screen: "splash",
  history: [],
  selectedProductId: "carrots",
  selectedCategory: "all",
  searchQuery: "",
  isDeliveryMethodOpen: false,
  isDeliveryDaysOpen: false,

  navigate: (screen, params) =>
    set((state) => ({
      history:
        state.screen === screen || state.screen === "splash" || state.screen === "onboarding"
          ? state.history
          : [...state.history.slice(-15), state.screen],
      screen,
      selectedProductId: params?.productId ?? state.selectedProductId,
      selectedCategory: params?.category ?? state.selectedCategory,
    })),

  replace: (screen) => set({ screen, history: [] }),

  goBack: () =>
    set((state) => {
      if (state.history.length === 0) {
        return { screen: "home" };
      }
      const prev = state.history[state.history.length - 1];
      return {
        screen: prev,
        history: state.history.slice(0, -1),
      };
    }),

  setCategory: (selectedCategory) => set({ selectedCategory }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  openDeliveryMethod: () => set({ isDeliveryMethodOpen: true }),
  closeDeliveryMethod: () => set({ isDeliveryMethodOpen: false }),
  openDeliveryDays: () => set({ isDeliveryDaysOpen: true }),
  closeDeliveryDays: () => set({ isDeliveryDaysOpen: false }),
}));
