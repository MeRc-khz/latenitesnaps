import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { 
    onValue, 
    push, 
    update, 
    remove, 
    child,
    ref 
} from 'firebase/database';
import fb from '../service/firebase';
import { useUser } from './UserContext';

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

export const ChatProvider = ({ children }) => {
    const { profile } = useUser();
    const [chatMessages, setChatMessages] = useState(new Map());
    const [filter, setFilter] = useState('');

    useEffect(() => {
        // fb.db is the Database instance.
        // We can create a ref to 'convo'.
        // Or if fb exported a root ref 'dbRef', we can use child(fb.dbRef, 'convo').
        // Let's use ref(fb.db, 'convo') which is cleaner.
        const convoRef = ref(fb.db, 'convo');

        const unsubscribe = onValue(convoRef, snapshot => {
            if (snapshot.exists()) {
                const newMap = new Map();
                const obj = snapshot.val();
                for (let key in obj) {
                    newMap.set(key, obj[key]);
                }
                setChatMessages(newMap);
            } else {
                setChatMessages(new Map());
            }
        });
        return () => unsubscribe();
    }, []);

    const filteredChatMessages = useMemo(() => {
        const matchFilter = new RegExp(filter, "i");
        return Array.from(chatMessages.entries()).filter(([key, chat]) => {
            return chat.group === filter || matchFilter.test(chat.group);
        });
    }, [chatMessages, filter]);

    const addChatMsg = (msgText) => {
        const convoRef = ref(fb.db, 'convo');
        // push() returns a ThenableReference which has .key
        const newMsgRef = push(convoRef); 
        const msg = {
            msg: msgText,
            user: profile.userNick,
            group: 'winners'
        };
        // We can set directly on the new ref, or update parent.
        // Original code: fb.convo.update({ [id]: msg }); 
        // which implies adding it. 
        // set(newMsgRef, msg) is better than update on parent for a new item.
        // But to stick to original logic:
        update(convoRef, { [newMsgRef.key]: msg });
    };

    const delChatMsg = (id) => {
        const msgRef = child(ref(fb.db, 'convo'), id);
        remove(msgRef);
    };

    return (
        <ChatContext.Provider value={{
            chatMessages,
            filteredChatMessages,
            filter,
            setFilter,
            addChatMsg,
            delChatMsg
        }}>
            {children}
        </ChatContext.Provider>
    );
};