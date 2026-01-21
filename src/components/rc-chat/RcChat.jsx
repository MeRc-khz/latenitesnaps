import './RcChat.scss';
import React from 'react';
import RcChatContent from '../rc-chat-content/RcChatContent.jsx';
import RcCallGroup from '../rc-call-group/RcCallGroup.jsx';
import RcToolbar from '../rc-toolbar/RcToolbar.jsx';
import RcChatInput from '../rc-chat-input/RcChatInput.jsx';

export default function RcChat() {
  return (
    <div className="rc-chat-container">
      <RcToolbar />
      <RcCallGroup />
      <RcChatContent />
      <RcChatInput />
    </div>
  );
}