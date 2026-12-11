import React from 'react';
import { Layout } from 'antd';
import SideBar from '../components/SideBar/SideBar';
import './HomePage.css';

const { Sider, Content } = Layout;

interface HomePageProps {
  selectedKey: string;
  onMenuSelect: (key: string) => void;
  children: React.ReactNode;
}

const HomePage: React.FC<HomePageProps> = ({
  selectedKey,
  onMenuSelect,
  children,
}) => {
  return (
    <Layout className="home-layout">
      <Sider width={260} className="home-sidebar">
        <SideBar selectedKey={selectedKey} onMenuSelect={onMenuSelect} />
      </Sider>
      <Content className="home-content">{children}</Content>
    </Layout>
  );
};

export default HomePage;