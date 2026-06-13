"use client";

import { useState } from "react";
import { buildRiyazPlan, SCHEDULE_TEMPLATES } from "@/lib/riyaz/plan";
import { getRiyazTalaId } from "@/lib/talas/index.js";
import { markRiyazToday } from "@/lib/storage";
import { getStorageAdapter } from "@/lib/storageAdapter";
import RiyazBreathingChecklist from "@/components/RiyazBreathingChecklist";
import TalaPlayer from "@/components/TalaPlayer";
import AlankarPlayer from "@/components/AlankarPlayer";
import InfoTip from "@/components/ui/InfoTip";

const PRACTICE_TABS = [
  { id: "plan", label: "Today", icon: "🕯️", desc: "Daily plan" },
  { id: "alankar", label: "Alankar", icon: "🎼", desc: "300 patterns" },
  { id: "tala", label: "Tala", icon: "🥁", desc: "Rhythm clap" },
];

export default function PracticePanel({ profile, onStreakUpdate, onToast }) {
  const [tab, setTab] = useState("plan");

  const riyazPlan = buildRiyazPlan(profile);
  const scheduleKey =
    profile.experience === "returning"
      ? "advanced"
      : profile.experience === "some"
        ? "intermediate"
        : "beginner";
  const schedule = SCHEDULE_TEMPLATES[scheduleKey];

  const markComplete = () => {
    const s = markRiyazToday();
    getStorageAdapter().setStreak(s);
    onStreakUpdate?.(s);
    onToast?.(
      s.count > 1 ? `${s.count}-day streak! Keep riyazing.` : "Riyaz logged for today.",
      "streak"
    );
  };

  return (
    <div className="practice-panel">
      <div className="practice-tabs" role="tablist" aria-label="Practice tools">
        {PRACTICE_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`practice-tab ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            <span className="practice-tab-icon" aria-hidden="true">{t.icon}</span>
            <span className="practice-tab-label">{t.label}</span>
            <span className="practice-tab-desc">{t.desc}</span>
          </button>
        ))}
      </div>

      {tab === "plan" && (
        <div className="practice-plan-layout">
          <RiyazBreathingChecklist />

          <div className="card practice-plan-card">
            <div className="practice-plan-head">
              <div>
                <p className="practice-plan-kicker">Today&apos;s session</p>
                <h2 className="practice-plan-title">{riyazPlan.label}</h2>
                <div className="practice-plan-meta">
                  <span>{riyazPlan.steps.length} steps</span>
                  <span aria-hidden="true">·</span>
                  <span>{profile.dailyMinutes} min</span>
                </div>
              </div>
              <InfoTip label="Daily riyaz">
                Follow the steps in order. Shruti first, then sargam and alankars. Mark complete when done to keep your streak.
              </InfoTip>
            </div>

            <ol className="practice-steps">
              {riyazPlan.steps.map((item) => (
                <li key={item.step} className="practice-step">
                  <span className="practice-step-num">{item.step}</span>
                  <div className="practice-step-body">
                    <div className="practice-step-name">
                      {item.name}
                      <span className="practice-step-time">{item.time}</span>
                    </div>
                    <p className="practice-step-desc">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <button type="button" className="btn btn-primary btn-block practice-complete-btn" onClick={markComplete}>
              Mark today complete
            </button>
          </div>

          <aside className="card practice-schedule-card">
            <p className="practice-schedule-kicker">Reference</p>
            <h3 className="practice-schedule-title">{schedule.title}</h3>
            <ul className="practice-schedule-list">
              {schedule.blocks.map((block) => (
                <li key={block}>{block}</li>
              ))}
            </ul>
          </aside>
        </div>
      )}

      {tab === "alankar" && (
        <div className="card practice-tool-card">
          <div className="practice-tool-head">
            <div className="practice-tool-identity">
              <span className="practice-tool-icon" aria-hidden="true">🎼</span>
              <div>
                <h2 className="practice-tool-title">Alankar practice</h2>
                <p className="practice-tool-sub">
                  300 patterns · Sa {profile.saPitch} Hz
                </p>
              </div>
            </div>
            <InfoTip label="Alankars">
              300 patterns: 50 basic Bilawal, 100 thaat-specific, 150 raga-specific. Filter by level, thaat, or raga. Enable pitch check for ±8¢ shruti.
            </InfoTip>
          </div>
          <AlankarPlayer saPitch={profile.saPitch} />
        </div>
      )}

      {tab === "tala" && (
        <div className="card practice-tool-card">
          <div className="practice-tool-head">
            <div className="practice-tool-identity">
              <span className="practice-tool-icon" aria-hidden="true">🥁</span>
              <div>
                <h2 className="practice-tool-title">Tala practice</h2>
                <p className="practice-tool-sub">Clap along before sargam</p>
              </div>
            </div>
            <InfoTip label="Tala">
              Clap along before sargam. Beat ticks mark Sam (clap) and Khali (wave). Speak bols when available.
            </InfoTip>
          </div>
          <TalaPlayer defaultTalaId={getRiyazTalaId()} />
        </div>
      )}
    </div>
  );
}
