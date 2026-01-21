import './RcChatBubble.scss';
import React from 'react';
import Avatar from '@mui/material/Avatar';


export default function RcChatBubble() {
  return (
      <li className="rc-chat-bubble-container">
        <div className="chat-bubble-avatar">
          <Avatar sx={{ width: 30, height: 30 }} src="https://placeimg.com/640/480/nature" />
        </div>
        <div className="chat-bubble-text">
          <header>from some user</header>
          <main> asdfasdfasdfasdfasdfasdfasdfasdfasdfasdfasdfasdfasfd</main>
          <footer> and we out</footer>
        </div>
      </li>
  );
}
