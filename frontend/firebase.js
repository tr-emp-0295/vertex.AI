import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "vertexai-746c4.firebaseapp.com",
  projectId: "vertexai-746c4",
  storageBucket: "vertexai-746c4.firebasestorage.app",
  messagingSenderId: "769324829406",
  appId: "1:769324829406:web:0b5cdba46cfd44eb41104f"
};

// const firebaseConfig = {
//   apiKey: "AIzaSyB-WcQ5KzVLXWmb8KuD5qZGFTORBF7ecZQ",
//   authDomain: "vertexai-96631.firebaseapp.com",
//   projectId: "vertexai-96631",
//   storageBucket: "vertexai-96631.firebasestorage.app",
//   messagingSenderId: "523422060907",
//   appId: "1:523422060907:web:0fd2e3b1f0eb101e203c2e"
// };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()