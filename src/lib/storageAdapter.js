/**
 * Unified storage API — local by default; Drive sync when storageMode is "drive".
 * @see tasks/platform/google-auth-storage/TASKS.md
 */
import { loadJSON, saveJSON } from "./storage.js";
import { loadAuthSession, saveAuthSession } from "./auth/session.js";
import { uploadBackupToDrive, restoreBackupFromDrive } from "./driveSync.js";

let syncTimer = null;

function debouncedDriveSync() {
  if (getStorageMode() !== "drive") return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(async () => {
    saveAuthSession({ syncStatus: "syncing", syncError: null });
    const result = await uploadBackupToDrive();
    if (result.ok) {
      saveAuthSession({
        syncStatus: "synced",
        lastSyncedAt: result.updatedAt,
        syncError: null,
      });
    } else {
      saveAuthSession({
        syncStatus: result.error?.includes("Offline") ? "offline" : "error",
        syncError: result.error || "Sync failed",
      });
    }
  }, 2000);
}

export function getStorageMode() {
  const settings = loadJSON("sg_settings", {});
  const auth = loadAuthSession();
  return settings.storageMode || auth.storageMode || "local";
}

export function setStorageMode(mode) {
  const settings = loadJSON("sg_settings", {});
  saveJSON("sg_settings", { ...settings, storageMode: mode });
  saveAuthSession({ storageMode: mode, storageModeChosen: true });
}

export const LocalStorageAdapter = {
  getProgress: () => loadJSON("sg_progress", {}),
  setProgress: (data) => {
    saveJSON("sg_progress", data);
    debouncedDriveSync();
  },
  getProfile: () => loadJSON("sg_profile", {}),
  setProfile: (data) => {
    saveJSON("sg_profile", data);
    debouncedDriveSync();
  },
  getStreak: () => loadJSON("sg_streak", { count: 0, lastDate: null }),
  setStreak: (data) => {
    saveJSON("sg_streak", data);
    debouncedDriveSync();
  },
  getSettings: () => loadJSON("sg_settings", {}),
  setSettings: (data) => {
    saveJSON("sg_settings", data);
    debouncedDriveSync();
  },
  exportBackup: () => import("./driveSync.js").then((m) => m.downloadBackupFile()),
  importBackup: (file) => import("./driveSync.js").then((m) => m.importBackupFile(file)),
};

export const DriveStorageAdapter = {
  ...LocalStorageAdapter,
  async syncNow() {
    saveAuthSession({ syncStatus: "syncing", syncError: null });
    const result = await uploadBackupToDrive();
    if (result.ok) {
      saveAuthSession({
        syncStatus: "synced",
        lastSyncedAt: result.updatedAt,
        syncError: null,
      });
    } else {
      saveAuthSession({
        syncStatus: "error",
        syncError: result.error || "Sync failed",
      });
    }
    return result;
  },
  async restoreFromDrive(preferRemote = false) {
    return restoreBackupFromDrive(undefined, { preferRemote });
  },
  async activate() {
    const restored = await restoreBackupFromDrive(undefined, { preferRemote: true });
    if (restored.ok) return restored;
    return uploadBackupToDrive();
  },
};

export function getStorageAdapter() {
  return getStorageMode() === "drive" ? DriveStorageAdapter : LocalStorageAdapter;
}

export async function switchStorageMode(nextMode, { merge = true } = {}) {
  if (nextMode === getStorageMode()) return { ok: true };

  if (nextMode === "drive") {
    setStorageMode("drive");
    if (merge) {
      const restored = await restoreBackupFromDrive(undefined, { preferRemote: true });
      if (restored.ok) {
        saveAuthSession({
          syncStatus: "synced",
          lastSyncedAt: restored.updatedAt || new Date().toISOString(),
          syncError: null,
        });
        return { ok: true, restored: true };
      }
      const upload = await uploadBackupToDrive();
      if (!upload.ok && !upload.error?.includes("Offline")) {
        return upload;
      }
      saveAuthSession({
        syncStatus: upload.ok ? "synced" : "offline",
        lastSyncedAt: upload.updatedAt || null,
        syncError: upload.error || null,
      });
    }
    return { ok: true };
  }

  setStorageMode("local");
  saveAuthSession({ syncStatus: "idle", syncError: null });
  return { ok: true };
}
