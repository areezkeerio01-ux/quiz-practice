import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDuMjhbdtQzDBrFm64XliF10lezURMI_aM",
  authDomain: "quiz-practice-b662f.firebaseapp.com",
  projectId: "quiz-practice-b662f",
  storageBucket: "quiz-practice-b662f.firebasestorage.app",
  messagingSenderId: "891435945271",
  appId: "1:891435945271:web:3cdce701246be3d10a9eb2"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);