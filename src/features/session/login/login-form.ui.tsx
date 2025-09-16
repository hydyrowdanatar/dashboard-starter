import { Button, Form, Input, Typography } from 'antd';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { useLoginMutation } from '~features/session/login/login.mutation.ts';


const LoginForm = () => {
  const { mutate, isError, isPending } = useLoginMutation();
  const onFinish = (values: any) => {
    console.log('Received values of form: ', values);
    mutate(values);
  };

  return (
    <Form
      name="login"
      initialValues={{ remember: true }}
      style={{ width: '50%' }}
      onFinish={onFinish}
    >
      <Form.Item
        name="password"
        rules={[{ required: true, message: 'Please input your Password!' }]}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <UserOutlined style={{ fontSize: 20 }} />
          <Input placeholder="Password" style={{ padding: '20px 10px' }} />
        </div>
      </Form.Item>
      <Form.Item
        name="phone_number"
        rules={[{ required: true, message: 'Please input your phone number!' }]}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <LockOutlined style={{ fontSize: 20 }} />
          <Input type="text" placeholder="Phone Number" style={{ padding: '20px 10px' }} />
        </div>
      </Form.Item>
      <Typography.Title type="danger" level={2}>
        {isError && 'Password or Phone number is incorrect!'}
      </Typography.Title>
      <Form.Item>
        <Button block type="primary" htmlType="submit" style={{ padding: 25 }} loading={isPending}>
          Log in
        </Button>
      </Form.Item>
    </Form>
  );

};

export default LoginForm;