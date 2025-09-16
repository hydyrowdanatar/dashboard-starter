import React from 'react';
import { Button, Result } from 'antd';
import {  useRouteError } from 'react-router-dom';
// import { TOKEN_HEADER } from '~shared/utils/constant';

const ErrorPage: React.FC = () => {
  const error = useRouteError() as {
    status?: number;
    statusText?: string;
    message?: string;
  };
  // const navigate = useNavigate();

  const getStatus = (status?: number): '403' | '404' | '500' => {
    if (status === 403) return '403';
    if (status === 404) return '404';
    return '500'; // Default to internal server error
  };

  // function navigateWhenError() {
  //   if (getStatus(error?.status) === '500') {
  //     localStorage.removeItem(TOKEN_HEADER);
  //     navigate('/login', { replace: true });
  //     window.location.reload();
  //   } else {
  //     navigate('/login', { replace: true });
  //   }
  // }

  return (
    <Result
      status={getStatus(error?.status)}
      title={error?.status || 'Ýalňyşlyk!'}
      subTitle={error?.message || 'Siziň gözleýän sahypaňyz tapylmady.'}
      extra={
        <Button type="primary">
          Baş sahypa dolanmak
        </Button>
      }
    />
  );
};

export default ErrorPage;
