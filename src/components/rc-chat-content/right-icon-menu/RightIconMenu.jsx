import React, { useState } from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { usePeer } from '../../../context/PeerContext';

export default function RightIconMenu({ chat }) {
  const { makePeerConnection } = usePeer();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleCall = () => {
    handleClose();
    if (chat && chat.user) {
        makePeerConnection(chat.user);
    }
  };

  return (
    <div>
      <IconButton
        aria-label="more"
        aria-controls="long-menu"
        aria-haspopup="true"
        onClick={handleClick}
      >
        <MoreVertIcon />
      </IconButton>
      <Menu
        id="long-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <MenuItem onClick={handleCall}>Voice Call</MenuItem>
        <MenuItem onClick={handleCall}>Video Call</MenuItem>
        <MenuItem onClick={handleClose}>Voice Mail</MenuItem>
        <MenuItem onClick={handleClose}>Video Mail</MenuItem>
      </Menu>
    </div>
  );
}
