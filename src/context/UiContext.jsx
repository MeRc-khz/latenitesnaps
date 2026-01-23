import React, { createContext, useContext, useState, useRef } from 'react';
import gsap from 'gsap';

const UiContext = createContext();

export const useUi = () => useContext(UiContext);

export const UiProvider = ({ children }) => {
  const [showVideo, setShowVideo] = useState(false);
  const [showSideContacts, setShowSideContacts] = useState(false);
  const sideDrawerElRef = useRef(null);

  const openVideo = () => {
    setShowVideo(true);
  };

  const closeVideo = () => {
    return new Promise((resolve) => {
      setShowVideo(false);
      resolve();
    });
  };

  const openSideContacts = () => {
    setShowSideContacts(true);
  };

  const closeSideContacts = () => {
    setShowSideContacts(false);
  };

  const toggleSideContainer = () => {
    if (!sideDrawerElRef.current) return;
    
    let drawerBoundRect = sideDrawerElRef.current.getBoundingClientRect();
    
    if (showSideContacts) {
        gsap.to(sideDrawerElRef.current, { duration: 0.5, opacity: 1, right: (-drawerBoundRect.width) });
        closeSideContacts();
    } else {
        gsap.to(sideDrawerElRef.current, { duration: 0.5, opacity: 1, right: 0 });
        openSideContacts();
    }
  };

  const value = {
    showVideo,
    showSideContacts,
    sideDrawerElRef,
    openVideo,
    closeVideo,
    openSideContacts,
    closeSideContacts,
    toggleSideContainer
  };

  return (
    <UiContext.Provider value={value}>
      {children}
    </UiContext.Provider>
  );
};
