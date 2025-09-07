// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Firebase configuration for web app
const firebaseConfig = {
  apiKey: "AIzaSyBDANBFAASCBKYwgs5AgEAoIBAQ-sIw8r-Zok6o",
  authDomain: "disaster-management-8cd01.firebaseapp.com",
  projectId: "disaster-management-8cd01",
  storageBucket: "disaster-management-8cd01.appspot.com",
  messagingSenderId: "108014599934",
  appId: "1:108014599934:web:3552"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Initialize Auth
const auth = getAuth(app);

export { app, db, auth };