"use client";

import { useState } from "react";
import { switchStorageMode } from "@/lib/storageAdapter.js";
import { saveAuthSession, loadAuthSession } from "@/lib/auth/session.js";

export default function StorageModePicker({ onComplete }) {
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState("");
  const user = loadAuthSession().user;

  const choose = async (mode) => {
    setError("");
    setLoading(mode);
    try {
      const result = await switchStorageMode(mode, { merge: true });
      if (!result.ok) {
        setError(result.error || "Could not enable Drive sync");
        return;
      }
      saveAuthSession({ storageModeChosen: true });
      onComplete(mode);
    } catch (err) {
      setError(err?.message || "Storage setup failed");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="onboarding auth-welcome">
      <div className="onboarding-hero">
        <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>☁️</div>
        <h1>Choose storage</h1>
        <p>Signed in as {user?.email || user?.displayName}</p>
      </div>

      <div className="storage-mode-grid">
        <button
          type="button"
          className="card storage-mode-card"
          disabled={!!loading}
          onClick={() => choose("local")}
        >
          <div className="storage-mode-icon">📱</div>
          <h2 className="card-title">This device only</h2>
          <p className="card-sub">
            Progress stays in local storage. Google account is for identity only — no cloud backup.
          </p>
          {loading === "local" ? "Saving…" : "Use local storage →"}
        </button>

        <button
          type="button"
          className="card storage-mode-card storage-mode-card-drive"
          disabled={!!loading}
          onClick={() => choose("drive")}
        >
          <div className="storage-mode-icon">☁️</div>
          <h2 className="card-title">Google Drive backup</h2>
          <p className="card-sub">
            Sync progress & profile to your Drive app folder ($0 — uses your free quota). Voice recordings stay on device.
          </p>
          {loading === "drive" ? "Uploading…" : "Enable Drive sync →"}
        </button>
      </div>

      {error && <p className="auth-error">{error}</p>}

      <p className="auth-privacy">
        You can change this anytime in Profile. Lesson content is never uploaded.
      </p>
    </div>
  );
}
