import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCGY9ykpvDZWhMHqSbLvDnm22H1WOJJSW4",
  authDomain: "voice2help-ad181.firebaseapp.com",
  projectId: "voice2help-ad181",
  storageBucket: "voice2help-ad181.appspot.com",
  messagingSenderId: "161575363998",
  appId: "1:161575363998:web:56bddefc8348f7618c228f",
  measurementId: "G-M6QKNBPJRR"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
