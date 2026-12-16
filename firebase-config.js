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

// Expert review of reports by an AI model (Gemini, through Firebase AI Logic).
// Switch it on in Firebase first (see README, step 9). Set enabled to false to turn it off.
window.AI_SETTINGS = {
  enabled: true,
  model: "gemini-3.7-flash",      // the model that reviews reports
  fallback: "gemini-2.5-flash",   // used if the first model is not available
  sdk: "12.0.0",                  // Firebase web SDK version used for AI
  appCheckSiteKey: "6Legk0guAAAAAO9jSI1JfsuIAnfCJXXMxWDyJvah",            // reCAPTCHA site key for App Check (see README); needed before 21 January 2027
  appCheckProvider: "enterprise",         // "v3" for a reCAPTCHA v3 key, or "enterprise" for a reCAPTCHA Enterprise key
  privacy: "redact",              // "redact": remove phones and emails and send text instead of files when possible. "full": send whole files
  backend: "google",              // "google" = free Gemini Developer API; "vertex" = paid Vertex AI (Blaze plan; Google does not train on the data)
  maxFileMB: 25,                  // largest report file an officer can attach (MB)
  standards: { girlsPerToilet: 25, boysPerToilet: 30 }  // toilet standard used in "Analysis for decisions"
};
