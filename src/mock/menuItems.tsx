import {
  CommentOutlined,
  FolderOutlined,
  SettingOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';

export type MockMenuItems = NonNullable<MenuProps['items']>;

export const menuItems: MockMenuItems = [
  {
    key: 'new-chat',
    label: 'New Chat',
    icon: <SettingOutlined />,
  },
  {
    key: 'projects',
    label: 'Projects',
    icon: <FolderOutlined />,
    children: [
      {
        key: 'apartment-hunt',
        label: 'Apartment hunt',
        children: [
          { key: '58310472', label: 'Berlin Kiez & Rent Radar' },
          { key: '21684735', label: 'Berlin Viewing' },
          { key: '94027168', label: 'Berlin Flat Pitches' },
        ],
      },
      {
        key: 'stitch-pattern-lab',
        label: 'Stitch & Pattern Lab',
        children: [
          { key: '73194620', label: 'Choosing a knitting stitch' },
          { key: '45830217', label: 'Reading a crochet pattern' },
          { key: '82517463', label: 'Yarn weight guide' },
        ],
      },
      {
        key: 'travel',
        label: 'Travel',
        children: [
          { key: '39462081', label: 'Weekend in Copenhagen' },
          { key: '61753824', label: 'Berlin to Prague by train' },
          { key: '28049175', label: 'Carry-on packing list' },
        ],
      },
    ],
  },
  {
    key: 'temporary-chats',
    label: 'Temporary chats',
    icon: <ClockCircleOutlined />,
    children: [
      { key: '51086324', label: 'Eiffel Tower height?' },
      { key: '76231948', label: 'USB-C vs Thunderbolt 4' },
      { key: '14827593', label: 'Boiling time for soft eggs' },
      { key: '93641027', label: 'Metric to imperial cups' },
      { key: '40572816', label: 'Can you freeze fresh ginger?' },
    ],
  },
  {
    key: 'other-conversations',
    label: 'Other Conversations',
    icon: <CommentOutlined />,
    children: [
      { key: '82946137', label: 'Comparing mechanical key...' },
      { key: '37150862', label: 'Learning how espresso extr...' },
    ],
  },
];
