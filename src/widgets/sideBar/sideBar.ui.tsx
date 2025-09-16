import { Layout, Menu, Typography } from 'antd';
import {
  UserOutlined,
  BorderInnerOutlined,
} from '@ant-design/icons';
import { FormattedMessage } from 'react-intl';


interface IProps {
  collapsed: boolean;
}

const { Sider } = Layout;

const Sidebar: React.FC<IProps> = ({ collapsed }) => {
  return (
    <Sider trigger={null} collapsible collapsed={collapsed} theme="light">
      <div style={{ height: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        {collapsed ?
          <Typography.Title level={1} style={{ fontFamily: 'cursive' }}>A.</Typography.Title>
          :
          <Typography.Title level={1} style={{ fontFamily: 'cursive' }}>Admin</Typography.Title>
        }
      </div>
      <Menu
        mode="inline"
        onClick={({ key }) => alert(key)}
        defaultSelectedKeys={['1']}
        items={[
          {
            key: '/',
            icon: <UserOutlined />,
            label: (
              <FormattedMessage
                id="menu.users"
                defaultMessage="Ullanyjylar"
              />
            ),
          },
          {
            key: '/points',
            icon: <BorderInnerOutlined />,
            label: (
              <FormattedMessage
                id="menu.points"
                defaultMessage="Nokatlar"
              />
            ),
          },
        ]}
      />
    </Sider>
  );
};

export default Sidebar;