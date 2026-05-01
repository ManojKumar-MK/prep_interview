import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// TODO: Replace with your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase only if the config is valid
let app;
let db;
let auth;

if (firebaseConfig.apiKey === "YOUR_API_KEY") {
  console.warn("Firebase config is using placeholder 'YOUR_API_KEY'. Bypassing initialization to ensure instant local data fallback.");
} else {
  try {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
    console.log("Firebase initialized successfully");
  } catch (error) {
    console.warn("Firebase not properly configured yet. Please update firebaseConfig.");
  }
}

export { app, db, auth };
