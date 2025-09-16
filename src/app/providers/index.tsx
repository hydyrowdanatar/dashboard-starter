import { QueryClientProvider } from './QueryClientProvide';
import { Intl } from './IntlProvider.tsx';
import { ThemeProvider } from '~app/providers/ThemeProvider.tsx';
import { BrowserRouter } from '~app/providers/RouterProvider.tsx';

export const Providers = () => {
  return (
    <QueryClientProvider>
      <Intl>
        <ThemeProvider>
          <BrowserRouter />
        </ThemeProvider>
      </Intl>
    </QueryClientProvider>
  );
};
