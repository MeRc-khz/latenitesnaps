import React, { createContext, useContext, useState, useEffect } from 'react';
import fb from '../service/firebase';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = fb.auth.onAuthStateChanged(user => {
      setCurrentUser(user);
      setLoading(false);
      if (!user) {
        setErrorMessage('Sign In or Sign Up to get started');
      } else {
         setErrorMessage('');
      }
    });
    return unsubscribe;
  }, []);

  const setErrMsg = (msg) => {
    setErrorMessage(msg);
  };

  const errorLookUp = (err) => {
    const actions = {
      "auth/email-already-in-use": () => setErrMsg(err.message),
      "auth/invalid-email": () => setErrMsg(err.message),
      "auth/user-not-found": () => setErrMsg(err.message),
      "auth/wrong-password": () => setErrMsg(err.message),
      "default": () => setErrMsg(err.message)
    };
    const action = actions[err.code] || actions["default"];
    action();
  };

  const createUser = async (email, password) => {
    try {
      await fb.auth.createUserWithEmailAndPassword(email, password);
    } catch (err) {
      errorLookUp(err);
      throw err;
    }
  };

  const loginUser = async (email, password) => {
    try {
      await fb.auth.signInWithEmailAndPassword(email, password);
    } catch (err) {
      errorLookUp(err);
      throw err;
    }
  };

  const signOut = () => {
    fb.auth.signOut();
  };

  const value = {
    currentUser,
    errorMessage,
    setErrMsg,
    createUser,
    loginUser,
    signOut,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
