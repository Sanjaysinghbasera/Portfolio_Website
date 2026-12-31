import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type Auth,
  type User,
} from "firebase/auth";
import {
  doc,
  getFirestore,
  onSnapshot,
  serverTimestamp,
  setDoc,
  type Firestore,
  type Timestamp,
  type Unsubscribe,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: (process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "").trim(),
  authDomain: (process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "").trim(),
  projectId: (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "").trim(),
  storageBucket: (process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? "").trim(),
  messagingSenderId: (process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? "").trim(),
  appId: (process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "").trim(),
};

/**
 * Optional UX hint for displaying administrator controls.
 * Real write authorization MUST always be enforced in firestore.rules.
 */
export const configuredAdminEmail = (
  process.env.NEXT_PUBLIC_FIREBASE_ADMIN_EMAIL ?? "itzsanjaybasera@gmail.com"
)
  .trim()
  .toLowerCase();

export const ROADMAP_COLLECTION = "roadmapProgress";
export const ROADMAP_DOC_ID = "public";

export function isFirebaseConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.authDomain &&
      firebaseConfig.projectId &&
      firebaseConfig.appId,
  );
}

let cachedApp: FirebaseApp | null = null;
let cachedDb: Firestore | null = null;
let cachedAuth: Auth | null = null;

function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured()) return null;
  if (cachedApp) return cachedApp;
  cachedApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  return cachedApp;
}

export function getRoadmapDb(): Firestore | null {
  if (cachedDb) return cachedDb;
  const app = getFirebaseApp();
  if (!app) return null;
  cachedDb = getFirestore(app);
  return cachedDb;
}

export function getRoadmapAuth(): Auth | null {
  if (cachedAuth) return cachedAuth;
  const app = getFirebaseApp();
  if (!app) return null;
  cachedAuth = getAuth(app);
  return cachedAuth;
}

export function isAuthorizedAdmin(user: User | null): boolean {
  if (!user || !user.email) return false;
  if (!configuredAdminEmail) return true;
  return user.email.toLowerCase() === configuredAdminEmail && user.emailVerified;
}

export type PublicRoadmapSnapshot = {
  completedTaskIds: number[];
  updatedAt: Date | null;
  updatedBy: string | null;
  exists: boolean;
};

export function subscribeToPublicRoadmap(
  onData: (snapshot: PublicRoadmapSnapshot) => void,
  onError: (message: string) => void,
): Unsubscribe | null {
  const db = getRoadmapDb();
  if (!db) return null;

  const ref = doc(db, ROADMAP_COLLECTION, ROADMAP_DOC_ID);
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        onData({ completedTaskIds: [], updatedAt: null, updatedBy: null, exists: false });
        return;
      }
      const data = snap.data() as {
        completedTaskIds?: unknown;
        updatedAt?: Timestamp | null;
        updatedBy?: unknown;
      };
      const ids = Array.isArray(data.completedTaskIds)
        ? data.completedTaskIds
            .map((value) => Number(value))
            .filter((value) => Number.isInteger(value) && value >= 1 && value <= 2130)
        : [];
      const updatedAt =
        data.updatedAt && typeof data.updatedAt.toDate === "function"
          ? data.updatedAt.toDate()
          : null;
      const updatedBy = typeof data.updatedBy === "string" ? data.updatedBy : null;
      onData({ completedTaskIds: Array.from(new Set(ids)).sort((a, b) => a - b), updatedAt, updatedBy, exists: true });
    },
    (error) => {
      onError(formatFirebaseError(error));
    },
  );
}

export async function savePublicRoadmapProgress(
  completedTaskIds: number[],
  user: User,
): Promise<void> {
  const db = getRoadmapDb();
  if (!db) {
    throw new Error("Firebase is not configured. Add NEXT_PUBLIC_FIREBASE_* environment variables to enable live writes.");
  }

  const normalized = Array.from(
    new Set(completedTaskIds.filter((id) => Number.isInteger(id) && id >= 1 && id <= 2130)),
  ).sort((a, b) => a - b);

  const ref = doc(db, ROADMAP_COLLECTION, ROADMAP_DOC_ID);
  await setDoc(
    ref,
    {
      version: 1,
      completedTaskIds: normalized,
      updatedAt: serverTimestamp(),
      updatedBy: user.email ?? user.uid,
    },
    { merge: false },
  );
}

export function subscribeToAuth(callback: (user: User | null) => void): Unsubscribe | null {
  const auth = getRoadmapAuth();
  if (!auth) return null;
  return onAuthStateChanged(auth, callback);
}

export async function signInAdminWithEmail(email: string, password: string): Promise<User> {
  const auth = getRoadmapAuth();
  if (!auth) {
    throw new Error("Firebase Authentication is not configured.");
  }
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  return credential.user;
}

export async function signInAdminWithGoogle(): Promise<User> {
  const auth = getRoadmapAuth();
  if (!auth) {
    throw new Error("Firebase Authentication is not configured.");
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const credential = await signInWithPopup(auth, provider);
  return credential.user;
}

export async function signOutAdmin(): Promise<void> {
  const auth = getRoadmapAuth();
  if (!auth) return;
  await signOut(auth);
}

export function formatFirebaseError(error: unknown): string {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code ?? "")
      : "";

  switch (code) {
    case "permission-denied":
      return "Permission denied by Firestore Security Rules. Verify you are signed in with the verified administrator email.";
    case "unauthenticated":
      return "Your session expired. Sign in again to save official progress.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password.";
    case "auth/popup-closed-by-user":
      return "Sign-in window was closed before completing authentication.";
    case "auth/popup-blocked":
      return "Popup was blocked by the browser. Allow popups or sign in with email and password.";
    case "auth/unauthorized-domain":
      return "This domain is not authorized in Firebase Auth. Add it under Authentication → Settings → Authorized domains.";
    case "unavailable":
      return "Firestore is temporarily unreachable. Check your connection and retry.";
    default:
      if (error instanceof Error && error.message) return error.message;
      return "Unable to reach Firebase right now.";
  }
}
