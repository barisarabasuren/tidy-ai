import React from 'react';
import { Menu } from 'antd';
import { menuItems } from '../../mock/menuItems';
import './SideBar.css';

const SideBar: React.FC = () => {
  return (
    <>
      <div className="sidebar-brand">
        <img src={`${process.env.PUBLIC_URL}/assets/logo.png`} alt="Tidy AI" />
      </div>
      <Menu
        onClick={(event) => {
          console.log('click ', event);
        }}
        className="sidebar-menu"
        style={{ width: '100%' }}
        defaultSelectedKeys={['new-chat']}
        defaultOpenKeys={['projects', 'other-conversations']}
        mode="inline"
        theme="dark"
        items={menuItems}
      />
    </>
  );
};

export default SideBar;