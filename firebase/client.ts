// Import the functions you need from the SDKs you need
import { initializeApp ,getApp,getApps} from "firebase/app";
import { getAuth} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCe4dcK61ak7rYD_RhzjPx4p4YBgFgPpQI",
    authDomain: "prepwise-fcd61.firebaseapp.com",
    projectId: "prepwise-fcd61",
    storageBucket: "prepwise-fcd61.firebasestorage.app",
    messagingSenderId: "831878245101",
    appId: "1:831878245101:web:259f1e94498613609bfae4",
    measurementId: "G-KLCQ3F1P15"
};

// Initialize Firebase
const app =!getApps.length ?  initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);