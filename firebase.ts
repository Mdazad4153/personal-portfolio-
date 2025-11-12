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

const firebaseConfig = {
  apiKey: "AIzaSyApfpqJh8AT80OR5xZlFDkihOD4BOXFNQE",
  authDomain: "personal-portfolio-b52a6.firebaseapp.com",
  databaseURL: "https://personal-portfolio-b52a6-default-rtdb.firebaseio.com",
  projectId: "personal-portfolio-b52a6",
  storageBucket: "personal-portfolio-b52a6.firebasestorage.app",
  messagingSenderId: "327554324879",
  appId: "1:327554324879:web:ae802d39cdf44bc77313fa",
  measurementId: "G-G7CCCQMZ1R"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

const ADMIN_UID = "TPPYPSJ99lgVzTVtO9NMUUgFbuN2";

export {
  app,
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
