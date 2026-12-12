import React, { useEffect, useState } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import { Button, Menu } from 'antd';
import type { MockMenuItems } from '../../mock/menuItems';
import { getAncestorKeys } from '../../utils/getAncestorKeys';
import './SideBar.css';

interface SideBarProps {
  items: MockMenuItems;
  selectedKey: string;
  onMenuSelect: (key: string) => void;
  onClose?: () => void;
}

const SideBar: React.FC<SideBarProps> = ({
  items,
  selectedKey,
  onMenuSelect,
  onClose,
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
        {onClose && (
          <Button
            aria-label="Close navigation"
            className="sidebar-close-button"
            icon={<CloseOutlined />}
            onClick={onClose}
            type="text"
          />
        )}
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