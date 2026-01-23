importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging-compat.js');

firebase.initializeApp({
    apiKey: "AIzaSyBqslykHOR5KTDKC2UTiXX-Cj0EKYLUX-g",
    authDomain: "rtcchat-b6efd.firebaseapp.com",
    databaseURL: "https://rtcchat-b6efd.firebaseio.com",
    projectId: "rtcchat-b6efd",
    storageBucket: "rtcchat-b6efd.firebasestorage.app",
    messagingSenderId: "451643725027",
    appId: "1:451643725027:web:4094f2629e7e012d5061d6"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    console.log('[firebase-messaging-sw.js] Received background message ', payload);
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: '/assets/rxchat.png'
    };

    self.registration.showNotification(notificationTitle,
        notificationOptions);
});
