/**
 * MindfulMe — Firebase Configuration
 * Initializes Firebase App and Firestore using EXPO_PUBLIC_FIREBASE_* env vars.
 */

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export const firebaseConfig: FirebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? '',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? '',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID ?? '',
};

let dbInstance: unknown = null;

export function getFirestoreDb(): unknown {
  if (dbInstance) return dbInstance;
  if (!firebaseConfig.projectId) {
    return null;
  }
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { initializeApp, getApps } = require('firebase/app');
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { getFirestore } = require('firebase/firestore');
    const app =
      getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
    dbInstance = getFirestore(app);
    return dbInstance;
  } catch {
    return null;
  }
}
