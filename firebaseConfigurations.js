// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDSojwxzSuFEq6HLO_niKQ6E-f6zioBSAE",
  authDomain: "admin-panel-cd1b0.firebaseapp.com",
  projectId: "admin-panel-cd1b0",
  storageBucket: "admin-panel-cd1b0.firebasestorage.app",
  messagingSenderId: "275667798084",
  appId: "1:275667798084:web:64219c4dec8ea8e3e8d411"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);