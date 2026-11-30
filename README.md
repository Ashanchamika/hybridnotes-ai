# HybridNotes AI 🧠📱☁️

> **#BuildHybridAI 2026 Hackathon Submission**
> Firebase Hybrid Inference demo — Gemini Nano on-device + Gemini 2.5 Flash cloud, with smart automatic routing.

---

## ✨ What It Does

**HybridNotes AI** is an intelligent note-processing web app that demonstrates Firebase's Hybrid Inference capability:

| Input length | Routing strategy | Model used |
|---|---|---|
| ≤ 1,500 characters | `PREFER_ON_DEVICE` | Chrome Gemini Nano (falls back to cloud) |
| > 1,500 characters | `ONLY_IN_CLOUD` | Gemini 2.5 Flash (cloud) |

Three AI actions are available:
- **Summarize (3 Bullets)** — distil any note into three concise bullet points
- **Extract Action Items** — pull out tasks, to-dos, and next steps
- **Rewrite Professionally** — polish informal notes for business communication

A live status badge shows:
- The routing **strategy** chosen before inference
- The **actual `inferenceSource`** returned by the SDK (`ON_DEVICE` vs `IN_CLOUD`)
- **Latency** in milliseconds

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Bundler | [Vite 5](https://vitejs.dev/) |
| Language | Vanilla JavaScript (ES modules) |
| AI SDK | [Firebase JS SDK v11.4+](https://firebase.google.com/docs/web/setup) (`firebase/ai`) |
| On-device model | Chrome built-in Gemini Nano via `window.ai` |
| Cloud model | Gemini 2.5 Flash via Google AI Backend |
| Auth / security | Firebase App Check (reCAPTCHA Enterprise) |
| Fonts | Inter + JetBrains Mono (Google Fonts) |

---

## 🚀 Setup & Installation

### Prerequisites

- **Node.js 18+** and **npm**
- **Firebase project** (free Spark plan works)
- **Chrome 127+** (for on-device Gemini Nano; cloud fallback works in any browser)

---

### Step 1 — Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/hybridnotes-ai.git
cd hybridnotes-ai
npm install
```

---

### Step 2 — Create a Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com) → **Add project**
2. Enable **Gemini API in Firebase** (under *Build → AI*)
3. Register a **Web app** (`</> Add app`)
4. Copy the `firebaseConfig` object shown

---

### Step 3 — Configure `src/firebase.js`

Open `src/firebase.js` and replace the placeholder values:

```js
const firebaseConfig = {
  apiKey:            "AIzaSy...",
  authDomain:        "my-project.firebaseapp.com",
  projectId:         "my-project",
  storageBucket:     "my-project.appspot.com",
  messagingSenderId: "123456789",
  appId:             "1:123456789:web:abcdef",
};
```

Also replace `YOUR_RECAPTCHA_ENTERPRISE_SITE_KEY` with your reCAPTCHA Enterprise site key (see Step 5).

---

### Step 4 — Enable Chrome Gemini Nano (for on-device inference)

> **Skip this step** if you only want cloud inference — it works without any Chrome flags.

Enable the following flags in `chrome://flags`:

| Flag | Value |
|---|---|
| `chrome://flags/#optimization-guide-on-device-model` | **Enabled BypassPerfRequirement** |
| `chrome://flags/#prompt-api-for-gemini-nano` | **Enabled** |

Then:
1. Restart Chrome
2. Open DevTools console and run:
   ```js
   await window.ai.languageModel.capabilities()
   // Should return: { available: "readily" }
   ```
3. If it shows `"after-download"`, wait for the model to download (check `chrome://components` → *Optimization Guide On Device Model*)

**Important:** Chrome Gemini Nano requires:
- Chrome 127+ (Canary / Dev channel recommended for latest features)
- x64 or ARM64 CPU, 4+ GB RAM free, 22 GB storage for the model
- Not supported on Android or iOS

---

### Step 5 — Firebase App Check (reCAPTCHA Enterprise)

App Check protects your backend from abuse. For **local development**, the debug token (`self.FIREBASE_APPCHECK_DEBUG_TOKEN = true`) is already set in `firebase.js`.

For **production**:

1. Go to Firebase Console → **App Check** → **Apps**
2. Register your web app with **reCAPTCHA Enterprise**
3. Create a **reCAPTCHA Enterprise** site key in [Google Cloud Console](https://console.cloud.google.com/security/recaptcha)
4. Add the site key to `src/firebase.js`
5. Remove or gate the `self.FIREBASE_APPCHECK_DEBUG_TOKEN` line:
   ```js
   // Only for local dev:
   if (import.meta.env.DEV) {
     self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
   }
   ```

---

### Step 6 — Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in Chrome.

---

### Step 7 — Build for production

```bash
npm run build
# Output in dist/
```

Deploy to Firebase Hosting:
```bash
npm install -g firebase-tools
firebase login
firebase init hosting   # select dist/ as public dir
firebase deploy
```

---

## 📁 Project Structure

```
hybridnotes-ai/
├── index.html              # App shell
├── vite.config.js          # Vite configuration
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── firebase.js         # Firebase init, App Check, hybrid & cloud models
    ├── aiService.js        # Routing logic, prompt builders, inference wrapper
    ├── sampleTexts.js      # Demo short note & long article
    ├── main.js             # App entry — renders UI, wires events
    └── styles.css          # Dark theme design system
```

---

## 🔑 Key Firebase AI SDK Patterns

### Hybrid model (on-device preferred)
```js
import { getAI, getGenerativeModel, GoogleAIBackend, InferenceMode } from 'firebase/ai';

const ai = getAI(app, { backend: new GoogleAIBackend() });

const hybridModel = getGenerativeModel(ai, {
  mode: InferenceMode.PREFER_ON_DEVICE,
  inCloudParams: { model: 'gemini-2.5-flash' },
});
```

### Checking where inference actually ran
```js
const result = await hybridModel.generateContent(prompt);
console.log(result.response.inferenceSource); // "ON_DEVICE" | "IN_CLOUD"
```

### Smart routing by input length
```js
const THRESHOLD = 1500;
const model = text.length <= THRESHOLD ? hybridModel : cloudModel;
```

---

## 🎯 Hackathon Checklist

- [x] Firebase initialized in `src/firebase.js`
- [x] `initializeAppCheck` with `ReCaptchaEnterpriseProvider`
- [x] `self.FIREBASE_APPCHECK_DEBUG_TOKEN = true` for local dev
- [x] `getAI`, `getGenerativeModel`, `GoogleAIBackend`, `InferenceMode` imported from `firebase/ai`
- [x] `hybridModel` with `PREFER_ON_DEVICE` + `gemini-2.5-flash` cloud fallback
- [x] `cloudModel` with `ONLY_IN_CLOUD` + `gemini-2.5-flash`
- [x] Live character counter
- [x] Smart routing: ≤ 1500 chars → hybrid, > 1500 chars → cloud
- [x] Three action buttons: Summarize, Extract Action Items, Rewrite
- [x] Live status badge showing strategy + `inferenceSource` + latency
- [x] Sample text loaders ("Load Short Note" / "Load Long Article")
- [x] README with setup instructions & Chrome flags
- [x] MIT License

---

## 📄 License

MIT — see [LICENSE](./LICENSE)
