import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getAuth,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAbWPEp4bo43Js7jYii6wm1FqxZzacbeBo",
  authDomain: "hard-line-ranawickrama.firebaseapp.com",
  projectId: "hard-line-ranawickrama",
  storageBucket: "hard-line-ranawickrama.firebasestorage.app",
  messagingSenderId: "142344998720",
  appId: "1:142344998720:web:b109da5069c1cb98c274a5"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth, signInWithEmailAndPassword, signOut, onAuthStateChanged };
