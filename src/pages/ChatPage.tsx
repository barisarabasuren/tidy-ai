import React from 'react';

const ChatPage: React.FC = () => {
  const chatId = new URLSearchParams(window.location.search).get('chatId');

  if (!chatId || !/^\d+$/.test(chatId)) {
    return <p>Invalid chat URL.</p>;
  }

  return (
    <div className="chat-page">
      <h1>Chat Page</h1>
      <p>Chat key: {chatId}</p>
    </div>
  );
};

export default ChatPage;
