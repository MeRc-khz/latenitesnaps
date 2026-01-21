import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './components/App';

import { AuthProvider } from './context/AuthContext';
import { MsgProvider } from './context/MsgContext';
import { UserProvider } from './context/UserContext';
import { ChatProvider } from './context/ChatContext';
import { UiProvider } from './context/UiContext';
import { PeerProvider } from './context/PeerContext';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <BrowserRouter>
    <MsgProvider>
      <AuthProvider>
        <UserProvider>
           <UiProvider>
             <PeerProvider>
               <ChatProvider>
                 <App />
               </ChatProvider>
             </PeerProvider>
           </UiProvider>
        </UserProvider>
      </AuthProvider>
    </MsgProvider>
  </BrowserRouter>
);
