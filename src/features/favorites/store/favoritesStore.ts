import { create } from 'zustand';

import {
  getFavorites,
  addFavorite,
  removeFavorite,
} from '../services/favoritesService';

interface FavoritesState {
  favoriteIds: string[];
  isLoading: boolean;
  error: string | null;

  fetchFavorites: (uid: string) => Promise<void>;
  toggleFavorite: (uid: string, nannyId: string) => Promise<void>;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoriteIds: [],
  isLoading: false,
  error: null,

  fetchFavorites: async (uid) => {
    set({ isLoading: true, error: null });

    try {
      const favoriteIds = await getFavorites(uid);

      set({ favoriteIds });
    } catch (error) {
      console.error('Failed to fetch favorites:', error);

      set({
        error: 'Failed to load favorites. Please try again.',
      });
    } finally {
      set({ isLoading: false });
    }
  },

  toggleFavorite: async (uid, nannyId) => {
    const { favoriteIds } = get();

    const isFavorite = favoriteIds.includes(nannyId);

    set({ error: null });

    try {
      if (isFavorite) {
        await removeFavorite(uid, nannyId);

        set((state) => ({
          favoriteIds: state.favoriteIds.filter((id) => id !== nannyId),
        }));
      } else {
        await addFavorite(uid, nannyId);

        set((state) => ({
          favoriteIds: [...state.favoriteIds, nannyId],
        }));
      }
    } catch (error) {
      console.error('Failed to update favorites:', error);

      set({
        error: 'Failed to update favorites. Please try again.',
      });

      throw error;
    }
  },

  clearFavorites: () => {
    set({
      favoriteIds: [],
      error: null,
      isLoading: false,
    });
  },
}));
