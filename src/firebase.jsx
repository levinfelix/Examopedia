// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth'; // Import getAuth

const firebaseConfig = {
  apiKey: "AIzaSyAGzYgTv3bE66aFlNYW9cmyTT16mzoVXDk",
  authDomain: "examopedia-f1987.firebaseapp.com",
  projectId: "examopedia-f1987",
  storageBucket: "examopedia-f1987.firebasestorage.app",
  messagingSenderId: "745711233872",
  appId: "1:745711233872:web:56ec16d00dc0562cedda55",
  measurementId: "G-1CQZKXFGXQ"
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);