import React from 'react';
import { useEffect, useState } from 'react';
import HomePage from './pages/HomePage';
import ChatPage from './pages/ChatPage';
import 'antd/dist/antd.css';
import './styles/global.css';

const CHAT_ID_PARAM = 'chatId';
const NEW_CHAT_KEY = 'new-chat';

const isChatId = (value: string | null): value is string =>
  value !== null && /^\d+$/.test(value);

const App: React.FC = () => {
  const [locationSearch, setLocationSearch] = useState(window.location.search);
  const chatId = new URLSearchParams(locationSearch).get(CHAT_ID_PARAM);
  const activeChatId = isChatId(chatId) ? chatId : null;

  useEffect(() => {
    const handlePopState = () => setLocationSearch(window.location.search);
    window.addEventListener('popstate', handlePopState);

    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleMenuSelect = (key: string) => {
    const url = new URL(window.location.href);

    if (key === NEW_CHAT_KEY) {
      url.searchParams.delete(CHAT_ID_PARAM);
    } else if (isChatId(key)) {
      url.searchParams.set(CHAT_ID_PARAM, key);
    } else {
      return;
    }

    const nextUrl = `${url.pathname}${url.search}${url.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (nextUrl !== currentUrl) {
      window.history.pushState(null, '', nextUrl);
    }

    setLocationSearch(url.search);
  };

  return (
    <HomePage
      selectedKey={activeChatId ?? NEW_CHAT_KEY}
      onMenuSelect={handleMenuSelect}
    >
      {activeChatId ? <ChatPage /> : 'home page'}
    </HomePage>
  );
};

export default App;