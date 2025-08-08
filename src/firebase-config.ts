
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyCS43XpyU_Q2vBZNkShjFLQF7LZKEi4LrU",
//   authDomain: "voice2help-de1a9.firebaseapp.com",
//   projectId: "voice2help-de1a9",
//   storageBucket: "voice2help-de1a9.firebasestorage.app",
//   messagingSenderId: "1091191696749",
//   appId: "1:1091191696749:web:898e3516b8418828377e64",
//   measurementId: "G-Z7EJH7VF09"
// };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);