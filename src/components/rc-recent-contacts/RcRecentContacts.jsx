import './RcRecentContacts.scss';
import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import StarIcon from '@mui/icons-material/Star';

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      {...other}
    >
      {value === index && (
        <Box>{children}</Box>
      )}
    </div>
  );
}

export default function RcRecentContacts() {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div className="recent-contacts-container">
      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={value} onChange={handleChange} aria-label="recent contacts tabs">
            <Tab label="Recent" />
            <Tab label="Contacts" />
          </Tabs>
        </Box>
        <TabPanel value={value} index={0}>
            <div className="recent-container">
              <div className="recent-scrollable-container">
                <List>
                   <Typography variant="overline" display="block" gutterBottom style={{paddingLeft: 16}}>
                        Recent chats
                   </Typography>
                   <ListItem secondaryAction={<ChatBubbleIcon />}>
                      <ListItemAvatar>
                        <Avatar src="https://placeimg.com/640/480/nature" />
                      </ListItemAvatar>
                      <ListItemText primary="Brendan Lim" />
                   </ListItem>
                   <ListItem secondaryAction={<ChatBubbleIcon />}>
                      <ListItemAvatar>
                        <Avatar src="https://placeimg.com/640/480/any" />
                      </ListItemAvatar>
                      <ListItemText primary="Chris Collins" />
                   </ListItem>
                   <ListItem secondaryAction={<ChatBubbleIcon />}>
                      <ListItemAvatar>
                        <Avatar src="https://placeimg.com/640/480/people" />
                      </ListItemAvatar>
                      <ListItemText primary="Grace Ng" />
                   </ListItem>
                </List>
                <Divider />
                <List>
                   <Typography variant="overline" display="block" gutterBottom style={{paddingLeft: 16}}>
                        Previous chats
                   </Typography>
                   <ListItem>
                      <ListItemAvatar>
                        <Avatar src="https://placeimg.com/640/480/nature" />
                      </ListItemAvatar>
                      <ListItemText primary="Chelsea Otakan" />
                   </ListItem>
                </List>
              </div>
            </div>
        </TabPanel>
        <TabPanel value={value} index={1}>
           <div className="contacts-container">
               <div className="contacts-scrollable-container">
                  <List>
                      <ListItem>
                          <ListItemAvatar>
                             <StarIcon color="secondary" />
                          </ListItemAvatar>
                          <ListItemText primary="Chelsea Otakan" />
                          <ListItemAvatar>
                             <Avatar src="https://placeimg.com/640/480/any" />
                          </ListItemAvatar>
                      </ListItem>
                  </List>
               </div>
           </div>
        </TabPanel>
      </Box>
    </div>
  );
}