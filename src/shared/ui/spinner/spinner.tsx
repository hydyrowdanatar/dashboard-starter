import { Space, Spin } from 'antd';

const Spinner = () => {
  return (
    <Space style={{
      width: '100%', height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      <Spin size="large" />
    </Space>
  );
};

export default Spinner;