import { lazy } from 'react';
import { LoaderFunctionArgs, RouteObject } from 'react-router-dom';

const loginPageLoader = (args: LoaderFunctionArgs) =>
  import('./login-page.model').then((module) =>
    module.LoginLoader.loginPage(args)
  );

const LoginPage = lazy(() =>
  import('./login-page.ui').then((module) => ({
    default: module.LoginPage,
  }))
);

export const LoginPageRoute: RouteObject = {
  path: '/login',
  element: <LoginPage />,
  loader: loginPageLoader,
};
