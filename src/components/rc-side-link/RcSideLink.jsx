import './RcSideLink.scss';
import React from 'react';
import IconButton from '@mui/material/IconButton';
import Icon from '@mui/material/Icon';
import { useAuth } from '../../context/AuthContext';
import { useUi } from '../../context/UiContext';
import { useNavigate } from 'react-router-dom';

export default function RcSideLink() {
  const { signOut } = useAuth();
  const { toggleSideContainer } = useUi();
  const navigate = useNavigate();

  const handleHome = () => {
    navigate('/');
  };

  const handleSignOut = () => {
    signOut();
  };

  const handleMenu = () => {
    toggleSideContainer();
  };

  return (
    <div className="rc-side-link-container">
      <ul>
        <li id='menu'>
          <IconButton onClick={handleMenu} size="large">
             <Icon style={{color:'green'}}>menu</Icon>
          </IconButton>
        </li>
        <li></li>
        <li id='home' onClick={handleHome}>
          <IconButton size="large">
             <Icon style={{color:'white'}}>home</Icon>
          </IconButton>
        </li>
        <li id='private'>
          <IconButton size="large">
             <Icon style={{color:'white'}}>chat</Icon>
          </IconButton>
        </li>
        <li id='screen'>
          <IconButton size="large">
             <Icon style={{color:'white'}}>screen_share</Icon>
          </IconButton>
        </li>
        <li id='voice'>
          <IconButton size="large">
             <Icon style={{color:'white'}}>call</Icon>
          </IconButton>
        </li>
        <li id='settings'>
          <IconButton size="large">
             <Icon style={{color:'white'}}>settings</Icon>
          </IconButton>
        </li>
        <li></li>
        <li id='signout' onClick={handleSignOut}>
          <IconButton size="large">
             <Icon style={{color:'red'}}>power_settings_new</Icon>
          </IconButton>
        </li>
      </ul>
    </div>
  );
}
