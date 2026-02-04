import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import {
  getDatabase,
  ref,
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCiTaMN4fWzHAEVj9yPq1ZQICUudFRGC74",
  authDomain: "reading-log-90b60.firebaseapp.com",
  databaseURL:
    "https://reading-log-90b60-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "reading-log-90b60",
  storageBucket: "reading-log-90b60.firebasestorage.app",
  messagingSenderId: "40921987712",
  appId: "1:40921987712:web:ca2449e96ca36568d84465",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const booksRef = ref(db, "/books");
