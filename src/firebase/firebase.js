import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAixs6ey4jWMCev0oFDTYRGPYgdBSuyemk",
  authDomain: "task-manager-app-f24fe.firebaseapp.com",
  projectId: "task-manager-app-f24fe",
  storageBucket: "task-manager-app-f24fe.firebasestorage.app",
  messagingSenderId: "867704679234",
  appId: "1:867704679234:web:a1910ff1d03e48e64376db"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();

export { signInWithPopup, signOut };