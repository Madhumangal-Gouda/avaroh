"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getTalaPreset, TALA_PRESETS } from "@/lib/talas/index.js";
import { playBeatTick, speakBol } from "@/lib/talas/audio.js";
import CustomSelect from "@/components/ui/CustomSelect";

const LAYA_OPTIONS = [
  { value: "vilambit", label: "Vilambit" },
  { value: "madhya", label: "Madhya" },
  { value: "drut", label: "Drut" },
];

/**
 * @param {{
 *   talaId?: string,
 *   defaultTalaId?: string,
 *   compact?: boolean,
 *   defaultLaya?: string,
 *   showTalaPicker?: boolean,
 * }} props
 */
export default function TalaPlayer({
  talaId: talaIdProp,
  defaultTalaId = "teentaal",
  compact = false,
  defaultLaya = "madhya",
  showTalaPicker: showTalaPickerProp,
}) {
  const [internalTalaId, setInternalTalaId] = useState(defaultTalaId);
  const talaId = talaIdProp ?? internalTalaId;
  const showTalaPicker = showTalaPickerProp ?? (!talaIdProp && !compact);

  const preset = getTalaPreset(talaId);
  const [running, setRunning] = useState(false);
  const [beat, setBeat] = useState(0);
  const [laya, setLaya] = useState(defaultLaya);
  const [bpm, setBpm] = useState(preset?.defaultBpm?.madhya ?? 70);
  const [audioOn, setAudioOn] = useState(true);
  const [bolsOn, setBolsOn] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const beatRef = useRef(0);
  const filtersPanelRef = useRef(null);

  useEffect(() => {
    if (!filtersOpen || !filtersPanelRef.current) return;
    filtersPanelRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [filtersOpen]);

  useEffect(() => {
    if (preset?.defaultBpm?.[laya]) setBpm(preset.defaultBpm[laya]);
  }, [laya, preset]);

  useEffect(() => {
    setRunning(false);
    setBeat(0);
    beatRef.current = 0;
  }, [talaId]);

  useEffect(() => {
    if (!running || !preset) {
      beatRef.current = 0;
      setBeat(0);
      return undefined;
    }

    const ms = (60 / bpm) * 1000;
    beatRef.current = 0;
    const id = setInterval(() => {
      beatRef.current = (beatRef.current % preset.matras) + 1;
      const current = beatRef.current;
      setBeat(current);
      const b = preset.beats.find((x) => x.beat === current);
      if (b && audioOn) {
        playBeatTick(b.type, b.type === "clap" ? 0.5 : 0.35);
        if (bolsOn && preset.hasAudio) speakBol(b.bol);
      }
    }, ms);

    return () => clearInterval(id);
  }, [running, bpm, preset, audioOn, bolsOn]);

  const filterSummary = useMemo(() => {
    if (!preset) return "";
    const layaLabel = LAYA_OPTIONS.find((o) => o.value === laya)?.label || laya;
    const parts = [preset.name, `${preset.matras} matras`, layaLabel, `${bpm} BPM`];
    return parts.join(" · ");
  }, [preset, laya, bpm]);

  if (!preset) {
    return <p className="empty-state">Tala not found: {talaId}</p>;
  }

  const currentBeat = preset.beats.find((b) => b.beat === beat);
  const vibhags = [...new Set(preset.beats.map((b) => b.vibhag))];

  if (compact) {
    return (
      <div className={`tala-player tala-player-compact ${running ? "is-running" : ""}`}>
        <div className="tala-player-header">
          <span className="tag tag-gold">{preset.name}</span>
          <span className="tag tag-muted">{preset.matras} matras</span>
        </div>
        <div className="tala-beat-panel">
          <div className="beat-grid">
            {preset.beats.map((b) => (
              <div
                key={b.beat}
                className={`beat-dot ${b.type} ${beat === b.beat ? "active" : ""}`}
                title={`${b.bol}${b.label ? ` · ${b.label}` : ""}`}
              >
                <span className="beat-dot-num">{b.beat}</span>
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          className={`btn btn-block ${running ? "btn-secondary" : "btn-primary"}`}
          onClick={() => setRunning((r) => !r)}
        >
          {running ? "Stop" : "Start"} {preset.name}
        </button>
      </div>
    );
  }

  return (
    <figure className="illustration tala-player tala-player-full">
      <figcaption className="illustration-caption">
        {TALA_PRESETS.length} talas · {preset.name} · {preset.matras} matras · {bpm} BPM
      </figcaption>

      <button
        type="button"
        className="tala-filters-toggle"
        aria-expanded={filtersOpen}
        onClick={() => setFiltersOpen((open) => !open)}
      >
        <span className="tala-filters-toggle-label">
          {filtersOpen ? "Hide settings" : "Show settings"}
        </span>
        {!filtersOpen && (
          <span className="tala-filters-toggle-summary">{filterSummary}</span>
        )}
      </button>

      <div
        ref={filtersPanelRef}
        className={`tala-filters-panel ${filtersOpen ? "is-open" : ""}`}
      >
        <div className="tala-filters-body">
          {showTalaPicker && (
            <div className="tala-controls-grid">
              <label className="section-label">
                Tala
                <CustomSelect
                  value={talaId}
                  onChange={setInternalTalaId}
                  options={TALA_PRESETS.map((p) => ({
                    value: p.id,
                    label: `${p.name} · ${p.matras} matras`,
                  }))}
                />
              </label>
              <label className="section-label">
                Laya
                <CustomSelect value={laya} onChange={setLaya} options={LAYA_OPTIONS} />
              </label>
            </div>
          )}

          {!showTalaPicker && (
            <label className="section-label">
              Laya
              <CustomSelect value={laya} onChange={setLaya} options={LAYA_OPTIONS} />
            </label>
          )}

          <p className="tala-clap-guide">{preset.clapGuide}</p>
          <div className="tala-legend">
            <span className="tala-legend-item"><span className="tala-legend-dot clap" /> Sam / clap</span>
            <span className="tala-legend-item"><span className="tala-legend-dot khali" /> Khali / wave</span>
            <span className="tala-legend-item"><span className="tala-legend-dot count" /> Count</span>
          </div>

          <span className="section-label tala-options-heading">Audio options</span>
          <div className="tala-options">
            <label className={`tala-switch ${audioOn ? "is-on" : ""}`}>
              <div className="tala-switch-text">
                <span className="tala-switch-title">Beat ticks</span>
                <span className="tala-switch-hint">Click sound on Sam, Khali, and counts</span>
              </div>
              <input type="checkbox" checked={audioOn} onChange={(e) => setAudioOn(e.target.checked)} />
              <span className="tala-switch-track" aria-hidden="true" />
            </label>
            {preset.hasAudio && (
              <label className={`tala-switch ${bolsOn ? "is-on" : ""}`}>
                <div className="tala-switch-text">
                  <span className="tala-switch-title">Speak bols</span>
                  <span className="tala-switch-hint">Voice the tabla bols with each matra</span>
                </div>
                <input type="checkbox" checked={bolsOn} onChange={(e) => setBolsOn(e.target.checked)} />
                <span className="tala-switch-track" aria-hidden="true" />
              </label>
            )}
          </div>
        </div>
      </div>

      <div className="tala-practice-body">
        <div className="tala-player-header">
          <span className="tag tag-gold">{preset.name}</span>
          <span className="tag tag-muted">{preset.matras} matras</span>
          {preset.genre && <span className="tag tag-muted">{preset.genre.split(",")[0]}</span>}
          {running && <span className="tag tag-live">● Live</span>}
        </div>

        <div className="tala-beat-panel">
          <div className="tala-beat-sections">
            {vibhags.map((v) => (
              <div key={v} className="tala-vibhag">
                <span className="tala-vibhag-label">Vibhag {v}</span>
                <div className="beat-grid">
                  {preset.beats
                    .filter((b) => b.vibhag === v)
                    .map((b) => (
                      <div
                        key={b.beat}
                        className={`beat-dot ${b.type} ${beat === b.beat ? "active" : ""} ${beat > b.beat && running ? "passed" : ""}`}
                        title={`${b.bol}${b.label ? ` · ${b.label}` : ""}`}
                      >
                        <span className="beat-dot-num">{b.beat}</span>
                        <span className="beat-dot-bol">{b.bol}</span>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {(beat > 0 || running) && (
          <div className="tala-current-bol">
            <span className="tala-bol-swar">{currentBeat?.bol || "—"}</span>
            {currentBeat?.label && <span className="tag tag-muted">{currentBeat.label}</span>}
            <span className="tag tag-muted">
              {beat > 0 ? `Matra ${beat} · Vibhag ${currentBeat?.vibhag}` : "Ready on Sam"}
            </span>
          </div>
        )}
      </div>

      <div className="tala-transport">
        <div className="slider-field tala-bpm-slider">
          <label><span>BPM</span><span>{bpm}</span></label>
          <input type="range" min={25} max={130} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} />
        </div>
        <button
          type="button"
          className={`btn btn-block ${running ? "btn-secondary" : "btn-primary"}`}
          onClick={() => setRunning((r) => !r)}
        >
          {running ? "Stop" : "Start"} {preset.name}
        </button>
      </div>
    </figure>
  );
}
