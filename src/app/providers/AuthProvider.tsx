import { useEffect, type ReactNode } from 'react';
import type { UserProfile } from '../../types/user.types.ts';

import { subscribeToAuthChanges } from '../../services/firebase/auth.js';
import { getUserProfile } from '../../services/firebase/database.js';

import { useAuthStore } from '../../features/auth/store/authStore.js';

interface AuthProviderProps {
  children: ReactNode;
}

function AuthProvider({ children }: AuthProviderProps) {
  const setUser = useAuthStore((state) => state.setUser);
  const setAuthLoading = useAuthStore((state) => state.setAuthLoading);

  useEffect(() => {
    let isMounted = true;

    const unsubscribe = subscribeToAuthChanges(
      (firebaseUser: UserProfile | null) => {
        const syncUser = async () => {
          if (!firebaseUser) {
            if (isMounted) {
              setUser(null);
              setAuthLoading(false);
            }

            return;
          }

          try {
            const profile = await getUserProfile(firebaseUser.uid);

            if (!isMounted) return;

            if (!profile) {
              setUser(null);
              setAuthLoading(false);
              return;
            }

            setUser({
              uid: profile.uid,
              name: profile.name,
              email: profile.email,
              createdAt: profile.createdAt,
            });
          } catch (error) {
            console.error('Failed to synchronize user profile:', error);

            if (isMounted) {
              setUser(null);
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
  }, [setUser, setAuthLoading]);

  return children;
}

export default AuthProvider;
