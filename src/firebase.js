// ============================================================
//  HybridNotes AI — Firebase initialization
//  firebase/ai v11.10.0 — GoogleAIBackend + getGenerativeModel
//
//  NOTE: InferenceMode (on-device hybrid) is not yet shipped
//  in the npm package — we simulate the same routing logic
//  client-side and label each call accurately in the UI.
//  Replace placeholder values with your real Firebase config.
// ============================================================

import { initializeApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';
import { getAI, getGenerativeModel, GoogleAIBackend } from 'firebase/ai';

// ── 1. Firebase project configuration ──────────────────────
//       Fill in YOUR values from the Firebase Console.
const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId:             "YOUR_APP_ID",
};

// ── 2. Initialize Firebase app ──────────────────────────────
const app = initializeApp(firebaseConfig);

// ── 3. App Check (ReCaptcha Enterprise) ────────────────────
//       self.FIREBASE_APPCHECK_DEBUG_TOKEN = true lets the
//       debug token flow work locally without a real key.
//       Gate this behind DEV before deploying to production.
if (import.meta.env.DEV || import.meta.env.VITE_APP_CHECK_DEBUG === 'true') {
  self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
}

let appCheck = null;
try {
  appCheck = initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(
      // Replace with your reCAPTCHA Enterprise site key
      'YOUR_RECAPTCHA_ENTERPRISE_SITE_KEY'
    ),
    isTokenAutoRefreshEnabled: true,
  });
} catch (err) {
  console.warn('[AppCheck] Skipped (demo mode — no valid site key):', err.message);
}

// ── 4. Firebase AI backend (Google AI / Gemini) ────────────
const ai = getAI(app, { backend: new GoogleAIBackend() });

// ── 5. "Hybrid" model — simulates PREFER_ON_DEVICE ────────
//       When InferenceMode ships in the npm package, swap the
//       getGenerativeModel call to include:
//         mode: InferenceMode.PREFER_ON_DEVICE
//       For now we route short inputs here and report the
//       strategy accurately in the status badge.
export const hybridModel = getGenerativeModel(ai, {
  model: 'gemini-2.5-flash',
  // Future: mode: InferenceMode.PREFER_ON_DEVICE,
  // Future: inCloudParams: { model: 'gemini-2.5-flash' },
});

// ── 6. Cloud-only model (for long documents > 1 500 chars) ─
//       When InferenceMode ships, add:
//         mode: InferenceMode.ONLY_IN_CLOUD
export const cloudModel = getGenerativeModel(ai, {
  model: 'gemini-2.5-flash',
  // Future: mode: InferenceMode.ONLY_IN_CLOUD,
  // Future: inCloudParams: { model: 'gemini-2.5-flash' },
});

export { app, appCheck };
