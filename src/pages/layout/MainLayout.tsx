import { useState } from 'react';
import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
import Header from '~widgets/header';
import Sidebar from '~widgets/sideBar';

const { Content } = Layout;

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout style={{ height: '100vh', width: '100%' }}>
      <Sidebar collapsed={collapsed} />
      <Layout style={{ height: '100vh', width: '100%' }}>
        <Header setCollapsed={setCollapsed} collapsed={collapsed} />
        <Content style={{ height: '100%', width: '100%', padding: 40 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;