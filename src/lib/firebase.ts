import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDN_KHOYa10DlRRSPgQ9FXdo_mb5YyWRa0",
    authDomain: "appclaudesquad.firebaseapp.com",
    projectId: "appclaudesquad",
    storageBucket: "appclaudesquad.firebasestorage.app",
    messagingSenderId: "762344812056",
    appId: "1:762344812056:web:a637356e7398d18eb55d6d",
    measurementId: "G-S7YJVTZBW5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, analytics, auth, googleProvider };
