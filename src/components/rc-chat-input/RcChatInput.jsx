import './RcChatInput.scss';
import React, { useState } from 'react';
import { useChat } from '../../context/ChatContext';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

export default function RcChatInput() {
  const [msg, setMsg] = useState('');
  const { addChatMsg } = useChat();

  console.log("RcChatInput component rendered");

  const submitHandler = (event) => {
    event.preventDefault();
    if (!msg.trim()) return;
    addChatMsg(msg);
    setMsg('');
  };

  return (
    <div className='rc-chat-input-container'>
      <form onSubmit={submitHandler}>
        <div className="chat-input">
          <Box sx={{ display: 'flex', gap: 1, p: 2 }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Send Message"
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              size="small"
            />
            <Button type="submit" variant="contained" color="primary">
              Send
            </Button>
          </Box>
        </div>
      </form>
    </div>
  );
}
