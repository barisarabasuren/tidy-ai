import React from 'react';
import { Layout } from 'antd';
import SideBar from '../components/SideBar/SideBar';
import './HomePage.css';

const { Sider, Content } = Layout;

const HomePage: React.FC = () => {
  return (
    <Layout className="home-layout">
      <Sider width={260} className="home-sidebar">
        <SideBar />
      </Sider>
      <Content className="home-content">home page</Content>
    </Layout>
  );
};

export default HomePage;