// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBNy71RkTtwVAQ3V-NtcoDSwubQ3j5QxVc",
  authDomain: "peso-club.firebaseapp.com",
  projectId: "peso-club",
  storageBucket: "peso-club.firebasestorage.app",
  messagingSenderId: "212189597415",
  appId: "1:212189597415:web:d70326a12e78fd933c5c42",
  measurementId: "G-X8QLZMVV2E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);