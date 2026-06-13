/**
 * Google Drive backup via appDataFolder — $0, uses user's Drive quota.
 * @see tasks/platform/google-auth-storage/TASKS.md
 */
import { loadJSON, saveJSON } from "./storage.js";
import { DEFAULT_PROFILE } from "./profile.js";
import { loadAccessToken } from "./auth/index.js";

export const BACKUP_FILENAME = "sangeet-guru-backup.json";
export const BACKUP_VERSION = 1;

const DRIVE_API = "https://www.googleapis.com/drive/v3";
const APP_DATA_SPACE = "appDataFolder";

/** Build portable backup payload (no lesson content, no recordings). */
export function buildBackupPayload() {
  return {
    version: BACKUP_VERSION,
    updatedAt: new Date().toISOString(),
    progress: loadJSON("sg_progress", {}),
    profile: loadJSON("sg_profile", DEFAULT_PROFILE),
    streak: loadJSON("sg_streak", { count: 0, lastDate: null }),
    settings: loadJSON("sg_settings", {}),
  };
}

/** @param {ReturnType<typeof buildBackupPayload>} payload */
export function applyBackupPayload(payload) {
  if (!payload || typeof payload !== "object") throw new Error("Invalid backup file");
  if (payload.progress) saveJSON("sg_progress", payload.progress);
  if (payload.profile) saveJSON("sg_profile", payload.profile);
  if (payload.streak) saveJSON("sg_streak", payload.streak);
  if (payload.settings) saveJSON("sg_settings", payload.settings);
}

async function driveFetch(path, accessToken, options = {}) {
  const res = await fetch(`${DRIVE_API}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...(options.body && !(options.body instanceof FormData)
        ? { "Content-Type": "application/json" }
        : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Drive API ${res.status}: ${text || res.statusText}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

async function findBackupFileId(accessToken) {
  const q = encodeURIComponent(
    `name='${BACKUP_FILENAME}' and '${APP_DATA_SPACE}' in parents and trashed=false`
  );
  const data = await driveFetch(
    `/files?q=${q}&spaces=${APP_DATA_SPACE}&fields=files(id,name,modifiedTime)`,
    accessToken
  );
  return data?.files?.[0] || null;
}

/**
 * @param {string} [accessToken]
 * @returns {Promise<{ ok: boolean, updatedAt?: string, error?: string }>}
 */
export async function uploadBackupToDrive(accessToken = loadAccessToken()) {
  if (!accessToken) return { ok: false, error: "Not signed in — no access token" };
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    return { ok: false, error: "Offline — sync when back online" };
  }

  const payload = buildBackupPayload();
  const body = JSON.stringify(payload);
  const existing = await findBackupFileId(accessToken);

  if (existing?.id) {
    const res = await fetch(`${DRIVE_API}/files/${existing.id}?uploadType=media`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body,
    });
    if (!res.ok) throw new Error(`Upload failed (${res.status})`);
  } else {
    const metadata = {
      name: BACKUP_FILENAME,
      parents: [APP_DATA_SPACE],
      mimeType: "application/json",
    };
    const form = new FormData();
    form.append(
      "metadata",
      new Blob([JSON.stringify(metadata)], { type: "application/json" })
    );
    form.append("file", new Blob([body], { type: "application/json" }));

    const res = await fetch(`${DRIVE_API}/files?uploadType=multipart`, {
      method: "POST",
      headers: { Authorization: `Bearer ${accessToken}` },
      body: form,
    });
    if (!res.ok) throw new Error(`Create backup failed (${res.status})`);
  }

  return { ok: true, updatedAt: payload.updatedAt };
}

/**
 * @param {string} [accessToken]
 * @param {{ preferRemote?: boolean }} [opts]
 */
export async function restoreBackupFromDrive(accessToken = loadAccessToken(), opts = {}) {
  if (!accessToken) return { ok: false, error: "Not signed in" };

  const remoteFile = await findBackupFileId(accessToken);
  if (!remoteFile?.id) return { ok: false, error: "No backup found on Drive" };

  const localPayload = buildBackupPayload();
  const remoteModified = new Date(remoteFile.modifiedTime).getTime();
  const localModified = new Date(localPayload.updatedAt).getTime();

  if (!opts.preferRemote && localModified > remoteModified) {
    return { ok: false, skipped: true, error: "Local data is newer — use Sync now to upload" };
  }

  const res = await fetch(`${DRIVE_API}/files/${remoteFile.id}?alt=media`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error(`Download failed (${res.status})`);
  const payload = await res.json();
  applyBackupPayload(payload);
  return { ok: true, updatedAt: payload.updatedAt };
}

/** Export backup as downloadable JSON (works without sign-in). */
export function downloadBackupFile() {
  const payload = buildBackupPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = BACKUP_FILENAME;
  a.click();
  URL.revokeObjectURL(url);
}

/** @param {File} file */
export async function importBackupFile(file) {
  const text = await file.text();
  const payload = JSON.parse(text);
  applyBackupPayload(payload);
  return payload.updatedAt;
}
