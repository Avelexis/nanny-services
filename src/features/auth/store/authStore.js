import { create } from 'zustand';

import {
  registerWithProfile,
  loginWithProfile,
  logout,
} from '../services/authService';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthLoading: true,
  isAuthSubmitting: false,

  setUser: (user) => set({ user }),

  setAuthLoading: (isLoading) => set({ isAuthLoading: isLoading }),

  register: async (name, email, password) => {
    set({ isAuthSubmitting: true });

    try {
      const user = await registerWithProfile(name, email, password);

      set({ user });
    } finally {
      set({ isAuthSubmitting: false });
    }
  },

  login: async (email, password) => {
    set({ isAuthSubmitting: true });

    try {
      const user = await loginWithProfile(email, password);

      set({ user });
    } finally {
      set({ isAuthSubmitting: false });
    }
  },

  logout: async () => {
    set({ isAuthSubmitting: true });

    try {
      await logout();

      set({ user: null });
    } finally {
      set({ isAuthSubmitting: false });
    }
  },
}));
