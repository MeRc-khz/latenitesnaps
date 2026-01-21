import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import fb from '../service/firebase';
import { useUser } from './UserContext';

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

export const ChatProvider = ({ children }) => {
    const { profile } = useUser();
    const [chatMessages, setChatMessages] = useState(new Map());
    const [filter, setFilter] = useState('');

    useEffect(() => {
        const onValue = fb.convo.on('value', snapshot => {
            if (snapshot.val()) {
                const newMap = new Map();
                const obj = snapshot.val();
                for (let key in obj) {
                    newMap.set(key, obj[key]);
                }
                setChatMessages(newMap);
            }
        });
        return () => fb.convo.off('value', onValue);
    }, []);

    const filteredChatMessages = useMemo(() => {
        const matchFilter = new RegExp(filter, "i");
        return Array.from(chatMessages.entries()).filter(([key, chat]) => {
            return chat.group === filter || matchFilter.test(chat.group);
        });
    }, [chatMessages, filter]);

    const addChatMsg = (msgText) => {
        const id = fb.convo.push().key;
        const msg = {
            msg: msgText,
            user: profile.userNick,
            group: 'winners'
        };
        fb.convo.update({ [id]: msg });
    };

    const delChatMsg = (id) => {
        fb.convo.child(id).remove();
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
