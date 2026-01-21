import './RcProfile.scss';
import React from 'react';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Icon from '@mui/material/Icon';
import { useUser } from '../../context/UserContext';
import { useUi } from '../../context/UiContext';

export default function RcProfile() {
  const { profile } = useUser();
  const { toggleSideContainer } = useUi();

  const handleToggle = () => {
    toggleSideContainer();
  };

  return (
    <div className="rc-profile-container">
       <Avatar
          src={profile.avatarUrl}
          sx={{ width: 40, height: 40, margin: '10px' }}
        />
        <div>
          <h4>{profile.userNick}</h4>
          <p>{profile.desc}</p>
        </div>
        
        <div className="flex-spacer"></div>
        <IconButton onClick={handleToggle} size="large">
             <Icon style={{color:'white'}}>menu</Icon>
        </IconButton>
    </div>
  );
}
