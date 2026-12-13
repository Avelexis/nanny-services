import { useAuthStore } from '../features/auth/store/authStore';

export const useAuth = () => {
  const user = useAuthStore((state) => state.user);
  const isAuthLoading = useAuthStore((state) => state.isAuthLoading);

  const isAuthenticated = Boolean(user);

  return {
    user,
    isAuthenticated,
    isAuthLoading,
  };
};
