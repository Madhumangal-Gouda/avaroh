"use client";

import { useEffect, useRef, useState } from "react";
import { PARTS, partProgress, migrateProgressKeys } from "@/lib/content";
import { SA_PITCH_OPTIONS } from "@/lib/pitch";
import { loadJSON, saveJSON, loadProgress, getStreak } from "@/lib/storage";
import { getStorageAdapter, getStorageMode, switchStorageMode, DriveStorageAdapter } from "@/lib/storageAdapter";
import { loadAuthSession, saveAuthSession } from "@/lib/auth/session";
import { signOutGoogle, isFirebaseConfigured } from "@/lib/auth/index";
import { downloadBackupFile, importBackupFile } from "@/lib/driveSync";
import { THEMES, TEXT_SIZES, saveTheme, saveTextSize } from "@/lib/theme";
import { loadProfile, saveProfile, GOAL_OPTIONS } from "@/lib/profile";
import UserAvatar from "@/components/ui/UserAvatar";
import CustomSelect from "@/components/ui/CustomSelect";

export default function ProfileMenu({
  open,
  onClose,
  profile,
  setProfile,
  saPitch,
  setSaPitch,
  themePref,
  setThemePref,
  textSizePref,
  setTextSizePref,
  authSession,
  setAuthSession,
  completedCount,
  xp,
  streak,
  progress,
  onShowToast,
  onDataRefresh,
}) {
  const panelRef = useRef(null);
  const importInputRef = useRef(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [syncMessage, setSyncMessage] = useState("");

  const storageMode = getStorageMode();
  const auth = authSession || loadAuthSession();
  const signedIn = auth.authChoice === "google" && auth.user;
  const photoURL = signedIn ? auth.user.photoURL : undefined;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSyncNow = async () => {
    setSyncMessage("");
    setAuthBusy(true);
    const result = await DriveStorageAdapter.syncNow();
    setAuthSession(loadAuthSession());
    setAuthBusy(false);
    setSyncMessage(result.ok ? `Synced at ${new Date(result.updatedAt).toLocaleString()}` : result.error || "Sync failed");
  };

  const handleStorageChange = async (mode) => {
    if (mode === storageMode) return;
    const msg =
      mode === "drive"
        ? "Upload current progress to Google Drive?"
        : "Switch to local-only? Drive backup will pause (data stays on device).";
    if (!window.confirm(msg)) return;
    setAuthBusy(true);
    await switchStorageMode(mode, { merge: true });
    setAuthSession(loadAuthSession());
    setAuthBusy(false);
  };

  const handleSignOut = async () => {
    if (!window.confirm("Sign out?\n\nOK = keep local progress\nCancel = stay signed in")) return;
    setAuthBusy(true);
    await signOutGoogle();
    saveAuthSession({
      authChoice: "skip",
      user: null,
      storageMode: "local",
      storageModeChosen: true,
      syncStatus: "idle",
      syncError: null,
    });
    setAuthSession(loadAuthSession());
    setAuthBusy(false);
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await importBackupFile(file);
      onDataRefresh?.({
        profile: loadProfile(),
        progress: loadProgress(migrateProgressKeys),
        streak: getStreak(),
      });
      setSyncMessage("Backup imported.");
      onShowToast?.("Backup imported.");
    } catch {
      setSyncMessage("Invalid backup file.");
    }
    e.target.value = "";
  };

  const handleSave = () => {
    saveProfile(profile);
    getStorageAdapter().setProfile(profile);
    onShowToast?.("Profile saved.");
    onClose();
  };

  return (
    <div className="profile-menu-root" role="presentation">
      <button type="button" className="profile-menu-backdrop" aria-label="Close profile menu" onClick={onClose} />
      <div
        ref={panelRef}
        className="profile-menu-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-menu-title"
      >
        <div className="profile-menu-header">
          <div className="profile-menu-identity">
            <UserAvatar name={profile.name} photoURL={photoURL} size={52} />
            <div>
              <h2 id="profile-menu-title" className="profile-menu-name">
                {profile.name || "Student"}
              </h2>
              <p className="profile-menu-sub">
                {signedIn ? auth.user.email : storageMode === "drive" ? "Drive backup" : "Local only"}
              </p>
            </div>
          </div>
          <button type="button" className="profile-menu-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="profile-menu-body">
          <div className="stats-row profile-menu-stats">
            <div className="stat-card">
              <div className="stat-value">{completedCount}</div>
              <div className="stat-label">Chapters</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{xp}</div>
              <div className="stat-label">XP</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{streak.count}</div>
              <div className="stat-label">Streak</div>
            </div>
          </div>

          <div className="profile-menu-section">
            <p className="section-label">Part progress</p>
            <div className="part-progress-list">
              {PARTS.filter((p) => partProgress(p.id, progress).total > 0).slice(0, 5).map((part) => {
                const pp = partProgress(part.id, progress);
                return (
                  <div key={part.id} className="part-progress-row">
                    <span className="part-progress-name">Part {part.number}</span>
                    <span className="part-progress-pct">{pp.pct}%</span>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pp.pct}%`, background: part.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="profile-menu-section">
            <p className="section-label">Account</p>
            {signedIn ? (
              <>
                <p className="profile-menu-line">{auth.user.displayName}</p>
                <button type="button" className="btn btn-ghost btn-sm" disabled={authBusy} onClick={handleSignOut}>
                  Sign out
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn btn-secondary btn-sm auth-google-btn"
                disabled={!isFirebaseConfigured() || authBusy}
                onClick={async () => {
                  setAuthBusy(true);
                  try {
                    const { signInWithGoogle } = await import("@/lib/auth/index.js");
                    await signInWithGoogle();
                    setAuthSession(loadAuthSession());
                  } catch (err) {
                    setSyncMessage(err?.message || "Sign-in failed");
                  } finally {
                    setAuthBusy(false);
                  }
                }}
              >
                Sign in with Google
              </button>
            )}
          </div>

          <div className="profile-menu-section">
            <p className="section-label">Storage</p>
            <div className="chip-group">
              <button
                type="button"
                className={`chip ${storageMode === "local" ? "selected" : ""}`}
                disabled={authBusy}
                onClick={() => handleStorageChange("local")}
              >
                📱 Device
              </button>
              <button
                type="button"
                className={`chip ${storageMode === "drive" ? "selected" : ""}`}
                disabled={authBusy || !signedIn}
                onClick={() => handleStorageChange("drive")}
              >
                ☁️ Drive
              </button>
            </div>
            {storageMode === "drive" && signedIn && (
              <button type="button" className="btn btn-secondary btn-sm" style={{ marginTop: "0.5rem" }} disabled={authBusy} onClick={handleSyncNow}>
                Sync now
              </button>
            )}
          </div>

          <div className="profile-menu-section">
            <p className="section-label">Backup</p>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={downloadBackupFile}>
                Export
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => importInputRef.current?.click()}>
                Import
              </button>
              <input ref={importInputRef} type="file" accept="application/json,.json" hidden onChange={handleImport} />
            </div>
            {syncMessage && <p className="profile-menu-sync">{syncMessage}</p>}
          </div>

          <div className="profile-menu-section">
            <p className="section-label">Preferences</p>
            <div className="field">
              <label>Name</label>
              <input className="input" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
            </div>
            <div className="field">
              <label>Sa pitch</label>
              <CustomSelect
                value={saPitch}
                onChange={(hz) => {
                  const pitch = Number(hz);
                  setSaPitch(pitch);
                  setProfile({ ...profile, saPitch: pitch });
                }}
                options={SA_PITCH_OPTIONS.map((o) => ({ value: o.hz, label: o.label }))}
              />
            </div>
            <div className="field">
              <label>Daily practice</label>
              <div className="chip-group">
                {[15, 20, 30].map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`chip ${profile.dailyMinutes === m ? "selected" : ""}`}
                    onClick={() => setProfile({ ...profile, dailyMinutes: m })}
                  >
                    {m} min
                  </button>
                ))}
              </div>
            </div>
            <p className="profile-menu-hint">
              Goal: {GOAL_OPTIONS.find((g) => g.id === profile.goal)?.label}
            </p>
            <div className="field">
              <label>Theme</label>
              <CustomSelect
                value={themePref}
                onChange={(v) => {
                  setThemePref(v);
                  saveTheme(v);
                  saveJSON("sg_settings", { ...loadJSON("sg_settings", {}), theme: v });
                }}
                options={THEMES.map((t) => ({
                  value: t,
                  label: t === "system" ? "System" : t.charAt(0).toUpperCase() + t.slice(1),
                }))}
              />
            </div>
            <div className="field">
              <label>Text size</label>
              <div className="chip-group">
                {TEXT_SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`chip ${textSizePref === size ? "selected" : ""}`}
                    onClick={() => {
                      setTextSizePref(size);
                      saveTextSize(size);
                    }}
                  >
                    {size.charAt(0).toUpperCase() + size.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="profile-menu-footer">
          <button type="button" className="btn btn-primary btn-block" onClick={handleSave}>
            Save & close
          </button>
        </div>
      </div>
    </div>
  );
}
