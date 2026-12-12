import React from 'react';
import { ArrowUpOutlined } from '@ant-design/icons';
import { Button, Input } from 'antd';
import type { ChatConversation } from '../mock/chatConversations';
import { chatConversations } from '../mock/chatConversations';
import './ChatPage.css';

interface ChatPageProps {
  chatId: string;
  createdConversation?: ChatConversation;
}

const unavailableConversation: ChatConversation = {
  userPrompt: '',
  assistantResponse: 'This conversation is not available in this session.',
};

const ChatPage: React.FC<ChatPageProps> = ({
  chatId,
  createdConversation,
}) => {
  const conversation =
    createdConversation ??
    chatConversations[chatId] ??
    unavailableConversation;

  return (
    <main className="chat-page">
      <section aria-label="Conversation" className="chat-thread">
        {conversation.userPrompt && (
          <div className="chat-user-message">
            {conversation.userPrompt}
          </div>
        )}
        <article
          aria-label="Tidy AI response"
          className="chat-assistant-message"
        >
          <p>{conversation.assistantResponse}</p>
        </article>
      </section>
      <div className="chat-composer">
        <Input.TextArea
          aria-label="Message Tidy AI"
          autoSize={{ minRows: 1, maxRows: 4 }}
          className="chat-composer-input"
          placeholder="Ask Tidy AI"
          readOnly
        />
        <Button
          aria-label="Send message"
          className="chat-send-button"
          disabled
          icon={<ArrowUpOutlined />}
          shape="circle"
          size="small"
          type="default"
        />
      </div>
    </main>
  );
};

export default ChatPage;
