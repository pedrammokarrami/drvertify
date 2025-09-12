import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { authService } from '@/lib/auth';

interface GuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
}

export function Guard({ children, requireAuth = true }: GuardProps) {
  const location = useLocation();
  const isAuthenticated = authService.isAuthenticated();

  useEffect(() => {
    // If user is authenticated but no user data in store, fetch it
    if (isAuthenticated && !authService.getUser()) {
      authService.getCurrentUser()
        .then(user => {
          authService.setUser(user);
        })
        .catch(() => {
          authService.clearSession();
        });
    }
  }, [isAuthenticated]);

  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  if (!requireAuth && isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  return <>{children}</>;
}
