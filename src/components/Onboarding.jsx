"use client";

import { useState } from "react";
import {
  loadProfile,
  saveProfile,
  VOICE_SA_MAP,
  EXPERIENCE_OPTIONS,
  GOAL_OPTIONS,
  MINUTES_OPTIONS,
} from "@/lib/profile";
import { SA_PITCH_OPTIONS } from "@/lib/pitch";

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState(() => loadProfile());

  const update = (patch) => setProfile((p) => ({ ...p, ...patch }));

  const finish = () => {
    const done = { ...profile, onboardingComplete: true };
    saveProfile(done);
    onComplete(done);
  };

  const steps = 4;

  return (
    <div className="onboarding">
      <div className="onboarding-hero">
        <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🎵</div>
        <h1>Sangeet Guru</h1>
        <p>Your personal Hindustani vocal gurukul — at home, on your schedule.</p>
      </div>

      <div className="onboarding-steps">
        {Array.from({ length: steps }).map((_, i) => (
          <div
            key={i}
            className={`onboarding-step-dot ${i < step ? "done" : ""} ${i === step ? "current" : ""}`}
          />
        ))}
      </div>

      <div className="card">
        {step === 0 && (
          <>
            <h2 className="card-title">Welcome</h2>
            <p className="card-sub">Tell us your name — we&apos;ll personalize your riyaz journey.</p>
            <div className="field">
              <label>Your name *</label>
              <input
                className="input"
                value={profile.name}
                onChange={(e) => update({ name: e.target.value.trim() })}
                placeholder="e.g. Madhu"
                autoFocus
              />
            </div>
            <button
              className="btn btn-primary btn-block"
              disabled={!profile.name.trim()}
              onClick={() => setStep(1)}
            >
              Continue
            </button>
          </>
        )}

        {step === 1 && (
          <>
            <h2 className="card-title">Your voice</h2>
            <p className="card-sub">We&apos;ll suggest a comfortable Sa (tonic) pitch for tanpura.</p>
            <div className="field">
              <label>Voice range</label>
              <div className="chip-group">
                {[
                  { id: "male", label: "Male voice" },
                  { id: "female", label: "Female voice" },
                ].map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    className={`chip ${profile.voiceType === v.id ? "selected" : ""}`}
                    onClick={() => update({ voiceType: v.id, saPitch: VOICE_SA_MAP[v.id] })}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <label>Sa pitch (tanpura)</label>
              <select
                className="select"
                value={profile.saPitch}
                onChange={(e) => update({ saPitch: Number(e.target.value) })}
              >
                {SA_PITCH_OPTIONS.map((o) => (
                  <option key={o.hz} value={o.hz}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button className="btn btn-ghost" onClick={() => setStep(0)}>
                Back
              </button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setStep(2)}>
                Continue
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="card-title">Your level & time</h2>
            <p className="card-sub">No physical class? We built a 15–20 min daily plan for you.</p>
            <div className="field">
              <label>Experience</label>
              <div className="chip-group" style={{ flexDirection: "column", alignItems: "stretch" }}>
                {EXPERIENCE_OPTIONS.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    className={`chip ${profile.experience === o.id ? "selected" : ""}`}
                    style={{ textAlign: "left" }}
                    onClick={() => update({ experience: o.id })}
                  >
                    {o.label} — <span style={{ opacity: 0.8 }}>{o.desc}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <label>Daily practice time</label>
              <div className="chip-group">
                {MINUTES_OPTIONS.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    className={`chip ${profile.dailyMinutes === o.id ? "selected" : ""}`}
                    onClick={() => update({ dailyMinutes: o.id })}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button className="btn btn-ghost" onClick={() => setStep(1)}>
                Back
              </button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setStep(3)}>
                Continue
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="card-title">Your goal</h2>
            <p className="card-sub">Everything stays on your device — no account, no cloud.</p>
            <div className="field">
              <div className="chip-group" style={{ flexDirection: "column", alignItems: "stretch" }}>
                {GOAL_OPTIONS.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    className={`chip ${profile.goal === o.id ? "selected" : ""}`}
                    style={{ textAlign: "left" }}
                    onClick={() => update({ goal: o.id })}
                  >
                    {o.label} — {o.desc}
                  </button>
                ))}
              </div>
            </div>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
              We only store: name, voice settings, progress & recordings locally on your phone/browser.
            </p>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button className="btn btn-ghost" onClick={() => setStep(2)}>
                Back
              </button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={finish}>
                Start learning →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
