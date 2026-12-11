import React from 'react';
import { Menu } from 'antd';
import { menuItems } from '../../mock/menuItems';
import './SideBar.css';

interface SideBarProps {
  selectedKey: string;
  onMenuSelect: (key: string) => void;
}

const SideBar: React.FC<SideBarProps> = ({ selectedKey, onMenuSelect }) => {
  return (
    <>
      <div className="sidebar-brand">
        <img src={`${process.env.PUBLIC_URL}/assets/logo.png`} alt="Tidy AI" />
      </div>
      <Menu
        onClick={({ key }) => onMenuSelect(key)}
        className="sidebar-menu"
        style={{ width: '100%' }}
        selectedKeys={[selectedKey]}
        defaultOpenKeys={['projects', 'other-conversations']}
        mode="inline"
        theme="dark"
        items={menuItems}
      />
    </>
  );
};

export default SideBar;