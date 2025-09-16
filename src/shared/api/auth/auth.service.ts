import { api, FetchContracts } from '~shared/api/fetch';
import { LoginDtoSchema } from '~shared/api/auth/auth.shema.ts';
import { authTypes, authSchema } from '.';

export class AuthService {
  static loginUserMutation(loginData: authTypes.LoginDto) {
    const userDto = FetchContracts.requestContract(LoginDtoSchema, loginData);
    return api
      .post('auth/admin-signin', userDto)
      .then(
        FetchContracts.responseContract(authSchema.LoginResponseDtoSchema),
      );
  }

  static currentUserQuery = () =>
    api
      .get('auth/admin-info')
      .then(FetchContracts.responseContract(authSchema.ProfileDtoSchema));
}
