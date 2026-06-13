import { loadJSON, saveJSON } from "../storage.js";

/** @typedef {{ uid: string, email: string, displayName: string, photoURL?: string }} AuthUser */

/**
 * @typedef {{
 *   authChoice: 'pending' | 'skip' | 'google',
 *   user: AuthUser | null,
 *   storageMode: 'local' | 'drive',
 *   storageModeChosen: boolean,
 *   lastSyncedAt: string | null,
 *   syncStatus: 'idle' | 'syncing' | 'synced' | 'error' | 'offline',
 *   syncError: string | null,
 * }} AuthSession
 */

export const DEFAULT_AUTH_SESSION = {
  authChoice: "pending",
  user: null,
  storageMode: "local",
  storageModeChosen: false,
  lastSyncedAt: null,
  syncStatus: "idle",
  syncError: null,
};

const AUTH_KEY = "sg_auth";

/** @returns {AuthSession} */
export function loadAuthSession() {
  if (typeof window === "undefined") return { ...DEFAULT_AUTH_SESSION };
  return { ...DEFAULT_AUTH_SESSION, ...loadJSON(AUTH_KEY, {}) };
}

/** @param {Partial<AuthSession>} patch */
export function saveAuthSession(patch) {
  const next = { ...loadAuthSession(), ...patch };
  saveJSON(AUTH_KEY, next);
  return next;
}

export function clearAuthSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_KEY);
}

export function hasCompletedAuthGate() {
  const s = loadAuthSession();
  if (s.authChoice === "skip") return true;
  if (s.authChoice === "google" && s.user && s.storageModeChosen) return true;
  return false;
}

export function needsStorageModePicker() {
  const s = loadAuthSession();
  return s.authChoice === "google" && !!s.user && !s.storageModeChosen;
}
