import React, { useEffect, useState } from 'react';
import { Layout } from 'antd';
import type { MockMenuItems } from './mock/menuItems';
import { menuItems } from './mock/menuItems';
import type { ChatConversation } from './mock/chatConversations';
import { handleCreateChat } from './utils/handleCreateChat';
import { CHAT_ID_PARAM, handleMenuSelect } from './utils/handleMenuSelect';
import SideBar from './components/SideBar/SideBar';
import ChatPage from './pages/ChatPage';
import LandingPage from './pages/LandingPage';
import 'antd/dist/antd.css';
import './styles/global.css';

const { Sider, Content } = Layout;
const NEW_CHAT_KEY = 'new-chat';

const isChatId = (value: string | null): value is string =>
  value !== null && /^\d+$/.test(value);

const App: React.FC = () => {
  const [locationSearch, setLocationSearch] = useState(window.location.search);
  const [sidebarItems, setSidebarItems] = useState<MockMenuItems>(menuItems);
  const [createdConversations, setCreatedConversations] = useState<
    Record<string, ChatConversation>
  >({});
  const chatId = new URLSearchParams(locationSearch).get(CHAT_ID_PARAM);
  const activeChatId = isChatId(chatId) ? chatId : null;

  useEffect(() => {
    const handlePopState = () => setLocationSearch(window.location.search);
    window.addEventListener('popstate', handlePopState);

    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <Layout
      style={{ height: '100vh', background: 'var(--neutral-13)' }}
    >
      <Sider
        width={260}
        style={{
          height: '100vh',
          overflowY: 'auto',
          background: 'var(--neutral-12)',
        }}
      >
        <SideBar
          items={sidebarItems}
          selectedKey={activeChatId ?? NEW_CHAT_KEY}
          onMenuSelect={(key) => handleMenuSelect(key, setLocationSearch)}
        />
      </Sider>
      <Content
        style={{
          display: 'flex',
          minWidth: 0,
          background: 'var(--neutral-13)',
        }}
      >
        {activeChatId ? (
          <ChatPage
            chatId={activeChatId}
            createdConversation={createdConversations[activeChatId]}
          />
        ) : (
          <LandingPage
            items={sidebarItems}
            onCreateChat={(userPrompt, selection) =>
              handleCreateChat(userPrompt, selection, {
                sidebarItems,
                setSidebarItems,
                setLocationSearch,
                setCreatedConversation: (chatKey, conversation) =>
                  setCreatedConversations((current) => ({
                    ...current,
                    [chatKey]: conversation,
                  })),
              })
            }
          />
        )}
      </Content>
    </Layout>
  );
};

export default App;