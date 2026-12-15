import { create } from 'zustand';

import { getNannies } from '../services/nanniesService';

import type { Nanny } from '../../../types/nanny.types';

interface NanniesState {
  nannies: Nanny[];
  isLoading: boolean;
  error: string | null;

  fetchNannies: (limit?: number) => Promise<void>;
}

export const useNanniesStore = create<NanniesState>((set) => ({
  nannies: [],
  isLoading: false,
  error: null,

  fetchNannies: async (limit = 3) => {
    set({ isLoading: true, error: null });

    try {
      const nannies = await getNannies(limit);

      set({ nannies });
    } catch (error) {
      console.error('Failed to fetch nannies:', error);

      set({
        error: 'Failed to load nannies. Please try again.',
      });
    } finally {
      set({ isLoading: false });
    }
  },
}));
