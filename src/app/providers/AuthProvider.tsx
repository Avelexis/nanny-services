import { useEffect, type ReactNode } from 'react';
import type { UserProfile } from '../../types/user.types.ts';

import { subscribeToAuthChanges } from '../../services/firebase/auth.js';
import { getUserProfile } from '../../services/firebase/database.js';

import { useAuthStore } from '../../features/auth/store/authStore.js';
import { useFavoritesStore } from '../../features/favorites/store/favoritesStore.js';

interface AuthProviderProps {
  children: ReactNode;
}

function AuthProvider({ children }: AuthProviderProps) {
  const setUser = useAuthStore((state) => state.setUser);
  const setAuthLoading = useAuthStore((state) => state.setAuthLoading);

  const fetchFavorites = useFavoritesStore((state) => state.fetchFavorites);

  const clearFavorites = useFavoritesStore((state) => state.clearFavorites);

  useEffect(() => {
    let isMounted = true;

    const unsubscribe = subscribeToAuthChanges(
      (firebaseUser: UserProfile | null) => {
        const syncUser = async () => {
          if (!firebaseUser) {
            if (isMounted) {
              setUser(null);
              clearFavorites();
              setAuthLoading(false);
            }
            return;
          }

          try {
            const profile = await getUserProfile(firebaseUser.uid);

            if (!isMounted) return;

            if (!profile) {
              setUser(null);
              clearFavorites();
              setAuthLoading(false);
              return;
            }

            setUser({
              uid: profile.uid,
              name: profile.name,
              email: profile.email,
              createdAt: profile.createdAt,
            });

            // Очищаємо попередній список перед завантаженням нового.
            clearFavorites();

            // Завантажуємо обраних нянь поточного користувача.
            await fetchFavorites(firebaseUser.uid);
          } catch (error) {
            console.error('Failed to synchronize user profile:', error);

            if (isMounted) {
              setUser(null);
              clearFavorites();
            }
          } finally {
            if (isMounted) {
              setAuthLoading(false);
            }
          }
        };

        void syncUser();
      },
    );

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [setUser, setAuthLoading, fetchFavorites, clearFavorites]);

  return children;
}

export default AuthProvider;
