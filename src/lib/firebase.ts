// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-9846669433-b21df",
  "appId": "1:856244898647:web:5376f17f0b0088bcb90c12",
  "apiKey": "AIzaSyAWLtEPHWIo_ESfXM1tLc6fRyBg3a-mF4s",
  "authDomain": "studio-9846669433-b21df.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "856244898647"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
