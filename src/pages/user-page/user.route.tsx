import { RouteObject } from 'react-router-dom';
import UserPage from '~pages/user-page/user-page.ui.tsx';

export const UserPageRoute: RouteObject = {
  path: '/',
  element: <UserPage />,
};
