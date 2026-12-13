import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

import { useAuth } from '../../hooks/useAuth';

interface ProtectedRouteProps {
  children: ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isAuthLoading } = useAuth();

  // Чекаємо, поки Firebase перевірить авторизацію
  if (isAuthLoading) {
    return <div>Checking authentication...</div>;
  }

  // Якщо користувач не авторизований — перенаправляємо на Home
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Якщо авторизований — показуємо захищену сторінку
  return children;
}

export default ProtectedRoute;
