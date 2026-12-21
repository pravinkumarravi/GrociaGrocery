import { create } from "zustand";

interface UserState {
  isLoggedIn: boolean;
  name: string;
  email: string;
  favoriteIds: string[];
  login: (username?: string) => void;
  logout: () => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
}

export const useUserStore = create<UserState>((set, get) => ({
  isLoggedIn: false,
  name: "Alex Morgan",
  email: "alex.morgan@grocia.app",
  favoriteIds: ["carrots", "tomatoes"],

  login: (username) =>
    set({
      isLoggedIn: true,
      name: username && username.trim().length > 0 ? username.trim() : "Alex Morgan",
    }),

  logout: () => set({ isLoggedIn: false }),

  toggleFavorite: (productId) =>
    set((state) => {
      const exists = state.favoriteIds.includes(productId);
      return {
        favoriteIds: exists
          ? state.favoriteIds.filter((id) => id !== productId)
          : [...state.favoriteIds, productId],
      };
    }),

  isFavorite: (productId) => get().favoriteIds.includes(productId),
}));
