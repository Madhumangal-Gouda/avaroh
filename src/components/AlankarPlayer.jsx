"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  ALL_ALANKARS,
  ALANKAR_MANIFEST,
  ALANKAR_THAATS,
  ALANKAR_RAGAS,
  getAlankars,
  getAlankarDirection,
  swaraToIdealFreq,
  matchSwaraShort,
} from "@/lib/alankars/index.js";
import { playAlankarReference, stopAlankarReference } from "@/lib/alankars/referenceAudio.js";
import CustomSelect from "@/components/ui/CustomSelect";

const LEVEL_OPTIONS = [
  { value: 0, label: "All levels" },
  { value: 1, label: "Level 1 — basic (50)" },
  { value: 2, label: "Level 2 — thaat (100)" },
  { value: 3, label: "Level 3 — raga (150)" },
];

const DIRECTION_OPTIONS = [
  { value: "", label: "All directions" },
  { value: "aroh", label: "Aroh — ascending" },
  { value: "avaroh", label: "Avaroh — descending" },
  { value: "both", label: "Both — mixed" },
];

const DIRECTION_LABELS = {
  aroh: "Aroh",
  avaroh: "Avaroh",
  both: "Both",
};

export default function AlankarPlayer({ saPitch: saPitchProp }) {
  const [difficulty, setDifficulty] = useState(0);
  const [thaatFilter, setThaatFilter] = useState("");
  const [ragaFilter, setRagaFilter] = useState("");
  const [directionFilter, setDirectionFilter] = useState("");
  const [patternId, setPatternId] = useState(ALL_ALANKARS[0]?.id ?? "");
  const [bpm, setBpm] = useState(60);
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const [pitchOn, setPitchOn] = useState(false);
  const [pitchInfo, setPitchInfo] = useState(null);
  const [pitchCents, setPitchCents] = useState(0);
  const [pitchMsg, setPitchMsg] = useState("");
  const [autoNext, setAutoNext] = useState(false);
  const [sampleWithPlay, setSampleWithPlay] = useState(true);
  const [samplePlaying, setSamplePlaying] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const timerRef = useRef(null);
  const audioCtxRef = useRef(null);
  const micRef = useRef(null);
  const rafRef = useRef(null);
  const historyRef = useRef([]);
  const notationRef = useRef(null);
  const swaraRefs = useRef([]);
  const listRef = useRef([]);
  const patternIdRef = useRef(patternId);
  const autoNextRef = useRef(autoNext);
  const sampleWithPlayRef = useRef(sampleWithPlay);
  const playingRef = useRef(playing);
  const playSampleRef = useRef(null);

  const saHz = saPitchProp ?? loadProfile().saPitch ?? 147;

  const list = useMemo(() => {
    const filter = {};
    if (difficulty) filter.difficulty = difficulty;
    if (thaatFilter) filter.thaat = thaatFilter;
    if (ragaFilter) filter.raga = ragaFilter;
    if (directionFilter) filter.direction = directionFilter;
    return Object.keys(filter).length ? getAlankars(filter) : ALL_ALANKARS;
  }, [difficulty, thaatFilter, ragaFilter, directionFilter]);

  const pattern = list.find((a) => a.id === patternId) || list[0] || ALL_ALANKARS[0];
  const patternDirection = pattern ? getAlankarDirection(pattern) : "both";

  const ragaOptions = useMemo(() => {
    if (!thaatFilter) return ALANKAR_RAGAS;
    return ALANKAR_RAGAS.filter((r) =>
      ALL_ALANKARS.some((a) => a.raga === r && a.thaat === thaatFilter)
    );
  }, [thaatFilter]);

  useEffect(() => {
    listRef.current = list;
  }, [list]);

  useEffect(() => {
    patternIdRef.current = patternId;
  }, [patternId]);

  useEffect(() => {
    autoNextRef.current = autoNext;
  }, [autoNext]);

  useEffect(() => {
    sampleWithPlayRef.current = sampleWithPlay;
  }, [sampleWithPlay]);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    if (list.length && !list.find((a) => a.id === patternId)) {
      setPatternId(list[0].id);
    }
  }, [list, patternId]);

  useEffect(() => {
    const el = swaraRefs.current[step];
    if (el && notationRef.current) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [step, playing, pattern?.id, samplePlaying]);

  const advancePattern = useCallback(() => {
    const currentList = listRef.current;
    if (currentList.length <= 1) return;
    const idx = currentList.findIndex((a) => a.id === patternIdRef.current);
    const next = currentList[(idx + 1) % currentList.length];
    setPatternId(next.id);
    setStep(0);

    if (sampleWithPlayRef.current && playingRef.current) {
      setPlaying(false);
      playSampleRef.current?.(next.swaras, () => setPlaying(true));
    }
  }, []);

  const playSample = useCallback((swaras = pattern?.swaras, onDone) => {
    if (!swaras?.length) {
      onDone?.();
      return;
    }
    stopAlankarReference();
    setSamplePlaying(true);
    setStep(0);
    playAlankarReference(swaras, saHz, bpm, {
      onStep: (i) => setStep(i),
      onComplete: () => {
        setSamplePlaying(false);
        setStep(0);
        onDone?.();
      },
    });
  }, [pattern?.swaras, saHz, bpm]);

  useEffect(() => {
    playSampleRef.current = playSample;
  }, [playSample]);

  const stopSample = useCallback(() => {
    stopAlankarReference();
    setSamplePlaying(false);
    setStep(0);
  }, []);

  const stopPitch = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    micRef.current?.getTracks().forEach((t) => t.stop());
    audioCtxRef.current?.close();
    audioCtxRef.current = null;
    setPitchOn(false);
    setPitchInfo(null);
    setPitchCents(0);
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
            if (expected) {
              const ideal = swaraToIdealFreq(expected, saHz);
              const cents = centsFromTarget(med, ideal);
              setPitchCents(cents);
              const fb = pitchFeedback(cents, info.swar);
              if (playing) {
                setPitchMsg(
                  matchSwaraShort(info.swar, expected)
                    ? `${fb.title} · target ${expected}`
                    : `Sing ${expected} — you are on ${info.swar}`
                );
              } else {
                setPitchMsg("Press Play and sing each highlighted swara");
              }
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
    if (!playing || !pattern || samplePlaying) {
      clearInterval(timerRef.current);
      return undefined;
    }
    const ms = (60 / bpm) * 1000;
    timerRef.current = setInterval(() => {
      setStep((s) => {
        const next = s + 1;
        if (next >= pattern.swaras.length) {
          if (autoNextRef.current) {
            setTimeout(() => advancePattern(), 0);
          }
          return 0;
        }
        return next;
      });
    }, ms);
    return () => clearInterval(timerRef.current);
  }, [playing, bpm, pattern, samplePlaying, advancePattern]);

  useEffect(() => () => {
    clearInterval(timerRef.current);
    stopPitch();
    stopAlankarReference();
  }, [stopPitch]);

  const startPractice = () => {
    stopSample();
    setStep(0);
    if (sampleWithPlay) {
      playSample(pattern.swaras, () => setPlaying(true));
    } else {
      setPlaying(true);
    }
  };

  const togglePlay = () => {
    if (playing || samplePlaying) {
      setPlaying(false);
      stopSample();
      setStep(0);
    } else {
      startPractice();
    }
  };

  const inTune = Math.abs(pitchCents) <= 8;
  const expectedSwara = pattern.swaras[step];
  const total = ALANKAR_MANIFEST.totals?.all ?? ALL_ALANKARS.length;
  const highlightActive = (playing || samplePlaying) && expectedSwara;

  const filterSummary = useMemo(() => {
    const bits = [pattern?.id, pattern?.name];
    if (difficulty) bits.push(`Level ${difficulty}`);
    if (directionFilter) bits.push(DIRECTION_LABELS[directionFilter]);
    if (thaatFilter) bits.push(thaatFilter);
    if (ragaFilter) bits.push(ragaFilter);
    return bits.filter(Boolean).join(" · ");
  }, [pattern, difficulty, directionFilter, thaatFilter, ragaFilter]);

  return (
    <figure className="illustration alankar-player">
      <figcaption className="illustration-caption">
        {total} alankars · showing {list.length}
        {pattern?.thaat ? ` · ${pattern.thaat}` : ""}
        {pattern?.raga ? ` · ${pattern.raga}` : ""} · Sa {saHz} Hz
      </figcaption>

      <button
        type="button"
        className="alankar-filters-toggle"
        aria-expanded={filtersOpen}
        onClick={() => setFiltersOpen((open) => !open)}
      >
        <span className="alankar-filters-toggle-label">
          {filtersOpen ? "Hide filters" : "Show filters"}
        </span>
        {!filtersOpen && (
          <span className="alankar-filters-toggle-summary">{filterSummary}</span>
        )}
      </button>

      <div className={`alankar-filters-panel ${filtersOpen ? "is-open" : ""}`}>
        <div className="alankar-filters-body">
          <div className="alankar-controls">
        <label className="section-label">
          Level
          <CustomSelect
            value={difficulty}
            onChange={(v) => setDifficulty(Number(v))}
            options={LEVEL_OPTIONS}
          />
        </label>
        <label className="section-label">
          Direction
          <CustomSelect
            value={directionFilter}
            onChange={setDirectionFilter}
            options={DIRECTION_OPTIONS}
          />
        </label>
        <label className="section-label">
          Thaat
          <CustomSelect
            value={thaatFilter}
            onChange={(v) => { setThaatFilter(v); setRagaFilter(""); }}
            placeholder="All thaats"
            options={[
              { value: "", label: "All thaats" },
              ...ALANKAR_THAATS.map((t) => ({ value: t, label: t })),
            ]}
          />
        </label>
        <label className="section-label">
          Raga
          <CustomSelect
            value={ragaFilter}
            onChange={setRagaFilter}
            disabled={!ragaOptions.length}
            placeholder="All ragas"
            options={[
              { value: "", label: "All ragas" },
              ...ragaOptions.map((r) => ({ value: r, label: r })),
            ]}
          />
        </label>
        <label className="section-label alankar-pattern-select">
          Pattern
          <CustomSelect
            value={pattern?.id ?? ""}
            onChange={(id) => { setPatternId(id); setStep(0); setPlaying(false); stopSample(); }}
            options={list.map((a) => ({ value: a.id, label: `${a.id} · ${a.name}` }))}
          />
        </label>
          </div>

          <span className="section-label alankar-options-heading">Practice options</span>
          <div className="alankar-options">
            <label className={`alankar-switch ${autoNext ? "is-on" : ""}`}>
              <div className="alankar-switch-text">
                <span className="alankar-switch-title">Auto next alankar</span>
                <span className="alankar-switch-hint">Move to the next pattern after each cycle</span>
              </div>
              <input
                type="checkbox"
                checked={autoNext}
                onChange={(e) => setAutoNext(e.target.checked)}
              />
              <span className="alankar-switch-track" aria-hidden="true" />
            </label>
            <label className={`alankar-switch ${sampleWithPlay ? "is-on" : ""}`}>
              <div className="alankar-switch-text">
                <span className="alankar-switch-title">Harmonium sample first</span>
                <span className="alankar-switch-hint">Hear harmonium swaras before you sing</span>
              </div>
              <input
                type="checkbox"
                checked={sampleWithPlay}
                onChange={(e) => setSampleWithPlay(e.target.checked)}
              />
              <span className="alankar-switch-track" aria-hidden="true" />
            </label>
          </div>
        </div>
      </div>

      <div className="alankar-practice-body">
      <div className="alankar-notation-scroll" ref={notationRef}>
        <div className="alankar-notation">
          {pattern.swaras.map((sw, i) => (
            <span
              key={`${pattern.id}-${i}`}
              ref={(el) => { swaraRefs.current[i] = el; }}
              className={`alankar-swara ${i === step && highlightActive ? "active" : ""} ${i < step && highlightActive ? "passed" : ""} ${i === step && samplePlaying ? "sample" : ""}`}
            >
              {sw}
            </span>
          ))}
        </div>
      </div>
      <p className="alankar-meta">
        <span className="tag tag-gold">{DIRECTION_LABELS[patternDirection]}</span>
        {pattern.type} · {pattern.notation}
        {pattern.raga ? ` · ${pattern.raga}` : ""}
      </p>

      {pitchOn && playing && expectedSwara && (
        <div className="alankar-pitch-meter">
          <span className="alankar-pitch-target">Target: {expectedSwara}</span>
          <div className="pitch-meter pitch-meter-premium alankar-cents-meter">
            <div className="pitch-meter-zone" aria-hidden="true" />
            <div className="pitch-meter-center" />
            <div
              className={`pitch-meter-fill ${inTune ? "in-tune" : ""}`}
              style={{
                width: `${Math.min(Math.abs(pitchCents) * 2, 100)}%`,
                left: pitchCents > 0 ? "50%" : `${50 - Math.min(Math.abs(pitchCents) * 2, 50)}%`,
              }}
            />
          </div>
          <span className={`alankar-cents-readout ${inTune ? "in-tune" : ""}`}>
            {pitchCents > 0 ? "+" : ""}{pitchCents}¢
          </span>
        </div>
      )}

      <div className="alankar-transport">
        <div className="slider-field alankar-bpm">
          <label><span>BPM</span><span>{bpm}</span></label>
          <input type="range" min={40} max={120} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} />
        </div>
        <button
          type="button"
          className={`btn ${samplePlaying ? "btn-secondary" : "btn-ghost"}`}
          onClick={() => (samplePlaying ? stopSample() : playSample())}
          disabled={playing}
        >
          {samplePlaying ? "Stop harmonium" : "Hear harmonium"}
        </button>
        <button type="button" className={`btn ${playing || samplePlaying ? "btn-secondary" : "btn-primary"}`} onClick={togglePlay}>
          {playing || samplePlaying ? "Stop" : "Play"}
        </button>
        <button
          type="button"
          className={`btn ${pitchOn ? "btn-secondary" : "btn-ghost"}`}
          onClick={() => (pitchOn ? stopPitch() : startPitch())}
        >
          {pitchOn ? "Stop pitch" : "Pitch check"}
        </button>
      </div>
      </div>

      {pitchOn && pitchInfo && (
        <p className={`alankar-pitch-readout ${inTune ? "in-tune" : ""}`}>
          {pitchInfo.swar} · {pitchInfo.freq} Hz · {pitchMsg || "Sing the highlighted swara"}
        </p>
      )}
    </figure>
  );
}
