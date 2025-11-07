import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyCxrAnlPlcLvQx9uFJaH88OVuygYHKyZaE",
  authDomain: "netflix-clone-applicatio-d6725.firebaseapp.com",
  databaseURL: "https://netflix-clone-applicatio-d6725-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "netflix-clone-applicatio-d6725",
  storageBucket: "netflix-clone-applicatio-d6725.firebasestorage.app",
  messagingSenderId: "363776078287",
  appId: "1:363776078287:web:6d58a2403e69c0bbdb62ba"
};



const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();