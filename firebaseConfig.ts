// firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// ✅ Firebase config (keep your own keys)
const firebaseConfig = {
  apiKey: "AIzaSyAT_K4ZN2cqCi0FrPSuhuY9uch2gzHwUnQ",
  authDomain: "rainsensor-cca7a.firebaseapp.com",
  projectId: "rainsensor-cca7a",
  storageBucket: "rainsensor-cca7a.appspot.com", // ✅ fix here (.app → .appspot.com)
  messagingSenderId: "259308547781",
  appId: "1:259308547781:web:8213a0962f51ba9a078aac",
  measurementId: "G-JK5HJWR154",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Auth
export const auth = getAuth(app);

export default app;
