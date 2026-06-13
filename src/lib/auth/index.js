import { initializeApp, getApps } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from "firebase/auth";
import { FIREBASE_CONFIG, GOOGLE_SCOPES, isFirebaseConfigured } from "./config.js";
import { saveAuthSession } from "./session.js";

let authInstance = null;
let providerInstance = null;

function getFirebaseApp() {
  if (!isFirebaseConfigured()) return null;
  if (getApps().length) return getApps()[0];
  return initializeApp(FIREBASE_CONFIG);
}

export function getFirebaseAuth() {
  if (!isFirebaseConfigured()) return null;
  if (!authInstance) {
    const app = getFirebaseApp();
    if (!app) return null;
    authInstance = getAuth(app);
  }
  return authInstance;
}

function getGoogleProvider() {
  if (!providerInstance) {
    providerInstance = new GoogleAuthProvider();
    GOOGLE_SCOPES.forEach((scope) => providerInstance.addScope(scope));
    providerInstance.setCustomParameters({ prompt: "select_account" });
  }
  return providerInstance;
}

/** @returns {string | null} */
export function getAccessTokenFromResult(result) {
  const credential = GoogleAuthProvider.credentialFromResult(result);
  return credential?.accessToken || null;
}

/** Persist OAuth access token for Drive API (session only — refreshed on sign-in). */
export function saveAccessToken(token) {
  if (typeof window === "undefined" || !token) return;
  sessionStorage.setItem("sg_oauth_access", token);
}

export function loadAccessToken() {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem("sg_oauth_access");
}

export function clearAccessToken() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem("sg_oauth_access");
}

function persistUser(user, accessToken) {
  if (accessToken) saveAccessToken(accessToken);
  saveAuthSession({
    authChoice: "google",
    user: {
      uid: user.uid,
      email: user.email || "",
      displayName: user.displayName || user.email || "User",
      photoURL: user.photoURL || undefined,
    },
  });
}

function isCapacitorWebView() {
  if (typeof window === "undefined") return false;
  return Boolean(window.Capacitor?.isNativePlatform?.());
}

/**
 * @returns {Promise<{ user: import('firebase/auth').User, accessToken: string | null }>}
 */
export async function signInWithGoogle() {
  const auth = getFirebaseAuth();
  if (!auth) {
    throw new Error("Google Sign-In is not available right now.");
  }

  const provider = getGoogleProvider();

  try {
    if (isCapacitorWebView()) {
      await signInWithRedirect(auth, provider);
      return { user: auth.currentUser, accessToken: loadAccessToken() };
    }
    const result = await signInWithPopup(auth, provider);
    const accessToken = getAccessTokenFromResult(result);
    persistUser(result.user, accessToken);
    return { user: result.user, accessToken };
  } catch (err) {
    if (err?.code === "auth/popup-blocked") {
      await signInWithRedirect(auth, provider);
      return { user: auth.currentUser, accessToken: loadAccessToken() };
    }
    throw err;
  }
}

/** Handle redirect return on app load (Android WebView / popup blocked). */
export async function completeRedirectSignIn() {
  const auth = getFirebaseAuth();
  if (!auth) return null;
  try {
    const result = await getRedirectResult(auth);
    if (!result?.user) return null;
    const accessToken = getAccessTokenFromResult(result);
    persistUser(result.user, accessToken);
    return { user: result.user, accessToken };
  } catch {
    return null;
  }
}

/** @param {(user: import('firebase/auth').User | null) => void} callback */
export function subscribeAuthState(callback) {
  const auth = getFirebaseAuth();
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function signOutGoogle() {
  clearAccessToken();
  const auth = getFirebaseAuth();
  if (auth) await firebaseSignOut(auth);
}

export { isFirebaseConfigured };
