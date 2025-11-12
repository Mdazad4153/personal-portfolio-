import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { 
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { 
  getDatabase,
  ref,
  set,
  onValue,
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";
import { firebaseConfig } from './firebase-config.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

const ADMIN_UID = "TPPYPSJ99lgVzTVtO9NMUUgFbuN2";

export {
  auth,
  db,
  ADMIN_UID,
  // Auth functions
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  // Database functions
  ref,
  set,
  onValue,
};