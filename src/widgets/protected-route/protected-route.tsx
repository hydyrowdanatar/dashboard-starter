// import { useQuery } from '@tanstack/react-query';
// import React from 'react';
// import { AuthQueries } from '~entities/auth';
// import { useAppStore } from '~shared/utils/store/appStore';
// import { Spin } from 'antd';

interface ComProps {
  component: React.ReactNode;
}

export const ProtectedRoute: React.FC<ComProps> = ({ component }) => {
  // const { setUserRole, userRole } = useAppStore();
  // const { data, isLoading } = useQuery(AuthQueries.currentUserQuery());
  //
  // React.useEffect(() => {
  //   if (data?.userRole) {
  //     setUserRole(data.userRole);
  //   }
  // }, [data?.userRole, setUserRole]);
  //
  // if (isLoading || userRole.length < 1) return <Spin />;

  return component;
};
