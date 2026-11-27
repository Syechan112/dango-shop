import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';

export const RoleRoute: React.FC = () => {
  const user = useAuthStore((state) => state.currentUser);

  if (!user || !user.is_active) {
    return <Navigate to="/seller/login" replace />;
  }

  return <Outlet />;
};
