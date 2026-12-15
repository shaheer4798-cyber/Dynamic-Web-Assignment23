// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, doc, collection } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDewZIye7QTN_2D6RyLVNRuOkSeMvIl7vI",
  authDomain: "grocline.firebaseapp.com",
  projectId: "grocline",
  storageBucket: "grocline.firebasestorage.app",
  messagingSenderId: "468491411349",
  appId: "1:468491411349:web:c409777aa673a3246b609c",
  measurementId: "G-FSLJTWG6QC"
};

// Initialize Firebase

export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);

const user = JSON.parse(localStorage.getItem("User"))
const userRef = doc(db, "users", user.uid)
export const ordersCollRef = collection(db, "allOrders")
export const userCartCollref = collection(userRef, "Cart")