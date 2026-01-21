import React, { createContext, useContext, useState, useEffect } from 'react';
import fb from '../service/firebase';
import { useAuth } from './AuthContext';
import { useMsg } from './MsgContext';

const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const { msgToken } = useMsg();
  const [profile, setProfile] = useState({
    userNick: 'Anonymous',
    isOnline: true,
    avatarUrl: 'https://placeimg.com/640/480/arch',
    desc: 'Say Something Memorable',
    msg_token: '',
    contacts: []
  });
  const [callee, setCallee] = useState(null);
  const [caller, setCaller] = useState(null);

  useEffect(() => {
    if (currentUser) {
       pullUserProfile(currentUser);
    } else {
       setProfile({
        userNick: 'Anonymous',
        isOnline: true,
        avatarUrl: 'https://placeimg.com/640/480/arch',
        desc: 'Say Something Memorable',
        msg_token: msgToken || '',
        contacts: []
      });
    }
  }, [currentUser, msgToken]);

  const setUserProfile = (user) => {
    let newProfile = {
        userNick: user.email,
        isOnline: true,
        avatarUrl: 'https://placeimg.com/640/480/arch',
        desc: 'Say Something Memorable',
        msg_token: msgToken || '',
        contacts: []
    };
    
    const userProfileRef = fb.fbdb.child(`users/${user.uid}`);
    userProfileRef.set(newProfile);
    
    // Subscribe to updates
    userProfileRef.on('value', snap => {
      if(snap.exists()) setProfile(snap.val());
    });
  };

  const updateUserProfile = (user) => {
      setUserProfile(user);
  };

  const pullUserProfile = (user) => {
    const userProfileRef = fb.fbdb.child(`users/${user.uid}`);
    userProfileRef.once('value').then(snapshot => {
        if (!snapshot.exists()) {
            setUserProfile(user);
        } else {
            setProfile(snapshot.val());
             // Subscribe to updates if exists
            userProfileRef.on('value', snap => {
                if(snap.exists()) setProfile(snap.val());
            });
        }
    });
  };

  const findCalleeByEmail = (email) => {
    return new Promise((resolve, reject) => {
      fb.fbdb.child('users')
        .orderByChild('userNick')
        .equalTo(email)
        .once('value', snapshot => { 
           const val = snapshot.val();
           if(val) {
               assignCallee(val);
               resolve(val);
           } else {
               resolve(null);
           }
        });
    });
  };

  const assignCallee = (userUidFromEmail) => {
    setCallee(userUidFromEmail);
  };

  const value = {
      profile,
      callee,
      caller,
      setCaller,
      setCallee,
      findCalleeByEmail,
      updateUserProfile
  };

  return (
      <UserContext.Provider value={value}>
          {children}
      </UserContext.Provider>
  );
};
