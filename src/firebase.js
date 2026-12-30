import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Firebase configuration loaded from environment variables for security
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Safe initialization - never throws
let db = null;
let app = null;

try {
  // Only initialize if we have at least an API key
  if (firebaseConfig.apiKey && firebaseConfig.projectId) {
    app = initializeApp(firebaseConfig);
    db = getDatabase(app);
  } else {
    console.warn('Firebase env vars missing - app running without backend');
  }
} catch (e) {
  console.warn('Firebase initialization failed:', e.message);
}

// Export db (may be null)
export { db };
export { app };
