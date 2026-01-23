import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
    onAuthStateChanged, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut as firebaseSignOut 
} from 'firebase/auth';
import fb from '../service/firebase';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // fb.auth is the Auth instance from service/firebase.js
    const unsubscribe = onAuthStateChanged(fb.auth, user => {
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
      await createUserWithEmailAndPassword(fb.auth, email, password);
    } catch (err) {
      errorLookUp(err);
      throw err;
    }
  };

  const loginUser = async (email, password) => {
    try {
      await signInWithEmailAndPassword(fb.auth, email, password);
    } catch (err) {
      errorLookUp(err);
      throw err;
    }
  };

  const signOut = () => {
    firebaseSignOut(fb.auth);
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