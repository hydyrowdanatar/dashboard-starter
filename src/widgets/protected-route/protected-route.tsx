import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { useAppStore } from '~shared/utils/store/appStore';
import { AuthQueries } from '~entities/auth/auth.queries.ts';
import Spinner from '~shared/ui/spinner';

interface ComProps {
  component: React.ReactNode;
}

export const ProtectedRoute: React.FC<ComProps> = ({ component }) => {
  const { setUserRole, userRole } = useAppStore();
  const { data, isLoading } = useQuery(AuthQueries.currentUserQuery());

  React.useEffect(() => {
    if (data?.data?.role) {
      setUserRole(data.data.role);
    }
  }, [data?.data?.role, setUserRole]);

  if (isLoading || userRole.length < 1) return <Spinner />;

  return component;
};
