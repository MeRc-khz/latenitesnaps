import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ref,
  child,
  set,
  onValue,
  get,
  query,
  orderByChild,
  equalTo
} from 'firebase/database';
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
    avatarUrl: 'https://picsum.photos/640/480',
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
        avatarUrl: 'https://picsum.photos/640/480',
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
      avatarUrl: 'https://picsum.photos/640/480',
      desc: 'Say Something Memorable',
      msg_token: msgToken || '',
      contacts: []
    };

    // ref(fb.db) gets root, child() traverses
    const userProfileRef = child(ref(fb.db), `users/${user.uid}`);
    set(userProfileRef, newProfile);

    // Subscribe to updates
    onValue(userProfileRef, snap => {
      if (snap.exists()) {
        const data = snap.val();
        // Migrate legacy placeimg.com URLs
        if (data.avatarUrl && data.avatarUrl.includes('placeimg.com')) {
          data.avatarUrl = 'https://picsum.photos/640/480';
          set(userProfileRef, data); // Persist the fix
        }
        setProfile(data);
      }
    });
  };

  const updateUserProfile = (user) => {
    setUserProfile(user);
  };

  const pullUserProfile = (user) => {
    const userProfileRef = child(ref(fb.db), `users/${user.uid}`);
    get(userProfileRef).then(snapshot => {
      if (!snapshot.exists()) {
        setUserProfile(user);
      } else {
        setProfile(snapshot.val());
        // Subscribe to updates if exists
        onValue(userProfileRef, snap => {
          if (snap.exists()) setProfile(snap.val());
        });
      }
    });
  };

  const findCalleeByEmail = (email) => {
    return new Promise((resolve, reject) => {
      const usersRef = child(ref(fb.db), 'users');
      const q = query(usersRef, orderByChild('userNick'), equalTo(email));

      get(q).then(snapshot => {
        const val = snapshot.val();
        if (val) {
          assignCallee(val);
          resolve(val);
        } else {
          resolve(null);
        }
      }).catch(reject);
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