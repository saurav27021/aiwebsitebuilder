// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getAuth, GoogleAuthProvider} from "firebase/auth"
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "aiwebstebuilder.firebaseapp.com",
  projectId: "aiwebstebuilder",
  storageBucket: "aiwebstebuilder.firebasestorage.app",
  messagingSenderId: "755216095181",
  appId: "1:755216095181:web:ac349f420d7ae446499684",
  measurementId: "G-TWH71NHCBV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth= getAuth(app)
const provider=new GoogleAuthProvider()

export {auth,provider}
