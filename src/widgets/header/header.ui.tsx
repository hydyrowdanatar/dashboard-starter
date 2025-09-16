import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Flex, Layout, Typography } from 'antd';

interface IProps {
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  collapsed: boolean;
}

const Header: React.FC<IProps> = ({ setCollapsed, collapsed }) => {

  const { Header } = Layout;
  return (
    <Header style={{ padding: 10 }}>
      <Flex justify={'space-between'} align={'center'}
            style={{ width: '100%', height: '100%' }}>
        <div onClick={() => setCollapsed(!collapsed)}
             style={{ cursor: 'pointer', padding: '0 15px', fontSize: '16px' }}>
          {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        </div>

        <Flex justify={'center'} align={'center'} gap={10}>
          <div>
            <Typography style={{ fontSize: '14px', fontWeight: 'bold' }}>Danatar</Typography>
            <Typography style={{ fontSize: '12px' }}>Admin</Typography>
          </div>
          <UserOutlined style={{ fontSize: '40px' }} />
        </Flex>
      </Flex>
    </Header>
  );
};
export default Header;