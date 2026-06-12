"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { LEVELS, ALL_LESSONS } from "@/lib/lessons";
import {
  detectPitch,
  freqToSwara,
  getTargetInfo,
  centsFromTarget,
  smoothFreq,
  medianFreq,
  pitchFeedback as getPitchFeedback,
  TARGET_NOTES,
  SA_PITCH_OPTIONS,
} from "@/lib/pitch";
import { askGuruOffline } from "@/lib/guruFaq";
import { loadJSON, saveJSON, markRiyazToday, getStreak } from "@/lib/storage";
import { loadProfile, saveProfile, EXPERIENCE_OPTIONS, GOAL_OPTIONS } from "@/lib/profile";
import { createTanpuraEngine } from "@/lib/tanpura";
import Onboarding from "@/components/Onboarding";
import AppShell from "@/components/AppShell";
import MusicGuide from "@/components/MusicGuide";
import RecordingsPanel from "@/components/RecordingsPanel";

const RIYAZ_PLAN = [
  { step: 1, name: "Tanpura + Shruti", time: "4 min", desc: "Start tanpura. Hum Sa and match pitch." },
  { step: 2, name: "Sargam", time: "5 min", desc: "Slow Sa Re Ga Ma Pa Dha Ni Sā." },
  { step: 3, name: "Alankar or Raga", time: "5 min", desc: "One pattern from lessons or Music Guide." },
  { step: 4, name: "Record & Review", time: "3 min", desc: "Studio → Record tab. Listen once." },
  { step: 5, name: "Shravan", time: "3 min", desc: "Guide → pick a reference song. Listen deeply." },
];

const TEENTAAL = [
  { beat: 1, type: "clap" }, { beat: 2, type: "count" }, { beat: 3, type: "count" }, { beat: 4, type: "count" },
  { beat: 5, type: "clap" }, { beat: 6, type: "count" }, { beat: 7, type: "count" }, { beat: 8, type: "count" },
  { beat: 9, type: "khali" }, { beat: 10, type: "count" }, { beat: 11, type: "count" }, { beat: 12, type: "count" },
  { beat: 13, type: "clap" }, { beat: 14, type: "count" }, { beat: 15, type: "count" }, { beat: 16, type: "count" },
];

export default function SangeetGuruApp() {
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState(null);
  const [screen, setScreen] = useState("home");
  const [studioTab, setStudioTab] = useState("tanpura");
  const [currentLesson, setCurrentLesson] = useState(null);
  const [progress, setProgress] = useState({});
  const [streak, setStreak] = useState({ count: 0, lastDate: null });
  const [saPitch, setSaPitch] = useState(147);
  const [quizState, setQuizState] = useState({ idx: 0, selected: null, score: 0, done: false, answers: [] });
  const [guruAnswer, setGuruAnswer] = useState("");
  const [guruQuestion, setGuruQuestion] = useState("");
  const [pitchActive, setPitchActive] = useState(false);
  const [pitchData, setPitchData] = useState(null);
  const [targetIndex, setTargetIndex] = useState(0);
  const [pitchFeedback, setPitchFeedback] = useState("");
  const [pitchSuggestion, setPitchSuggestion] = useState("");
  const [pitchClarity, setPitchClarity] = useState(0);
  const [tanpuraVolume, setTanpuraVolume] = useState(0.85);
  const [tanpuraOn, setTanpuraOn] = useState(false);
  const [metronomeOn, setMetronomeOn] = useState(false);
  const [metroBeat, setMetroBeat] = useState(0);
  const [bpm, setBpm] = useState(60);

  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const micStreamRef = useRef(null);
  const rafRef = useRef(null);
  const pitchHistoryRef = useRef([]);
  const tanpuraRef = useRef(null);
  const metroRef = useRef(null);

  useEffect(() => {
    const p = loadProfile();
    setProfile(p);
    setSaPitch(p.saPitch || 147);
    setProgress(loadJSON("sg_progress", {}));
    setStreak(getStreak());
    const settings = loadJSON("sg_settings", { tanpuraVolume: 0.85 });
    setTanpuraVolume(settings.tanpuraVolume ?? 0.85);
    tanpuraRef.current = createTanpuraEngine();
    setReady(true);
    return () => {
      tanpuraRef.current?.stop();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      micStreamRef.current?.getTracks().forEach((t) => t.stop());
      audioCtxRef.current?.close();
      if (metroRef.current) clearInterval(metroRef.current);
    };
  }, []);

  const saveProgress = useCallback((lessonId, quizScore) => {
    setProgress((prev) => {
      const updated = { ...prev, [lessonId]: { completed: true, score: quizScore, date: Date.now() } };
      saveJSON("sg_progress", updated);
      return updated;
    });
  }, []);

  const completedCount = Object.keys(progress).length;
  const totalLessons = ALL_LESSONS.length;
  const xp = completedCount * 50 + Object.values(progress).reduce((a, p) => a + (p.score || 0) * 10, 0);

  const levelLessons = (lvl) => ALL_LESSONS.filter((l) => l.level === lvl);
  const levelProgress = (lvl) => {
    const ls = levelLessons(lvl);
    const done = ls.filter((l) => progress[l.id]).length;
    return { done, total: ls.length, pct: Math.round((done / ls.length) * 100) };
  };

  const stopPitch = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    micStreamRef.current?.getTracks().forEach((t) => t.stop());
    audioCtxRef.current?.close();
    audioCtxRef.current = null;
    setPitchActive(false);
    setPitchData(null);
  }, []);

  const startPitch = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      micStreamRef.current = stream;
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      await ctx.resume();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const highpass = ctx.createBiquadFilter();
      highpass.type = "highpass";
      highpass.frequency.value = 75;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 8192;
      analyser.smoothingTimeConstant = 0.85;
      source.connect(highpass);
      highpass.connect(analyser);
      pitchHistoryRef.current = [];
      setPitchActive(true);
      setPitchData(null);
      const buf = new Float32Array(analyser.fftSize);
      const detect = () => {
        if (!audioCtxRef.current) return;
        analyser.getFloatTimeDomainData(buf);
        const { freq, clarity } = detectPitch(buf, ctx.sampleRate);
        setPitchClarity(Math.round(clarity * 100));
        if (freq > 0 && clarity > 0.35) {
          pitchHistoryRef.current = smoothFreq(pitchHistoryRef.current, freq, clarity);
          const stableFreq = medianFreq(pitchHistoryRef.current);
          if (stableFreq > 0) {
            const swara = freqToSwara(stableFreq, saPitch);
            const target = getTargetInfo(targetIndex, saPitch);
            const centsToTarget = centsFromTarget(stableFreq, target.idealFreq);
            const fb = getPitchFeedback(centsToTarget, target.swar);
            setPitchData({ ...swara, centsToTarget, targetSwar: target.swar, targetHz: Math.round(target.idealFreq) });
            setPitchFeedback(fb.title);
            setPitchSuggestion(fb.tip);
          }
        }
        rafRef.current = requestAnimationFrame(detect);
      };
      detect();
    } catch {
      alert("Allow microphone access for Pitch Lab.");
    }
  }, [saPitch, targetIndex]);

  const toggleTanpura = useCallback(async () => {
    if (tanpuraOn) {
      tanpuraRef.current?.stop();
      setTanpuraOn(false);
    } else {
      await tanpuraRef.current?.start(saPitch, tanpuraVolume);
      setTanpuraOn(true);
    }
  }, [tanpuraOn, saPitch, tanpuraVolume]);

  const stopMetronome = useCallback(() => {
    if (metroRef.current) clearInterval(metroRef.current);
    metroRef.current = null;
    setMetronomeOn(false);
    setMetroBeat(0);
  }, []);

  const toggleMetronome = useCallback(() => {
    if (metronomeOn) { stopMetronome(); return; }
    setMetronomeOn(true);
    let beat = 0;
    metroRef.current = setInterval(() => {
      beat = (beat % 16) + 1;
      setMetroBeat(beat);
    }, (60 / bpm) * 1000);
  }, [metronomeOn, bpm, stopMetronome]);

  const stopAllAudio = useCallback(() => {
    stopPitch();
    tanpuraRef.current?.stop();
    setTanpuraOn(false);
    stopMetronome();
  }, [stopPitch, stopMetronome]);

  const askGuru = (q) => {
    if (!q?.trim()) return;
    setGuruAnswer(askGuruOffline(q));
  };

  const formatLesson = (content) =>
    content.split("\n").map((line, i) => {
      if (line.startsWith("**") && line.endsWith("**"))
        return <div key={i} className="heading">{line.replace(/\*\*/g, "")}</div>;
      if (line.startsWith("•")) return <div key={i} className="bullet">◦ {line.slice(1).trim()}</div>;
      if (line === "") return <div key={i} style={{ height: "0.4rem" }} />;
      if (line.startsWith("|")) return <div key={i} className="line" style={{ fontFamily: "monospace", fontSize: "0.78rem" }}>{line}</div>;
      return (
        <div key={i} className="line lesson-body" dangerouslySetInnerHTML={{
          __html: line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
        }} />
      );
    });

  if (!ready) return <div className="empty-state">Loading…</div>;

  if (!profile?.onboardingComplete) {
    return (
      <Onboarding
        onComplete={(p) => {
          setProfile(p);
          setSaPitch(p.saPitch);
        }}
      />
    );
  }

  const shell = (content) => (
    <AppShell screen={screen} setScreen={setScreen} profile={profile} xp={xp} streak={streak} onNavigate={stopAllAudio}>
      {content}
    </AppShell>
  );

  // ── HOME ──
  if (screen === "home") {
    return shell(
      <>
        <div className="page-header">
          <h1 className="page-title">Your path</h1>
          <p className="page-desc">
            {profile.dailyMinutes} min daily riyaz · {EXPERIENCE_OPTIONS.find((e) => e.id === profile.experience)?.label || "Beginner"}
          </p>
        </div>
        <div className="card card-accent">
          <div className="section-label">Progress</div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem", fontSize: "0.88rem" }}>
            <span>{completedCount} of {totalLessons} lessons</span>
            <span style={{ color: "var(--gold)" }}>{xp} XP</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(completedCount / totalLessons) * 100}%` }} />
          </div>
        </div>
        {LEVELS.map((lv) => {
          const lp = levelProgress(lv.id);
          const isUnlocked = lv.id === 1 || levelProgress(lv.id - 1).pct >= 60;
          return (
            <div key={lv.id}>
              <div className="level-header">
                <span className="level-icon">{lv.icon}</span>
                <div style={{ flex: 1 }}>
                  <h2 className="level-name">{lv.name}</h2>
                  <p className="level-sub">{lv.subtitle} · {lp.done}/{lp.total}</p>
                </div>
                {!isUnlocked && <span className="tag tag-muted">🔒 60%</span>}
                {isUnlocked && lp.pct === 100 && <span className="tag">Complete</span>}
              </div>
              <div className="lesson-grid">
                {levelLessons(lv.id).map((lesson) => {
                  const done = !!progress[lesson.id];
                  return (
                    <div
                      key={lesson.id}
                      className={`lesson-card ${done ? "done" : ""} ${!isUnlocked ? "locked" : ""}`}
                      onClick={() => isUnlocked && (setCurrentLesson(lesson), setScreen("lesson"))}
                    >
                      <div className="lesson-icon">{lesson.icon}{done ? " ✓" : ""}</div>
                      <div className="lesson-name">{lesson.title}</div>
                      <div className="lesson-meta">{lesson.duration} · {lesson.quiz.length} Q</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </>
    );
  }

  // ── GUIDE ──
  if (screen === "guide") return shell(<MusicGuide />);

  // ── RIYAZ ──
  if (screen === "riyaz") {
    return shell(
      <>
        <div className="page-header">
          <h1 className="page-title">Daily riyaz</h1>
          <p className="page-desc">20 minutes when you can · ~14 min on busy days (steps 1–3).</p>
        </div>
        <div className="card card-gold">
          {RIYAZ_PLAN.map((item) => (
            <div key={item.step} className="riyaz-step">
              <span className="step-num">{item.step}</span>
              <div>
                <div style={{ fontWeight: 500 }}>{item.name} <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>({item.time})</span></div>
                <div style={{ fontSize: "0.82rem", color: "var(--text-soft)" }}>{item.desc}</div>
              </div>
            </div>
          ))}
          <button className="btn btn-primary btn-block" style={{ marginTop: "1rem" }} onClick={() => setStreak(markRiyazToday())}>
            Mark today complete
          </button>
        </div>
        <div className="card">
          <h2 className="card-title">Teentaal · 16 beats</h2>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.75rem" }}>
            <span className="section-label" style={{ margin: 0 }}>BPM {bpm}</span>
            <input type="range" min={40} max={120} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} style={{ flex: 1 }} />
          </div>
          <div className="beat-grid">
            {TEENTAAL.map((b) => (
              <div key={b.beat} className={`beat-dot ${metroBeat === b.beat ? "active" : ""} ${metroBeat === b.beat ? b.type : ""}`}>{b.beat}</div>
            ))}
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", margin: "0 0 0.75rem" }}>Clap: 1, 5, 13 · Wave: 9</p>
          <button className={`btn ${metronomeOn ? "btn-secondary" : "btn-primary"}`} onClick={toggleMetronome}>
            {metronomeOn ? "Stop" : "Start"} Teentaal
          </button>
        </div>
      </>
    );
  }

  // ── STUDIO ──
  if (screen === "studio") {
    return shell(
      <>
        <div className="page-header">
          <h1 className="page-title">Studio</h1>
          <p className="page-desc">Tanpura, pitch trainer, and voice recordings.</p>
        </div>
        <div className="studio-tabs">
          {["tanpura", "pitch", "record"].map((t) => (
            <button key={t} type="button" className={`studio-tab ${studioTab === t ? "active" : ""}`} onClick={() => { if (t !== "pitch") stopPitch(); setStudioTab(t); }}>
              {t === "tanpura" ? "Tanpura" : t === "pitch" ? "Pitch" : "Record"}
            </button>
          ))}
        </div>
        {studioTab === "tanpura" && (
          <div className="card" style={{ textAlign: "center" }}>
            <h2 className="card-title">Tanpura drone</h2>
            <p className="card-sub">Pa — Sa — Sa — Sā · jawari resonance</p>
            <select className="select" value={saPitch} onChange={async (e) => {
              const hz = Number(e.target.value);
              setSaPitch(hz);
              saveProfile({ ...profile, saPitch: hz });
              if (tanpuraOn) await tanpuraRef.current?.restart(hz, tanpuraVolume);
            }} style={{ marginBottom: "0.75rem" }}>
              {SA_PITCH_OPTIONS.map((o) => <option key={o.hz} value={o.hz}>{o.label}</option>)}
            </select>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
              Sa {saPitch} Hz · Pa {Math.round(saPitch * 0.75)} Hz
            </p>
            <input type="range" min={0.3} max={1} step={0.05} value={tanpuraVolume} onChange={(e) => {
              const v = Number(e.target.value);
              setTanpuraVolume(v);
              tanpuraRef.current?.setVolume(v);
            }} style={{ width: "100%", marginBottom: "1rem" }} />
            <button className={`btn btn-block ${tanpuraOn ? "btn-secondary" : "btn-primary"}`} onClick={toggleTanpura}>
              {tanpuraOn ? "Stop tanpura" : "Start tanpura"}
            </button>
          </div>
        )}
        {studioTab === "pitch" && (
          <>
            <div className="card">
              <div className="section-label">Your Sa · {saPitch} Hz</div>
              <select className="select" value={targetIndex} onChange={(e) => setTargetIndex(Number(e.target.value))} style={{ marginBottom: "1rem" }}>
                {TARGET_NOTES.map((n, i) => (
                  <option key={n.label} value={i}>{n.label} — {Math.round(saPitch * Math.pow(2, n.semitones / 12))} Hz</option>
                ))}
              </select>
              <div style={{ textAlign: "center" }}>
                {!pitchActive ? (
                  <button className="btn btn-primary" onClick={startPitch}>Start pitch lab</button>
                ) : (
                  <button className="btn btn-secondary" onClick={stopPitch}>Stop</button>
                )}
              </div>
              {pitchActive && !pitchData && <p className="empty-state">Listening… signal {pitchClarity}%</p>}
              {pitchData && (
                <div className="pitch-display" style={{ marginTop: "1rem" }}>
                  <div className="section-label">Target: {pitchData.targetSwar}</div>
                  <div className="pitch-swar" style={{ color: Math.abs(pitchData.centsToTarget) <= 8 ? "var(--gold)" : "var(--saffron)" }}>{pitchData.swar}</div>
                  <p style={{ color: "var(--text-soft)", fontSize: "0.85rem", margin: 0 }}>{pitchData.saptak} · {pitchData.freq} Hz</p>
                  <div className="pitch-meter">
                    <div className="pitch-meter-center" />
                    <div className="pitch-meter-fill" style={{
                      width: `${Math.min(Math.abs(pitchData.centsToTarget) * 2, 100)}%`,
                      left: pitchData.centsToTarget > 0 ? "50%" : `${50 - Math.min(Math.abs(pitchData.centsToTarget) * 2, 50)}%`,
                      background: Math.abs(pitchData.centsToTarget) <= 8 ? "var(--success)" : "var(--saffron)",
                    }} />
                  </div>
                  <p style={{ color: "var(--gold)", fontSize: "0.88rem" }}>{pitchData.centsToTarget > 0 ? "+" : ""}{pitchData.centsToTarget} cents</p>
                  <p style={{ fontSize: "0.88rem", marginTop: "0.5rem" }}>{pitchFeedback}</p>
                  <p style={{ fontSize: "0.82rem", color: "var(--text-soft)" }}>{pitchSuggestion}</p>
                </div>
              )}
            </div>
            <div className="card">
              <h3 className="card-title" style={{ fontSize: "1rem" }}>Ask guru</h3>
              <textarea className="textarea" rows={3} value={guruQuestion} onChange={(e) => setGuruQuestion(e.target.value)} placeholder="Pitch or riyaz question…" />
              <button className="btn btn-primary btn-block" style={{ marginTop: "0.5rem" }} onClick={() => askGuru(guruQuestion)}>Ask</button>
              {guruAnswer && <p style={{ marginTop: "0.75rem", fontSize: "0.88rem", color: "var(--text-soft)", whiteSpace: "pre-line" }}>{guruAnswer}</p>}
            </div>
          </>
        )}
        {studioTab === "record" && <RecordingsPanel />}
      </>
    );
  }

  // ── PROFILE ──
  if (screen === "profile") {
    return shell(
      <>
        <div className="page-header">
          <h1 className="page-title">Profile</h1>
          <p className="page-desc">Stored locally on your device only.</p>
        </div>
        <div className="card">
          <div className="field">
            <label>Name</label>
            <input className="input" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          </div>
          <div className="field">
            <label>Sa pitch</label>
            <select className="select" value={saPitch} onChange={(e) => {
              const hz = Number(e.target.value);
              setSaPitch(hz);
              setProfile({ ...profile, saPitch: hz });
            }}>
              {SA_PITCH_OPTIONS.map((o) => <option key={o.hz} value={o.hz}>{o.label}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Daily practice</label>
            <div className="chip-group">
              {[15, 20, 30].map((m) => (
                <button key={m} type="button" className={`chip ${profile.dailyMinutes === m ? "selected" : ""}`} onClick={() => setProfile({ ...profile, dailyMinutes: m })}>
                  {m} min
                </button>
              ))}
            </div>
          </div>
          <p style={{ fontSize: "0.82rem", color: "var(--text-soft)" }}>
            Goal: {GOAL_OPTIONS.find((g) => g.id === profile.goal)?.label}
          </p>
          <button className="btn btn-primary btn-block" style={{ marginTop: "1rem" }} onClick={() => saveProfile(profile)}>
            Save profile
          </button>
        </div>
        <div className="card">
          <div className="section-label">Stats</div>
          <p style={{ margin: "0.25rem 0", fontSize: "0.88rem" }}>{completedCount} lessons · {xp} XP · {streak.count} day streak</p>
        </div>
      </>
    );
  }

  // ── LESSON ──
  if (screen === "lesson" && currentLesson) {
    return shell(
      <>
        <button type="button" className="btn btn-ghost btn-sm" style={{ marginBottom: "1rem" }} onClick={() => setScreen("home")}>← Back to lessons</button>
        <span className="tag" style={{ marginBottom: "0.75rem" }}>Level {currentLesson.level} · {currentLesson.duration}</span>
        <div className="card lesson-body">{formatLesson(currentLesson.content)}</div>
        <div className="card">
          <input className="input" value={guruQuestion} onChange={(e) => setGuruQuestion(e.target.value)} placeholder="Ask about this lesson…" onKeyDown={(e) => e.key === "Enter" && askGuru(guruQuestion)} />
          {guruAnswer && <p style={{ marginTop: "0.5rem", fontSize: "0.85rem", color: "var(--text-soft)" }}>{guruAnswer}</p>}
        </div>
        <button className="btn btn-primary btn-block" onClick={() => { setQuizState({ idx: 0, selected: null, score: 0, done: false, answers: [] }); setScreen("quiz"); }}>
          Take quiz
        </button>
      </>
    );
  }

  // ── QUIZ ──
  if (screen === "quiz" && currentLesson) {
    if (quizState.done) {
      const pct = Math.round((quizState.score / currentLesson.quiz.length) * 100);
      const passed = pct >= 60;
      if (passed && !progress[currentLesson.id]) saveProgress(currentLesson.id, quizState.score);
      return shell(
        <div style={{ textAlign: "center", padding: "2rem 0" }}>
          <div style={{ fontSize: "3rem" }}>{pct === 100 ? "🏆" : passed ? "✓" : "📚"}</div>
          <h2 className="page-title">{pct}%</h2>
          <p className="page-desc">{quizState.score}/{currentLesson.quiz.length} correct</p>
          <button className="btn btn-primary" style={{ marginTop: "1rem" }} onClick={() => setScreen("home")}>Continue</button>
        </div>
      );
    }
    const q = currentLesson.quiz[quizState.idx];
    return shell(
      <>
        <p className="section-label">Question {quizState.idx + 1} of {currentLesson.quiz.length}</p>
        <div className="card">
          <p style={{ fontWeight: 500, marginBottom: "1rem" }}>{q.q}</p>
          {q.options.map((opt, i) => (
            <div
              key={i}
              className={`quiz-option ${quizState.selected !== null ? "disabled" : ""} ${quizState.selected !== null && i === q.correct ? "correct" : ""} ${quizState.selected === i && i !== q.correct ? "wrong" : ""}`}
              onClick={() => quizState.selected === null && setQuizState((st) => ({ ...st, selected: i }))}
            >{opt}</div>
          ))}
        </div>
        {quizState.selected !== null && (
          <button className="btn btn-primary btn-block" onClick={() => {
            const correct = quizState.selected === q.correct;
            const newAnswers = [...quizState.answers, quizState.selected];
            const newScore = quizState.score + (correct ? 1 : 0);
            const nextIdx = quizState.idx + 1;
            if (nextIdx >= currentLesson.quiz.length) setQuizState((st) => ({ ...st, score: newScore, done: true, answers: newAnswers }));
            else setQuizState((st) => ({ ...st, idx: nextIdx, selected: null, score: newScore, answers: newAnswers }));
          }}>{quizState.idx + 1 < currentLesson.quiz.length ? "Next" : "Results"}</button>
        )}
      </>
    );
  }

  return shell(<div className="empty-state">Page not found</div>);
}
