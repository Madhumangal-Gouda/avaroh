"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  detectPitch,
  freqToSwara,
  getTargetInfo,
  centsFromTarget,
  smoothFreq,
  medianFreq,
  pitchFeedback as getPitchFeedback,
  TARGET_NOTES,
  SWARAS,
} from "@/lib/pitch";
import InfoTip from "@/components/ui/InfoTip";

export default function PitchLab({ saPitch, stopRef }) {
  const audioCtxRef = useRef(null);
  const micStreamRef = useRef(null);
  const rafRef = useRef(null);
  const pitchHistoryRef = useRef([]);

  const [active, setActive] = useState(false);
  const [targetIndex, setTargetIndex] = useState(0);
  const [pitchData, setPitchData] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [clarity, setClarity] = useState(0);

  const target = getTargetInfo(targetIndex, saPitch);

  const stop = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    micStreamRef.current?.getTracks().forEach((t) => t.stop());
    audioCtxRef.current?.close();
    audioCtxRef.current = null;
    setActive(false);
    setPitchData(null);
    setClarity(0);
  }, []);

  useEffect(() => {
    if (stopRef) {
      stopRef.current = stop;
    }
    return () => {
      stop();
      if (stopRef) stopRef.current = null;
    };
  }, [stop, stopRef]);

  const start = useCallback(async () => {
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
      setActive(true);
      setPitchData(null);
      const buf = new Float32Array(analyser.fftSize);

      const detect = () => {
        if (!audioCtxRef.current) return;
        analyser.getFloatTimeDomainData(buf);
        const { freq, clarity: c } = detectPitch(buf, ctx.sampleRate);
        setClarity(Math.round(c * 100));
        if (freq > 0 && c > 0.35) {
          pitchHistoryRef.current = smoothFreq(pitchHistoryRef.current, freq, c);
          const stableFreq = medianFreq(pitchHistoryRef.current);
          if (stableFreq > 0) {
            const swara = freqToSwara(stableFreq, saPitch);
            const t = getTargetInfo(targetIndex, saPitch);
            const centsToTarget = centsFromTarget(stableFreq, t.idealFreq);
            const fb = getPitchFeedback(centsToTarget, t.swar);
            setPitchData({
              ...swara,
              centsToTarget,
              targetSwar: t.swar,
              targetHz: Math.round(t.idealFreq),
            });
            setFeedback(fb.title);
            setSuggestion(fb.tip);
          }
        }
        rafRef.current = requestAnimationFrame(detect);
      };
      detect();
    } catch {
      alert("Allow microphone access for Pitch Lab.");
    }
  }, [saPitch, targetIndex]);

  const cents = pitchData?.centsToTarget ?? 0;
  const inTune = Math.abs(cents) <= 8;
  const needleRot = Math.max(-45, Math.min(45, cents * 0.9));

  return (
    <div className="pitch-lab">
      <div className="pitch-lab-hero glass-panel">
        <div className="pitch-lab-head">
          <h2 className="pitch-lab-title">
            Pitch Lab
            <InfoTip label="What is Pitch Lab?">
              <strong>Pitch Lab</strong> is a tuning mirror. Set Sa on the Tanpura tab first, pick a target swara, then sing — the app shows sharp/flat in cents.
              Aim for ±8 cents. Use after alankars or ear training to check shruti.
            </InfoTip>
          </h2>
          <span className={`tanpura-live-badge ${active ? "live" : ""}`}>
            {active ? "● Listening" : "Stopped"}
          </span>
        </div>

        <div className="pitch-lab-target-row">
          <div className="pitch-lab-target-card">
            <span className="section-label">Target</span>
            <div className="pitch-lab-target-swar">{target.swar}</div>
            <span className="pitch-lab-target-hz">{Math.round(target.idealFreq)} Hz</span>
          </div>
          <div className="pitch-lab-gauge" aria-hidden="true">
            <div className="pitch-lab-gauge-arc" />
            <div
              className={`pitch-lab-gauge-needle ${inTune ? "in-tune" : ""}`}
              style={{ transform: `rotate(${needleRot}deg)` }}
            />
            <span className="pitch-lab-gauge-label">
              {pitchData ? `${cents > 0 ? "+" : ""}${cents}¢` : "—"}
            </span>
          </div>
          <div className="pitch-lab-target-card">
            <span className="section-label">You sing</span>
            <div className={`pitch-lab-target-swar ${pitchData ? (inTune ? "in-tune" : "out-tune") : ""}`}>
              {pitchData?.swar ?? "—"}
            </div>
            <span className="pitch-lab-target-hz">
              {pitchData ? `${pitchData.freq} Hz · ${pitchData.saptak}` : "Sing a steady note"}
            </span>
          </div>
        </div>

        {active && (
          <div className="pitch-lab-signal">
            <span className="section-label">Signal</span>
            <div className="pitch-lab-signal-bar">
              <div className="pitch-lab-signal-fill" style={{ width: `${clarity}%` }} />
            </div>
            <span className="pitch-lab-signal-pct">{clarity}%</span>
          </div>
        )}

        <div className="pitch-meter pitch-meter-premium">
          <div className="pitch-meter-zone" aria-hidden="true" />
          <div className="pitch-meter-center" />
          {pitchData && (
            <div
              className={`pitch-meter-fill ${inTune ? "in-tune" : ""}`}
              style={{
                width: `${Math.min(Math.abs(cents) * 2, 100)}%`,
                left: cents > 0 ? "50%" : `${50 - Math.min(Math.abs(cents) * 2, 50)}%`,
              }}
            />
          )}
        </div>

        {pitchData && (
          <>
            <p className="pitch-feedback">{feedback}</p>
            <p className="pitch-tip">{suggestion}</p>
          </>
        )}

        {!pitchData && active && (
          <p className="pitch-lab-listening">Listening… hold a steady note</p>
        )}

        <div className="pitch-lab-transport">
          <button type="button" className={`btn ${active ? "btn-secondary" : "btn-primary"}`} onClick={() => (active ? stop() : start())}>
            {active ? "Stop" : "Start pitch lab"}
          </button>
        </div>
      </div>

      <div className="glass-panel pitch-lab-panel">
        <span className="section-label">Target swara · Sa {saPitch} Hz</span>
        <div className="pitch-lab-swara-chips">
          {TARGET_NOTES.map((n, i) => (
            <button
              key={n.label}
              type="button"
              className={`chip pitch-lab-chip ${targetIndex === i ? "selected" : ""}`}
              onClick={() => setTargetIndex(i)}
              title={`${n.label} — ${Math.round(saPitch * Math.pow(2, n.semitones / 12))} Hz`}
            >
              <span className="pitch-lab-chip-short">{SWARAS[i].short}</span>
              <span className="pitch-lab-chip-name">{n.swar.split(" ").pop()}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
