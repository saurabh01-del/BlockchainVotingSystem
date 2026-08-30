import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyC7-honJOYe-o5x31V7Yip9QsrziGAhRZ8",
    authDomain: "blockchain-voting-system-fb2f9.firebaseapp.com",
    projectId: "blockchain-voting-system-fb2f9",
    storageBucket: "blockchain-voting-system-fb2f9.firebasestorage.app",
    messagingSenderId: "393244614151",
    appId: "1:393244614151:web:af8fad45c627f858ca94a2"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);