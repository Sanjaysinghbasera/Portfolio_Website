# Firebase Setup — Live Public AI Engineering Progress

The detailed **AI Engineering Journey** page (`/ai-engineering-journey/`), opened from the homepage Roadmap section, supports real-time public progress synchronization using **Firebase Firestore** and administrator-only writes via **Firebase Authentication**.

No Firebase credentials or private keys are committed to this repository. Until you add your Firebase project's public web config, the page honestly displays a `Firestore not configured` status banner instead of faking live sync with `localStorage`.

---

## 1. Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a project (e.g. `sanjay-ai-roadmap`).
2. Add a **Web app** (`</>`) to the project and copy the generated `firebaseConfig` values.
3. These client values are safe to expose publicly in a static GitHub Pages site — access control is enforced by **Firestore Security Rules**, not by hiding the API key.

## 2. Enable Firestore Database

1. Open **Build → Firestore Database → Create database**.
2. Choose **Production mode** and pick the region closest to you (e.g. `asia-south1`).
3. Deploy the included [firestore.rules](./firestore.rules) file:
   - Either paste its contents in **Firestore Database → Rules** and click **Publish**, or
   - Using the Firebase CLI:
     ```bash
     npm install -g firebase-tools
     firebase login
     firebase use --add   # select your Firebase project
     firebase deploy --only firestore:rules
     ```

### Optional: Lock Writes to Your Exact Firebase UID

In `firestore.rules`, `isAdmin()` verifies:
```cel
request.auth != null
  && request.auth.token.email == "itzsanjaybasera@gmail.com"
  && request.auth.token.email_verified == true
```
For maximum strictness, after signing in once you can copy your **User UID** from **Authentication → Users** and change `isAdmin()` to:
```cel
request.auth != null && request.auth.uid == "YOUR_ADMIN_UID"
```

## 3. Enable Firebase Authentication

1. Open **Build → Authentication → Get started**.
2. Enable **Email/Password** and/or **Google** sign-in providers.
3. If using Email/Password, create your admin user under **Authentication → Users** and ensure the email is verified (or switch `isAdmin()` in `firestore.rules` to check your exact `uid`).
4. Under **Authentication → Settings → Authorized domains**, add:
   - `localhost` (for local testing)
   - `sanjaysinghbasera.github.io` (for GitHub Pages)

## 4. Configure Local Environment Variables

Copy the Firebase values into `.env.local` (already gitignored):

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_ADMIN_EMAIL=itzsanjaybasera@gmail.com
```

> **Never** commit `.env.local`, service-account JSON files, or private admin keys.

## 5. Configure GitHub Pages Deployment Secrets

Because GitHub Pages builds statically in GitHub Actions, add each variable above under:

**GitHub Repository → Settings → Secrets and variables → Actions → Repository secrets** (or **Variables**):

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_FIREBASE_ADMIN_EMAIL`

The workflow `.github/workflows/deploy.yml` reads these during `npm run build`.

## 6. Firestore Document Shape

Official progress lives in a single public document:

- Collection: `roadmapProgress`
- Document ID: `public`
- Fields:
  - `version`: `1`
  - `completedTaskIds`: `number[]` (sorted unique task IDs in `1..2130`)
  - `updatedAt`: Firestore server timestamp (`serverTimestamp()`)
  - `updatedBy`: administrator email or UID

When you check or uncheck a topic in **Administrator mode**, `onSnapshot` pushes the updated document to every open public visitor browser automatically in real time.

## 7. Migrating Existing Browser Progress

If you already checked topics in the standalone HTML checklist:

1. Open the standalone checklist and click **Export progress** to download `ai-roadmap-progress.json`.
2. Open `/ai-engineering-journey/` from the portfolio’s Roadmap section and click **Admin sign in**.
3. Click **Import progress** and select your downloaded `ai-roadmap-progress.json`.
4. Confirm — all checked items sync to Firestore immediately.
