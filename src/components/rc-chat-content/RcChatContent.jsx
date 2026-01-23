import './RcChatContent.scss';
import React, { useEffect, useRef } from 'react';
import Avatar from '@mui/material/Avatar';
import RightIconMenu from './right-icon-menu/RightIconMenu';
import { useChat } from '../../context/ChatContext';

export default function RcChatContent() {
  const { chatMessages } = useChat();
  const listEndRef = useRef(null);

  const messages = Array.from(chatMessages.entries()).reverse();

  const scrollToBottom = () => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const renderSafe = (val) => {
    if (typeof val === 'object') return JSON.stringify(val);
    return val;
  };

  return (
    <div className="rc-chat-content-container">
      <h1>Convo</h1>
      <div className="content-list">
        <ul>
          {messages.map(([key, chat]) => {
            if (typeof chat !== 'object' || chat === null) return null;
            const { msg, user } = chat;

            return (
              <li key={key}>
                <div className="chat-bubble-container">
                  <div className="left-avatar">
                    <Avatar src={`https://picsum.photos/seed/${key}/200`} />
                  </div>
                  <div className="chat-msg">
                    <div className="user-name">{renderSafe(user)}</div>
                    <h3>{renderSafe(msg)}</h3>
                  </div>
                  <div className="right-menu">
                    <RightIconMenu chat={chat} />
                  </div>
                </div>
              </li>
            );
          })}
          <div ref={listEndRef} />
        </ul>
      </div>
    </div>
  );
}