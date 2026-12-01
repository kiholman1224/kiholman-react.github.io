import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Same Firebase project as Project 5.
const firebaseConfig = {
  apiKey: "AIzaSyC7GdVfnSnJiJsN2TrHwRQP9qywTHCHVVw",
  authDomain: "project-5-f2aba.firebaseapp.com",
  // Default Realtime Database URL for this project. If the Firebase console
  // (Realtime Database > Data) shows a different URL, paste it here.
  databaseURL: "https://project-5-f2aba-default-rtdb.firebaseio.com",
  projectId: "project-5-f2aba",
  storageBucket: "project-5-f2aba.firebasestorage.app",
  messagingSenderId: "680959593195",
  appId: "1:680959593195:web:ac94aafeed5d87430a0cae",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
