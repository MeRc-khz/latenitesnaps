import './RcContact.scss';
import React, { useState } from 'react';
import RcProfile from '../rc-profile/RcProfile.jsx';
import RcRecentContacts from '../rc-recent-contacts/RcRecentContacts.jsx';
import Paper from '@mui/material/Paper';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useUi } from '../../context/UiContext';

export default function RcContact() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { sideDrawerElRef } = useUi();

  return (
    <div ref={sideDrawerElRef} className="rc-contact-container">
      <RcProfile />
      <RcRecentContacts />
      <div className="flex-spacer"></div>
      <Paper elevation={3}>
        <BottomNavigation
          showLabels
          value={selectedIndex}
          onChange={(event, newValue) => {
            setSelectedIndex(newValue);
          }}
        >
          <BottomNavigationAction label="Recents" icon={<RestoreIcon />} />
          <BottomNavigationAction label="Favorites" icon={<FavoriteIcon />} />
          <BottomNavigationAction label="Nearby" icon={<LocationOnIcon />} />
        </BottomNavigation>
      </Paper>
    </div>
  );
}
