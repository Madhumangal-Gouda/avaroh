"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  PARTS,
  ALL_LESSONS,
  getChaptersByPart,
  partProgress,
  isPartUnlocked,
  migrateProgressKeys,
  isChapterComplete,
} from "@/lib/content";
import ChapterReader from "@/components/ChapterReader";
import { formatChapterContent } from "@/lib/content/formatChapterContent";
import { loadJSON, saveJSON, loadProgress, getStreak } from "@/lib/storage";
import { getStorageAdapter } from "@/lib/storageAdapter";
import {
  loadAuthSession,
  saveAuthSession,
  hasCompletedAuthGate,
  needsStorageModePicker,
} from "@/lib/auth/session";
import { completeRedirectSignIn } from "@/lib/auth/index";
import { loadSettings } from "@/lib/theme";
import { loadProfile, saveProfile, EXPERIENCE_OPTIONS } from "@/lib/profile";
import ImprovLab from "@/components/ImprovLab";
import TanpuraStudio from "@/components/TanpuraStudio";
import PitchLab from "@/components/PitchLab";
import PracticePanel from "@/components/PracticePanel";
import Onboarding from "@/components/Onboarding";
import WelcomeAuth from "@/components/WelcomeAuth";
import StorageModePicker from "@/components/StorageModePicker";
import AppShell from "@/components/AppShell";
import MusicGuide from "@/components/MusicGuide";
import RecordingsPanel from "@/components/RecordingsPanel";
import ProgressRing from "@/components/ui/ProgressRing";
import Toast from "@/components/ui/Toast";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProfileMenu from "@/components/ProfileMenu";
import AskMaddyChat from "@/components/AskMaddyChat";
import { getTanpuraEngine } from "@/lib/tanpura";

const STUDIO_TABS = [
  { id: "tanpura", label: "Tanpura", icon: "🎵", desc: "Drone & shruti" },
  { id: "pitch", label: "Pitch", icon: "🎯", desc: "Pitch trainer" },
  { id: "improv", label: "Improv", icon: "✨", desc: "Alap lab" },
  { id: "record", label: "Record", icon: "🎙️", desc: "Voice takes" },
];

export default function SangeetGuruApp() {
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState(null);
  const [screen, setScreen] = useState("home");
  const [currentPart, setCurrentPart] = useState(null);
  const [studioTab, setStudioTab] = useState("tanpura");
  const [currentLesson, setCurrentLesson] = useState(null);
  const [progress, setProgress] = useState({});
  const [streak, setStreak] = useState({ count: 0, lastDate: null });
  const [saPitch, setSaPitch] = useState(147);
  const [quizState, setQuizState] = useState({ idx: 0, selected: null, score: 0, done: false, answers: [] });
  const [maddyOpen, setMaddyOpen] = useState(false);
  const [tanpuraPlaying, setTanpuraPlaying] = useState(false);
  const [themePref, setThemePref] = useState("system");
  const [textSizePref, setTextSizePref] = useState("medium");
  const [toast, setToast] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [authSession, setAuthSession] = useState(null);

  const tanpuraStopRef = useRef(null);
  const pitchStopRef = useRef(null);

  useEffect(() => {
    const p = loadProfile();
    let auth = loadAuthSession();
    if (auth.authChoice === "pending" && p.onboardingComplete) {
      auth = saveAuthSession({
        authChoice: "skip",
        storageMode: "local",
        storageModeChosen: true,
      });
    }
    setAuthSession(auth);
    setProfile(p);
    setSaPitch(p.saPitch || 147);
    setProgress(loadProgress(migrateProgressKeys));
    setStreak(getStreak());
    setThemePref(loadSettings().theme || "system");
    setTextSizePref(loadSettings().textSize || "medium");
    completeRedirectSignIn().then((result) => {
      if (result?.user) setAuthSession(loadAuthSession());
    });
    setReady(true);
    return () => {
      getTanpuraEngine().stop();
      pitchStopRef.current?.();
    };
  }, []);

  const saveProgress = useCallback((chapterId, quizScore) => {
    setProgress((prev) => {
      const updated = { ...prev, [chapterId]: { completed: true, score: quizScore, date: Date.now() } };
      getStorageAdapter().setProgress(updated);
      return updated;
    });
  }, []);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
  }, []);

  const completedCount = ALL_LESSONS.filter((l) => isChapterComplete(l.id, progress)).length;
  const totalLessons = ALL_LESSONS.length;
  const xp = completedCount * 50 + Object.values(progress).reduce((a, p) => a + (p.score || 0) * 10, 0);

  const stopAllAudio = useCallback(() => {
    pitchStopRef.current?.();
  }, []);

  const stopTanpura = useCallback(() => {
    if (tanpuraStopRef.current) {
      tanpuraStopRef.current();
      return;
    }
    getTanpuraEngine().stop();
    setTanpuraPlaying(false);
  }, []);

  const formatLesson = formatChapterContent;

  if (!ready) return <div className="empty-state">Loading…</div>;

  if (!hasCompletedAuthGate()) {
    if (needsStorageModePicker()) {
      return (
        <StorageModePicker
          onComplete={() => {
            setAuthSession(loadAuthSession());
          }}
        />
      );
    }
    return (
      <WelcomeAuth
        onSkip={() => setAuthSession(loadAuthSession())}
        onSignedIn={() => setAuthSession(loadAuthSession())}
      />
    );
  }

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

  const authPhotoURL =
    authSession?.authChoice === "google" ? authSession?.user?.photoURL : undefined;

  const shell = (content) => (
    <>
      <AppShell
        screen={screen}
        setScreen={setScreen}
        profile={profile}
        authPhotoURL={authPhotoURL}
        xp={xp}
        streak={streak}
        tanpuraPlaying={tanpuraPlaying}
        onStopTanpura={stopTanpura}
        profileOpen={profileOpen}
        onProfileOpen={() => {
          setMaddyOpen(false);
          setProfileOpen((open) => !open);
        }}
        onNavigate={() => {
          stopAllAudio();
          setProfileOpen(false);
          setMaddyOpen(false);
        }}
      >
        {content}
      </AppShell>
      <ProfileMenu
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        profile={profile}
        setProfile={setProfile}
        saPitch={saPitch}
        setSaPitch={setSaPitch}
        themePref={themePref}
        setThemePref={setThemePref}
        textSizePref={textSizePref}
        setTextSizePref={setTextSizePref}
        authSession={authSession}
        setAuthSession={setAuthSession}
        completedCount={completedCount}
        xp={xp}
        streak={streak}
        progress={progress}
        onShowToast={showToast}
        onDataRefresh={({ profile: nextProfile, progress: nextProgress, streak: nextStreak }) => {
          setProfile(nextProfile);
          setProgress(nextProgress);
          setStreak(nextStreak);
        }}
      />
      <Toast message={toast?.message} type={toast?.type} onDismiss={() => setToast(null)} />
      {tanpuraPlaying && !(screen === "studio" && studioTab === "tanpura") && (
        <div className="tanpura-mini-bar" role="status" aria-live="polite">
          <span className="tanpura-mini-bar-live">● Tanpura live</span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={stopTanpura}
            aria-label="Stop tanpura drone"
          >
            Stop
          </button>
        </div>
      )}
      <AskMaddyChat
        open={maddyOpen}
        onToggle={() => setMaddyOpen((o) => !o)}
        context={screen === "lesson" && currentLesson ? currentLesson.title : undefined}
      />
    </>
  );

  // ── HOME (13 parts) ──
  if (screen === "home") {
    const experienceLabel =
      EXPERIENCE_OPTIONS.find((e) => e.id === profile.experience)?.label || "Beginner";
    const overallPct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;

    return shell(
      <div className="home-dashboard">
        <header className="home-hero">
          <p className="home-hero-kicker">Your riyaz journey</p>
          <h1 className="home-hero-title">Your path</h1>
          <div className="home-hero-chips">
            <span className="home-chip">{profile.dailyMinutes} min daily</span>
            <span className="home-chip">{experienceLabel}</span>
          </div>
        </header>

        <div className="home-stats">
          <div className="home-stat">
            <span className="home-stat-icon" aria-hidden="true">📖</span>
            <div className="home-stat-value">{completedCount}</div>
            <div className="home-stat-label">Chapters</div>
          </div>
          <div className="home-stat">
            <span className="home-stat-icon" aria-hidden="true">✦</span>
            <div className="home-stat-value">{xp}</div>
            <div className="home-stat-label">XP</div>
          </div>
          <div className={`home-stat ${streak.count > 0 ? "home-stat-streak" : ""}`}>
            <span className="home-stat-icon" aria-hidden="true">{streak.count > 0 ? "🔥" : "🕯️"}</span>
            <div className="home-stat-value">{streak.count}</div>
            <div className="home-stat-label">Streak</div>
          </div>
        </div>

        <div className="home-progress-card">
          <div className="home-progress-head">
            <ProgressRing
              pct={overallPct}
              size={76}
              stroke={4}
              label={`${overallPct}% of curriculum complete`}
            />
            <div className="home-progress-copy">
              <span className="section-label">Overall progress</span>
              <p className="home-progress-title">
                {completedCount}
                <span className="home-progress-of"> / {totalLessons}</span>
              </p>
              <p className="home-progress-sub">chapters complete · {overallPct}%</p>
            </div>
          </div>
          <div className="progress-track home-progress-bar">
            <div className="progress-fill" style={{ width: `${overallPct}%` }} />
          </div>
        </div>

        <section className="home-parts" aria-labelledby="home-parts-heading">
          <div className="home-parts-intro">
            <h2 id="home-parts-heading" className="home-parts-heading">Curriculum</h2>
            <p className="home-parts-sub">{PARTS.length} parts · tap a part to continue</p>
          </div>
          <div className="home-parts-list">
            {PARTS.map((part) => {
              const pp = partProgress(part.id, progress);
              const unlocked = isPartUnlocked(part.number, progress);
              const hasContent = pp.total > 0;
              return (
                <div
                  key={part.id}
                  className={`part-card home-part-card ${!unlocked ? "locked" : ""} ${!hasContent ? "part-empty" : ""}`}
                  style={{ "--part-color": part.color }}
                  onClick={() => {
                    if (!unlocked || !hasContent) return;
                    setCurrentPart(part);
                    setScreen("part");
                  }}
                >
                  {hasContent ? (
                    <ProgressRing pct={pp.pct} color={part.color} size={48} label={`Part ${part.number} ${pp.pct}%`} />
                  ) : (
                    <span className="level-icon home-part-icon">{part.icon}</span>
                  )}
                  <div className="part-card-body">
                    <h3 className="level-name">Part {part.number} · {part.name}</h3>
                    <p className="level-sub">
                      {part.subtitle}
                      {hasContent ? ` · ${pp.done}/${pp.total}` : " · Coming soon"}
                    </p>
                  </div>
                  <div className="part-card-meta">
                    {!unlocked && hasContent && <span className="tag tag-muted">🔒 60%</span>}
                    {unlocked && hasContent && pp.pct === 100 && <span className="tag">Complete</span>}
                    {unlocked && hasContent && pp.pct > 0 && pp.pct < 100 && (
                      <span className="tag tag-muted">{pp.pct}%</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // ── PART (chapter list) ──
  if (screen === "part" && currentPart) {
    const chapters = getChaptersByPart(currentPart.id);
    const pp = partProgress(currentPart.id, progress);
    return shell(
      <>
        <Breadcrumb
          items={[
            { label: "All parts", action: () => { setCurrentPart(null); setScreen("home"); } },
            { label: `Part ${currentPart.number}` },
          ]}
        />
        <div className="page-header">
          <span className="tag" style={{ borderColor: currentPart.color, color: currentPart.color }}>
            {currentPart.icon} Part {currentPart.number}
          </span>
          <h1 className="page-title">{currentPart.name}</h1>
          <p className="page-desc">{currentPart.desc} · {pp.done}/{pp.total} complete</p>
          <div className="progress-track" style={{ marginTop: "0.75rem", maxWidth: "280px" }}>
            <div className="progress-fill" style={{ width: `${pp.pct}%`, background: currentPart.color }} />
          </div>
        </div>
        <div className="lesson-grid">
          {chapters.map((lesson) => {
            const done = isChapterComplete(lesson.id, progress);
            return (
              <div
                key={lesson.id}
                className={`lesson-card ${done ? "done" : ""}`}
                style={{ "--part-color": currentPart.color }}
                onClick={() => { setCurrentLesson(lesson); setScreen("lesson"); }}
              >
                <div className="lesson-icon">{lesson.icon}</div>
                <div className="lesson-name">{lesson.title}</div>
                <div className="lesson-meta">{lesson.duration} · {lesson.quiz.length} Q</div>
              </div>
            );
          })}
        </div>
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
          <p className="page-desc">Plan · alankars · tala — your structured practice session</p>
        </div>
        <PracticePanel
          profile={profile}
          onStreakUpdate={setStreak}
          onToast={showToast}
        />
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
        <div className="studio-tabs" role="tablist" aria-label="Studio tools">
          {STUDIO_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={studioTab === tab.id}
              className={`studio-tab ${studioTab === tab.id ? "active" : ""}`}
              onClick={() => setStudioTab(tab.id)}
            >
              <span className="studio-tab-icon" aria-hidden="true">{tab.icon}</span>
              <span className="studio-tab-label">{tab.label}</span>
              <span className="studio-tab-desc">{tab.desc}</span>
            </button>
          ))}
        </div>
        <div className={studioTab === "tanpura" ? undefined : "studio-panel-hidden"} aria-hidden={studioTab !== "tanpura"}>
          <TanpuraStudio
            profile={profile}
            saPitch={saPitch}
            setSaPitch={setSaPitch}
            onPlayingChange={setTanpuraPlaying}
            stopRef={tanpuraStopRef}
          />
        </div>
        {studioTab === "pitch" && (
          <PitchLab saPitch={saPitch} stopRef={pitchStopRef} />
        )}
        {studioTab === "improv" && (
          <ImprovLab mode="alap" />
        )}
        {studioTab === "record" && <RecordingsPanel />}
      </>
    );
  }

  // ── LESSON ──
  if (screen === "lesson" && currentLesson) {
    const part = PARTS.find((p) => p.id === currentLesson.partId);
    const sections = currentLesson.sections || [{ id: "main", title: "Lesson", content: currentLesson.content }];
    return shell(
      <>
        <Breadcrumb
          items={[
            { label: "Learn", action: () => { setCurrentPart(null); setScreen("home"); } },
            ...(currentPart ? [{ label: `Part ${currentPart.number}`, action: () => setScreen("part") }] : []),
            { label: currentLesson.title },
          ]}
        />
        <header className="chapter-header">
          <div className="chapter-header-top">
            <span className="tag" style={part?.color ? { borderColor: part.color, color: part.color } : undefined}>
              Part {part?.number ?? currentLesson.level} · {currentLesson.duration}
            </span>
            <button
              type="button"
              className="lesson-quiz-btn"
              onClick={() => { setQuizState({ idx: 0, selected: null, score: 0, done: false, answers: [] }); setScreen("quiz"); }}
              aria-label={`Take quiz — ${currentLesson.quiz.length} questions`}
            >
              <span className="lesson-quiz-btn-icon" aria-hidden="true">✓</span>
              <span>Take quiz</span>
            </button>
          </div>
          <h1 className="chapter-title">{currentLesson.title}</h1>
          <p className="chapter-meta">{part?.name} · {currentLesson.quiz.length} quiz questions</p>
        </header>
        <ChapterReader sections={sections} formatContent={formatLesson} partColor={part?.color} />
      </>
    );
  }

  // ── QUIZ ──
  if (screen === "quiz" && currentLesson) {
    if (quizState.done) {
      const pct = Math.round((quizState.score / currentLesson.quiz.length) * 100);
      const passed = pct >= 60;
      return shell(
        <div className="quiz-result card">
          <div className="quiz-result-icon">{pct === 100 ? "🏆" : passed ? "✓" : "📚"}</div>
          <p className="quiz-result-score">{pct}%</p>
          <p className="page-desc">{quizState.score}/{currentLesson.quiz.length} correct · {passed ? "Passed" : "Review and retry"}</p>
          <div className="quiz-result-actions">
            <button className="btn btn-primary" onClick={() => setScreen("lesson")}>Review chapter</button>
            <button className="btn btn-secondary" onClick={() => setScreen(currentPart ? "part" : "home")}>Continue learning</button>
          </div>
        </div>
      );
    }
    const q = currentLesson.quiz[quizState.idx];
    return shell(
      <>
        <Breadcrumb
          items={[
            { label: currentLesson.title, action: () => setScreen("lesson") },
            { label: "Quiz" },
          ]}
        />
        <div className="quiz-progress" aria-hidden="true">
          {currentLesson.quiz.map((_, i) => (
            <span
              key={i}
              className={`quiz-progress-dot ${i < quizState.idx ? "done" : ""} ${i === quizState.idx ? "current" : ""}`}
            />
          ))}
        </div>
        <p className="section-label">Question {quizState.idx + 1} of {currentLesson.quiz.length}</p>
        <div className="card">
          <p style={{ fontWeight: 500, marginBottom: "1rem", lineHeight: 1.5 }}>{q.q}</p>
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
            if (nextIdx >= currentLesson.quiz.length) {
              const finalPct = Math.round((newScore / currentLesson.quiz.length) * 100);
              const passed = finalPct >= 60;
              if (passed && !isChapterComplete(currentLesson.id, progress)) {
                saveProgress(currentLesson.id, newScore);
                showToast("Chapter complete! +50 XP", "success");
              }
              setQuizState((st) => ({ ...st, score: newScore, done: true, answers: newAnswers }));
            } else {
              setQuizState((st) => ({ ...st, idx: nextIdx, selected: null, score: newScore, answers: newAnswers }));
            }
          }}>{quizState.idx + 1 < currentLesson.quiz.length ? "Next question" : "See results"}</button>
        )}
      </>
    );
  }

  return shell(<div className="empty-state">Page not found</div>);
}
