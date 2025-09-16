import { AuthService } from '~shared/api/auth/auth.service';
import { queryOptions } from '@tanstack/react-query';
import { queryClient } from '~shared/lib/react-query';
import { authTypes } from '.';

export class AuthQueries {
  static currentUserQuery() {
    const queryKey = ['profile'];
    return queryOptions<authTypes.Profile>({
      queryKey,
      queryFn: async () => {
        const res = await AuthService.currentUserQuery();
        return res;
      },
      initialData: () => this.getInitialData<authTypes.Profile>(queryKey),
      initialDataUpdatedAt: () => this.getQueryDataUpdateAt(queryKey),
    });
  }

  private static getInitialData<T>(queryKey: string[]) {
    return queryClient.getQueryData<T>(queryKey);
  }

  private static getQueryDataUpdateAt<T>(slug: string[]) {
    return queryClient.getQueryState<T>(slug)?.dataUpdatedAt;
  }
}
