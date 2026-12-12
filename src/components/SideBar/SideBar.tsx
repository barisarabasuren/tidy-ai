import React, { useEffect, useState } from 'react';
import { Menu } from 'antd';
import type { MockMenuItems } from '../../mock/menuItems';
import { getAncestorKeys } from '../../utils/getAncestorKeys';
import './SideBar.css';

interface SideBarProps {
  items: MockMenuItems;
  selectedKey: string;
  onMenuSelect: (key: string) => void;
}

const SideBar: React.FC<SideBarProps> = ({
  items,
  selectedKey,
  onMenuSelect,
}) => {
  const [openKeys, setOpenKeys] = useState([
    'projects',
    'other-conversations',
  ]);

  useEffect(() => {
    const ancestors = getAncestorKeys(items, selectedKey);
    if (ancestors) {
      setOpenKeys((currentKeys) =>
        Array.from(new Set([...currentKeys, ...ancestors])),
      );
    }
  }, [items, selectedKey]);

  return (
    <>
      <div className="sidebar-brand">
        <img src={`${process.env.PUBLIC_URL}/assets/logo.png`} alt="Tidy AI" />
      </div>
      <Menu
        onClick={({ key }) => onMenuSelect(key)}
        className="sidebar-menu"
        style={{ width: '100%' }}
        openKeys={openKeys}
        onOpenChange={setOpenKeys}
        selectedKeys={[selectedKey]}
        mode="inline"
        theme="dark"
        items={items}
      />
    </>
  );
};

export default SideBar;