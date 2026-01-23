import './RcChatContent.scss';
import React from 'react';
import Avatar from '@mui/material/Avatar';
import RightIconMenu from './right-icon-menu/RightIconMenu';
import { useChat } from '../../context/ChatContext';

export default function RcChatContent() {
  const { chatMessages } = useChat();

  const messages = Array.from(chatMessages.entries()).reverse();

  return (
    <div className="rc-chat-content-container">
      <h1>Convo</h1>
      <div className="content-list">
        <ul>
          {messages.map(([key, chat]) => {
            if (typeof chat !== 'object' || chat === null) return null;
            const { msg, user, group } = chat;

            const renderSafe = (val) => {
              if (typeof val === 'object') return JSON.stringify(val);
              return val;
            };

            return (
              <li key={key}>
                <div className="chat-bubble-container">
                  <span className="left-avatar">
                    <Avatar src={`https://picsum.photos/seed/${key}/200`} />
                  </span>
                  <div>
                    <div>{renderSafe(user)}</div>
                    <div>{renderSafe(group)}</div>
                  </div>
                  <div className="chat-msg"><h3>{renderSafe(msg)}</h3></div>
                  <div className='flex-spacer'></div>
                  <span className="right-menu">
                    <RightIconMenu chat={chat} />
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}