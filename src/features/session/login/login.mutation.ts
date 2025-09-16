import {
  DefaultError,
  UseMutationOptions,
  useMutation,
} from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { AuthService } from '~shared/api/auth/auth.service';
import { TOKEN_HEADER } from '~shared/utils/constant';
import { authTypes } from '~shared/api/auth';

export function useLoginMutation(
  options?: Pick<
    UseMutationOptions<
      Awaited<ReturnType<typeof AuthService.loginUserMutation>>,
      DefaultError,
      authTypes.LoginDto,
      unknown
    >,
    'mutationKey' | 'onMutate' | 'onSuccess' | 'onError' | 'onSettled'
  >,
) {
  const navigate = useNavigate();
  const {
    mutationKey = [],
    onMutate,
    onSuccess,
    onError,
    onSettled,
  } = options || {};

  return useMutation({
    mutationKey: ['session', 'login-user', ...mutationKey],

    mutationFn: async (loginUserDto: authTypes.LoginDto) =>
      AuthService.loginUserMutation(loginUserDto),

    onMutate,

    onSuccess: async (response, variables, context) => {
      localStorage.setItem(TOKEN_HEADER, response.data.token);
      navigate('/');

      await onSuccess?.(response, variables, context);
    },

    onError,

    onSettled,
  });
}
