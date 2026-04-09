import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDqYm0xp2gyYyjNAxqWa0_TZ8MbIYoIbmk",
  authDomain: "periodic-table-app-a573e.firebaseapp.com",
  projectId: "periodic-table-app-a573e",
  storageBucket: "periodic-table-app-a573e.firebasestorage.app",
  messagingSenderId: "277386074604",
  appId: "1:277386074604:web:083118a0c4620c695188c9"
};

const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
