import { LoaderFunctionArgs, redirect } from 'react-router-dom';
import { TOKEN_HEADER } from '~shared/utils/constant';

export class LoginLoader {
  static async loginPage(args: LoaderFunctionArgs) {
    const token = localStorage.getItem(TOKEN_HEADER);
    if (token && token.length > 0) return redirect('/');

    return args;
  }
}
