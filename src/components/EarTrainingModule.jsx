"use client";

import { useCallback, useState } from "react";
import { loadProfile } from "@/lib/profile";
import {
  EAR_LEVELS,
  generateQuestion,
  playSwara,
  loadEarScores,
  recordEarAnswer,
  getLevelAccuracy,
} from "@/lib/earTraining/index.js";

export default function EarTrainingModule() {
  const saHz = loadProfile().saPitch || 147;
  const [levelId, setLevelId] = useState(1);
  const [question, setQuestion] = useState(null);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [scores, setScores] = useState(() => loadEarScores());

  const newQuestion = useCallback(() => {
    setSelected(null);
    setFeedback("");
    const q = generateQuestion(levelId);
    setQuestion(q);
    if (q?.type === "swara" && q.semitones?.[0] !== undefined) {
      setTimeout(() => playSwara(q.semitones[0], saHz), 250);
    }
  }, [levelId, saHz]);

  const playCurrent = () => {
    if (!question) return;
    if (question.type === "swara" && question.semitones?.[0] !== undefined) {
      playSwara(question.semitones[0], saHz);
    }
  };

  const pick = (index) => {
    if (selected !== null || !question) return;
    setSelected(index);
    const correct = index === question.correct;
    const updated = recordEarAnswer(levelId, correct);
    setScores(updated);
    setFeedback(
      correct
        ? `✓ Correct${levelId < 3 ? " — match this swara in Pitch Lab" : ""}`
        : `✗ Answer: ${question.options[question.correct]}`
    );
  };

  const level = EAR_LEVELS.find((l) => l.id === levelId);
  const lvScore = scores.levels[levelId];

  return (
    <figure className="illustration ear-training">
      <figcaption className="illustration-caption">Ear training — identify swaras and raga clues</figcaption>

      <div className="chip-group" style={{ marginBottom: "0.75rem", justifyContent: "center" }}>
        {EAR_LEVELS.map((l) => (
          <button
            key={l.id}
            type="button"
            className={`chip ${levelId === l.id ? "selected" : ""}`}
            onClick={() => {
              setLevelId(l.id);
              setQuestion(null);
              setSelected(null);
              setFeedback("");
            }}
          >
            {l.name}
          </button>
        ))}
      </div>

      <p style={{ fontSize: "0.82rem", color: "var(--text-soft)", textAlign: "center", marginBottom: "0.75rem" }}>
        {level?.desc} · Accuracy: {getLevelAccuracy(levelId)}% · Streak: {lvScore?.streak ?? 0} (best {lvScore?.bestStreak ?? 0})
      </p>

      {!question ? (
        <button type="button" className="btn btn-primary btn-block" onClick={newQuestion}>
          Start round
        </button>
      ) : (
        <>
          <div className="card" style={{ padding: "1rem", marginBottom: "0.75rem" }}>
            <p className="section-label">{question.type === "swara" ? "Identify swara" : "Raga hint"}</p>
            <p style={{ margin: "0.5rem 0" }}>{question.prompt}</p>
            {question.type === "swara" && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={playCurrent}>
                ▶ Play note again
              </button>
            )}
          </div>

          <div className="ear-options">
            {question.options.map((opt, i) => (
              <button
                key={opt}
                type="button"
                className={`quiz-option ${selected !== null ? "disabled" : ""} ${selected !== null && i === question.correct ? "correct" : ""} ${selected === i && i !== question.correct ? "wrong" : ""}`}
                onClick={() => pick(i)}
              >
                {opt}
              </button>
            ))}
          </div>

          {feedback && <p style={{ marginTop: "0.75rem", fontSize: "0.88rem", color: "var(--gold)" }}>{feedback}</p>}

          {selected !== null && (
            <button type="button" className="btn btn-primary btn-block" style={{ marginTop: "0.75rem" }} onClick={newQuestion}>
              Next question
            </button>
          )}
        </>
      )}

      {question?.type === "swara" && selected === null && (
        <button type="button" className="btn btn-ghost btn-sm" style={{ marginTop: "0.5rem" }} onClick={() => { newQuestion(); setTimeout(playCurrent, 100); }}>
          New question & play
        </button>
      )}
    </figure>
  );
}
