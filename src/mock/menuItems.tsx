import {
  CommentOutlined,
  FolderOutlined,
  SettingOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';

export const menuItems: NonNullable<MenuProps['items']> = [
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
          { key: 'berlin-kiez-rent-radar', label: 'Berlin Kiez & Rent Radar' },
          { key: 'berlin-viewing', label: 'Berlin Viewing' },
          { key: 'berlin-flat-pitches', label: 'Berlin Flat Pitches' },
        ],
      },
      {
        key: 'stitch-pattern-lab',
        label: 'Stitch & Pattern Lab',
        children: [
          { key: 'choosing-a-knitting-stitch', label: 'Choosing a knitting stitch' },
          { key: 'reading-a-crochet-pattern', label: 'Reading a crochet pattern' },
          { key: 'yarn-weight-guide', label: 'Yarn weight guide' },
        ],
      },
      {
        key: 'travel',
        label: 'Travel',
        children: [
          { key: 'weekend-in-copenhagen', label: 'Weekend in Copenhagen' },
          { key: 'berlin-to-prague-by-train', label: 'Berlin to Prague by train' },
          { key: 'carry-on-packing-list', label: 'Carry-on packing list' },
        ],
      },
    ],
  },
  {
    key: 'one-week-stands',
    label: 'One-week stands',
    icon: <ClockCircleOutlined />,
    children: [
      { key: 'eiffel-tower-height', label: 'Eiffel Tower height?' },
      { key: 'usb-c-thunderbolt-4', label: 'USB-C vs Thunderbolt 4' },
      { key: 'soft-eggs-boiling-time', label: 'Boiling time for soft eggs' },
      { key: 'metric-imperial-cups', label: 'Metric to imperial cups' },
      { key: 'freeze-fresh-ginger', label: 'Can you freeze fresh ginger?' },
    ],
  },
  {
    key: 'other-conversations',
    label: 'Other Conversations',
    icon: <CommentOutlined />,
    children: [
      { key: 'comparing-mechanical-keyboards', label: 'Comparing mechanical key...' },
      { key: 'learning-espresso-extraction', label: 'Learning how espresso extr...' },
    ],
  },
];
