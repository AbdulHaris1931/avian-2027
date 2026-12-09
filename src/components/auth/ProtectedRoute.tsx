import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import type { AppRole } from '@/types/avian';

interface ProtectedRouteProps {
  allowedRoles: AppRole[];
  redirectTo: string;
  children: React.ReactNode;
}

export function ProtectedRoute({ allowedRoles, redirectTo, children }: ProtectedRouteProps) {
  const { session, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-obsidian text-gold font-heading tracking-[0.2em] text-sm uppercase">
        Verifying Credentials…
      </div>
    );
  }

  if (!session || !allowedRoles.includes(session.role)) {
    return <Navigate to={redirectTo} state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}
