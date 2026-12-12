// Firebase settings for the Nakuru School and Institutional Health Tracker.
// These values are not secret: access to the data is controlled by the Firestore rules.
window.firebaseConfig = {
  apiKey: "AIzaSyChXb49XOxbaviABUGhhBPoYVVAuOLawxk",
  authDomain: "school-health-22c6f.firebaseapp.com",
  projectId: "school-health-22c6f",
  storageBucket: "school-health-22c6f.firebasestorage.app",
  messagingSenderId: "329130208389",
  appId: "1:329130208389:web:a21693288603cc96558dec",
  measurementId: "G-EEGPKCG7PF"
};

// Email addresses of the people who manage staff from the start (the county office).
// The same addresses must be in the Firestore rules. Others can be made staff managers later on the Staff page.
window.ADMIN_EMAILS = [
  "muniubenson57@gmail.com"
];
