import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ErrorPage from '~pages/error';
import { LoginPageRoute } from '~pages/login/login-page.route.tsx';
import MainLayout from '~pages/layout/MainLayout.tsx';
import { ProtectedRoute } from '~widgets/protected-route';
import { UserPageRoute } from '~pages/user-page';

export function BrowserRouter() {
  const browserRouter = createBrowserRouter([
    LoginPageRoute,
    {
      errorElement: <ErrorPage />,
      element: <ProtectedRoute component={<MainLayout />} />,
      children: [
        UserPageRoute,
      ],
    },
  ]);
  return <RouterProvider router={browserRouter} />;
}
