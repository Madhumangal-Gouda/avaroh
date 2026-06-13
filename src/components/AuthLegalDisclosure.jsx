"use client";

import { useState } from "react";
import { APP_NAME } from "@/lib/brand.js";

const SECTIONS = {
  privacy: {
    label: "Privacy Policy",
    body: (
      <>
        Lessons stay bundled in the app. Progress and profile live on your device by default.
        Drive mode stores a small JSON backup in your hidden Google app folder — not Firebase Storage.
        <strong> Sign in with Google</strong> uses OAuth (web login), not the Google Authenticator app.
      </>
    ),
  },
  terms: {
    label: "Terms & Conditions",
    body: (
      <>
        {APP_NAME} is for personal Hindustani vocal education. Lesson content is for learning only — not for
        redistribution. You are responsible for how you use voice tools and any recordings on your device.
        We may update the app and these terms; continued use means you accept the current version.
      </>
    ),
  },
};

export default function AuthLegalDisclosure() {
  const [open, setOpen] = useState(null);

  const toggle = (key) => setOpen((prev) => (prev === key ? null : key));

  return (
    <div className="auth-legal">
      <div className="auth-legal-links">
        {Object.entries(SECTIONS).map(([key, { label }], index) => (
          <span key={key} className="auth-legal-link-wrap">
            {index > 0 && <span className="auth-legal-sep" aria-hidden="true">·</span>}
            <button
              type="button"
              className={`auth-legal-link${open === key ? " active" : ""}`}
              aria-expanded={open === key}
              aria-controls={`auth-legal-${key}`}
              onClick={() => toggle(key)}
            >
              {label}
            </button>
          </span>
        ))}
      </div>
      {open && (
        <div className="auth-legal-detail" id={`auth-legal-${open}`}>
          {SECTIONS[open].body}
        </div>
      )}
    </div>
  );
}
