import { Layout } from 'antd';
import LoginForm from '~features/session/login';

export const LoginPage = () => {


  return (
    <Layout
      style={{ minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <LoginForm />
    </Layout>
  );
};
