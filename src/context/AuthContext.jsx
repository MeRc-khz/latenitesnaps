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
    console.error("Firebase Auth Error Object:", err);
    console.error("Firebase Auth Error Code:", err.code);
    const actions = {
      "auth/email-already-in-use": () => setErrMsg("Email already in use."),
      "auth/invalid-email": () => setErrMsg("Invalid email address."),
      "auth/user-not-found": () => setErrMsg("User not found. Please Sign Up."),
      "auth/wrong-password": () => setErrMsg("Incorrect password."),
      "auth/operation-not-allowed": () => setErrMsg("Email/Password sign-in is not enabled in Firebase Console."),
      "auth/invalid-credential": () => setErrMsg("Invalid login credentials (email or password may be wrong)."),
      "default": () => setErrMsg(err.message || "An authentication error occurred.")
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