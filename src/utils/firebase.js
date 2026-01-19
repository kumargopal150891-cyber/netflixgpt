// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC4bSUErdCAXWUoNigCqVuDlks4uVTGYbA",
  authDomain: "netflixgpt-d54fd.firebaseapp.com",
  projectId: "netflixgpt-d54fd",
  storageBucket: "netflixgpt-d54fd.firebasestorage.app",
  messagingSenderId: "648630228164",
  appId: "1:648630228164:web:7c9d9d34ea53961efaa591",
  measurementId: "G-MVR6F3T242",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();
