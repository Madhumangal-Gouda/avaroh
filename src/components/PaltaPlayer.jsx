"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadProfile } from "@/lib/profile";
import {
  detectPitch,
  freqToSwara,
  medianFreq,
  smoothFreq,
  centsFromTarget,
  pitchFeedback,
} from "@/lib/pitch";
import {
  BASIC_PALTE,
  getPalte,
  PALTA_THAATS,
  paltaSwaraToIdealFreq,
  matchSwaraShort,
} from "@/lib/palte/index.js";
import CustomSelect from "@/components/ui/CustomSelect";

const PALTA_LEVEL_OPTIONS = [
  { value: 0, label: "All levels" },
  { value: 1, label: "Level 1" },
  { value: 2, label: "Level 2" },
  { value: 3, label: "Level 3" },
];

export default function PaltaPlayer() {
  const [thaat, setThaat] = useState("");
  const [difficulty, setDifficulty] = useState(0);
  const [patternId, setPatternId] = useState(BASIC_PALTE[0]?.id ?? "");
  const [bpm, setBpm] = useState(72);
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const [pitchOn, setPitchOn] = useState(false);
  const [pitchInfo, setPitchInfo] = useState(null);
  const [pitchMsg, setPitchMsg] = useState("");

  const timerRef = useRef(null);
  const audioCtxRef = useRef(null);
  const micRef = useRef(null);
  const rafRef = useRef(null);
  const historyRef = useRef([]);

  const saHz = loadProfile().saPitch || 147;
  const list = getPalte({
    ...(thaat ? { thaat } : {}),
    ...(difficulty ? { difficulty } : {}),
  });
  const pattern = list.find((p) => p.id === patternId) || list[0] || BASIC_PALTE[0];

  useEffect(() => {
    if (list.length && !list.find((p) => p.id === patternId)) {
      setPatternId(list[0].id);
    }
  }, [thaat, difficulty, list, patternId]);

  const stopPitch = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    micRef.current?.getTracks().forEach((t) => t.stop());
    audioCtxRef.current?.close();
    audioCtxRef.current = null;
    setPitchOn(false);
    setPitchInfo(null);
    setPitchMsg("");
  }, []);

  const startPitch = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      micRef.current = stream;
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      await ctx.resume();
      audioCtxRef.current = ctx;
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      src.connect(analyser);
      const buf = new Float32Array(analyser.fftSize);
      setPitchOn(true);

      const loop = () => {
        analyser.getFloatTimeDomainData(buf);
        const { freq, clarity } = detectPitch(buf, ctx.sampleRate);
        if (freq > 0 && clarity > 0.35) {
          historyRef.current = smoothFreq(historyRef.current, freq, clarity);
          const med = medianFreq(historyRef.current);
          if (med > 0) {
            const info = freqToSwara(med, saHz);
            setPitchInfo(info);
            const expected = pattern.swaras[step];
            if (expected && playing) {
              const ideal = paltaSwaraToIdealFreq(expected, saHz);
              const cents = centsFromTarget(med, ideal);
              const fb = pitchFeedback(cents, info.swar);
              setPitchMsg(
                matchSwaraShort(info.swar, expected)
                  ? `${fb.title} (target: ${expected})`
                  : `Sing ${expected} — you are on ${info.swar}`
              );
            }
          }
        }
        rafRef.current = requestAnimationFrame(loop);
      };
      loop();
    } catch {
      setPitchMsg("Microphone access needed for pitch check.");
    }
  }, [saHz, pattern.swaras, step, playing]);

  useEffect(() => {
    if (!playing || !pattern) {
      clearInterval(timerRef.current);
      return undefined;
    }
    const ms = (60 / bpm) * 1000;
    timerRef.current = setInterval(() => {
      setStep((s) => (s + 1 >= pattern.swaras.length ? 0 : s + 1));
    }, ms);
    return () => clearInterval(timerRef.current);
  }, [playing, bpm, pattern]);

  useEffect(() => () => {
    clearInterval(timerRef.current);
    stopPitch();
  }, [stopPitch]);

  const cellForStep = () => {
    let acc = 0;
    for (const cell of pattern.cells) {
      const len = cell.split(" ").length;
      if (step < acc + len) return cell;
      acc += len;
    }
    return pattern.cells[0];
  };

  return (
    <figure className="illustration alankar-player">
      <figcaption className="illustration-caption">
        Palta practice — {list.length} patterns · faster than alankar, slower than taan
      </figcaption>

      <div className="alankar-controls">
        <label className="section-label">
          Thaat
          <CustomSelect
            value={thaat}
            onChange={setThaat}
            placeholder="All thaats"
            options={[
              { value: "", label: "All thaats" },
              ...PALTA_THAATS.map((t) => ({ value: t, label: t })),
            ]}
          />
        </label>
        <label className="section-label">
          Level
          <CustomSelect
            value={difficulty}
            onChange={(v) => setDifficulty(Number(v))}
            options={PALTA_LEVEL_OPTIONS}
          />
        </label>
        <label className="section-label">
          Pattern
          <CustomSelect
            value={pattern?.id ?? ""}
            onChange={setPatternId}
            options={list.map((p) => ({
              value: p.id,
              label: `${p.id} · ${p.name}${p.raga ? ` (${p.raga})` : ""}`,
            }))}
          />
        </label>
      </div>

      <div className="palta-cells">
        {pattern.cells.map((cell) => (
          <span key={cell} className={`palta-cell ${cellForStep() === cell && playing ? "active-cell" : ""}`}>
            {cell}
          </span>
        ))}
      </div>

      <div className="alankar-notation">
        {pattern.swaras.map((sw, i) => (
          <span key={`${pattern.id}-${i}`} className={`alankar-swara ${i === step && playing ? "active" : ""}`}>
            {sw}
          </span>
        ))}
      </div>
      <p className="alankar-meta">{pattern.thaat}{pattern.raga ? ` · ${pattern.raga}` : ""} · {pattern.type}</p>

      <div className="alankar-transport">
        <span className="section-label">BPM {bpm}</span>
        <input type="range" min={50} max={140} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} />
        <button type="button" className={`btn ${playing ? "btn-secondary" : "btn-primary"}`} onClick={() => {
          if (playing) { setPlaying(false); setStep(0); } else { setStep(0); setPlaying(true); }
        }}>
          {playing ? "Stop" : "Play"}
        </button>
        <button type="button" className={`btn ${pitchOn ? "btn-secondary" : "btn-ghost"}`} onClick={() => (pitchOn ? stopPitch() : startPitch())}>
          {pitchOn ? "Stop pitch check" : "Pitch check"}
        </button>
      </div>

      {pitchOn && pitchInfo && (
        <p className="alankar-pitch-readout">
          {pitchInfo.swar} · {pitchInfo.freq} Hz · {pitchMsg || "Sing the highlighted swara"}
        </p>
      )}
    </figure>
  );
}
