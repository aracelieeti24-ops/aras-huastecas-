import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // 👈 AGREGADO

// Tu configuración de Firebase (la que sacamos de la consola)
const firebaseConfig = {
  apiKey: "AIzaSyADrw0YPpV7uM7bo0anGXyfd2vPbtAKZwI",
  authDomain: "cajas-huastecas.firebaseapp.com",
  projectId: "cajas-huastecas",
  storageBucket: "cajas-huastecas.firebasestorage.app",
  messagingSenderId: "419482161229",
  appId: "1:419482161229:web:ce7eb9390120c4847e8c04"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar herramientas
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app); // 👈 AGREGADO