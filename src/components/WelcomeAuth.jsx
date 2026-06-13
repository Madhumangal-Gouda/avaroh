"use client";

import { useState } from "react";
import AppBrand from "@/components/AppBrand.jsx";
import AuthLegalDisclosure from "@/components/AuthLegalDisclosure.jsx";
import { signInWithGoogle, isFirebaseConfigured } from "@/lib/auth/index.js";
import { saveAuthSession } from "@/lib/auth/session.js";

export default function WelcomeAuth({ onSkip, onSignedIn }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const configured = isFirebaseConfigured();

  const handleSkip = () => {
    saveAuthSession({
      authChoice: "skip",
      user: null,
      storageMode: "local",
      storageModeChosen: true,
    });
    onSkip();
  };

  const handleGoogle = async () => {
    setError("");
    setLoading(true);
    try {
      const result = await signInWithGoogle();
      if (result?.user) onSignedIn();
    } catch (err) {
      setError(err?.message || "Sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="onboarding auth-welcome">
      <div className="card">
        <AppBrand compact showTagline={false} className="auth-card-brand" />
        <h2 className="card-title">How would you like to start?</h2>
        <p className="card-sub">
          No account required. Sign in only if you want Google Drive backup across devices.
        </p>

        <button
          type="button"
          className="btn btn-primary btn-block"
          style={{ marginBottom: "0.75rem" }}
          onClick={handleSkip}
        >
          Continue without account
        </button>

        <button
          type="button"
          className="btn btn-secondary btn-block auth-google-btn"
          disabled={!configured || loading}
          onClick={handleGoogle}
        >
          {loading ? "Signing in…" : "Sign in with Google"}
        </button>

        {error && <p className="auth-error">{error}</p>}

        <AuthLegalDisclosure />
      </div>
    </div>
  );
}
