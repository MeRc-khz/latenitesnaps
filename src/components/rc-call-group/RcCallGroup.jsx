import './RcCallGroup.scss';
import React from 'react';
import Avatar from '@mui/material/Avatar';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import Stack from '@mui/material/Stack';

export default function RcCallGroup() {
  return (
    <div className="rc-call-group-container">
      <div className="flex-spacer"></div>
      <Stack direction="row" spacing={1} alignItems="center">
          <Avatar src="https://picsum.photos/200" />
          <Avatar src="https://picsum.photos/200" />
          <Avatar src="https://picsum.photos/200" />
          <Avatar src="https://picsum.photos/200" />
          <Fab size="small" color="secondary" aria-label="add">
            <AddIcon />
          </Fab>
      </Stack>
    </div>
  );
}
