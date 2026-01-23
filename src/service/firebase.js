import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase, ref } from 'firebase/database';
import { getMessaging, isSupported } from 'firebase/messaging';

const config = {
  apiKey: "AIzaSyBqslykHOR5KTDKC2UTiXX-Cj0EKYLUX-g",
  authDomain: "rtcchat-b6efd.firebaseapp.com",
  databaseURL: "https://rtcchat-b6efd.firebaseio.com",
  projectId: "rtcchat-b6efd",
  storageBucket: "rtcchat-b6efd.firebasestorage.app",
  messagingSenderId: "451643725027",
  appId: "1:451643725027:web:4094f2629e7e012d5061d6"
};

const app = initializeApp(config);
const auth = getAuth(app);
const db = getDatabase(app);
const dbRef = ref(db);

let messaging = null;
isSupported().then(supported => {
  if (supported) {
    messaging = getMessaging(app);
  }
}).catch(err => {
  console.log('Firebase Messaging not supported:', err);
});

// Export instances to be used by modular functions
const fb = { app, auth, db, dbRef, messaging };
export default fb;
