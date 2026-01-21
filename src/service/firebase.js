import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/database';
import 'firebase/compat/messaging';

var config = {
  apiKey: "AIzaSyBgGQBuZPUWGLjosH9s-ZeX_6QL61PeEHE",
  authDomain: "rtcchat-b6efd.firebaseapp.com",
  databaseURL: "https://rtcchat-b6efd.firebaseio.com",
  projectId: "rtcchat-b6efd",
  storageBucket: "rtcchat-b6efd.appspot.com",
  messagingSenderId: "451643725027"
};

if (!firebase.apps.length) {
  firebase.initializeApp(config);
}

var auth = firebase.auth();
var fbdb = firebase.database().ref();
var convo = fbdb.child('convo');
// Messaging support check
let messaging = null;
try {
    if (firebase.messaging.isSupported()) {
      messaging = firebase.messaging();
    }
} catch (e) {
    console.log('Firebase Messaging not supported in this environment');
}

var fb = { fire: firebase, auth, fbdb, convo, messaging }
export default fb;