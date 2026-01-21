import React, { createContext, useContext, useState, useEffect } from 'react';
import fb from '../service/firebase';

const MsgContext = createContext();

export const useMsg = () => useContext(MsgContext);

export const MsgProvider = ({ children }) => {
  const [msgToken, setMsgToken] = useState('');

  useEffect(() => {
    const initMessaging = async () => {
      if (!fb.messaging) return;
      
      try {
        if (navigator.serviceWorker) {
            try {
                const reg = await navigator.serviceWorker.register('/sw.js');
                // fb.messaging.useServiceWorker(reg); // Compat v9 might handle this differently, or automatic
            } catch (err) {
                console.error('Unable to register service worker.', err);
            }
        }

        // Request permission
        // Note: requestPermission is deprecated in v9 but available in compat if using older method, 
        // strictly speaking getToken({vapidKey}) is newer. sticking to compat pattern.
        await fb.messaging.requestPermission();
        const token = await fb.messaging.getToken();
        setMsgToken(token);
      } catch (err) {
        console.log('Messaging permission denied or error', err);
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
