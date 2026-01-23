import React, { createContext, useContext, useState, useEffect } from 'react';
import { getToken } from 'firebase/messaging';
import fb from '../service/firebase';

const MsgContext = createContext();

export const useMsg = () => useContext(MsgContext);

export const MsgProvider = ({ children }) => {
  const [msgToken, setMsgToken] = useState('');

  useEffect(() => {
    const initMessaging = async () => {
      // fb.messaging might be null if not supported
      if (!fb.messaging) return;
      
      try {
        if (navigator.serviceWorker) {
            try {
                // Register service worker if not already
                // Note: The file referenced here should typically be 'firebase-messaging-sw.js' for auto-pickup
                // but we can pass registration to getToken.
                const reg = await navigator.serviceWorker.register('/sw.js');
                
                // Get Token (this prompts for permission if needed)
                // Requires VAPID key usually, or uses default if project configured.
                // Assuming default here as no VAPID key found in config.
                const token = await getToken(fb.messaging, { 
                    serviceWorkerRegistration: reg 
                });
                
                if (token) {
                    setMsgToken(token);
                } else {
                    console.log('No registration token available. Request permission to generate one.');
                }

            } catch (err) {
                console.error('Unable to register service worker or get token.', err);
            }
        }
      } catch (err) {
        console.log('Messaging error', err);
      }
    };

    initMessaging();
  }, []);

  return (
    <MsgContext.Provider value={{ msgToken }}>
      {children}
    </MsgContext.Provider>
  );
};