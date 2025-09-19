// Firebase configuration
// Replace the config object below with your Firebase project configuration
const firebaseConfig = {
    apiKey: "AIzaSyAuTPE8et903aEVnGSpaPFHe2Pgcso2IbA",
    authDomain: "abhinandana-f28e0.firebaseapp.com",
    projectId: "abhinandana-f28e0",
    storageBucket: "abhinandana-f28e0.firebasestorage.app",
    messagingSenderId: "1735889593",
    appId: "1:1735889593:web:524e7999dbba7a51728168",
    measurementId: "G-S9Q9E921WD"
  };

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase services
const db = firebase.firestore();
const auth = firebase.auth();
const storage = firebase.storage();

// Export for use in other files
window.firebaseApp = {
  db,
  auth,
  storage,
  firebase
};
