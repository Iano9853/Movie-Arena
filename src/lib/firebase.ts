import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import { initializeFirestore, setLogLevel } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Mute internal WebChannel stream retry log noise from browser console
try {
  setLogLevel('error');
} catch (e) {
  // Ignore
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Use the exact database ID from the provisioned config.
const dbId = firebaseConfig.firestoreDatabaseId || "ai-studio-8ab06bc6-f1dc-406f-a3b5-114c1c483a87";
export const db = initializeFirestore(app, {
  experimentalAutoDetectLongPolling: true,
}, dbId);
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  onAuthStateChanged,
};
export type { User };
