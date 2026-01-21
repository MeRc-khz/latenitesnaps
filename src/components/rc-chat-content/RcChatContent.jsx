import './RcChatContent.scss';
import React from 'react';
import Avatar from '@mui/material/Avatar';
import RightIconMenu from './right-icon-menu/RightIconMenu';
import { useChat } from '../../context/ChatContext';

export default function RcChatContent() {
  const url = "https://placeimg.com/640/480";
  const pix = ['tech', 'nature', 'people', 'architecture', 'animals'];
  const { chatMessages } = useChat();

  const messages = Array.from(chatMessages.entries()).reverse();

  return (
    <div className="rc-chat-content-container">
      <h1>Convo</h1>
      <div className="content-list">
        <ul>
        {messages.map(([key, chat]) => {
            const {msg, user, group} = chat;
            
            return (
              <li key={key}>
                <div className="chat-bubble-container">
                  <span className="left-avatar">
                    <Avatar src={`${url}/${pix[Math.floor(Math.random() * pix.length)]}`} />
                  </span>
                  <div>
                    <div>{user}</div>
                    <div>{group}</div>
                  </div>
                  <div className="chat-msg"><h3>{msg}</h3></div>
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