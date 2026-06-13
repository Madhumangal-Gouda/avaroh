"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  getTanpuraEngine,
  TANPURA_MODES,
  ROOM_PRESETS,
  DEFAULT_STRING_CONTROLS,
  DEFAULT_TANPURA_SETTINGS,
  swaraFrequency,
} from "@/lib/tanpura";
import { SA_PITCH_OPTIONS, TARGET_NOTES } from "@/lib/pitch";
import { loadJSON, saveJSON } from "@/lib/storage";
import { saveProfile } from "@/lib/profile";
import { THAAT_PRESETS } from "@/lib/thaats/index.js";
import { RAGA_PRESETS } from "@/lib/ragas/index.js";
import InfoTip from "@/components/ui/InfoTip";
import TanpuraVisual from "@/components/tanpura/TanpuraVisual";
import TanpuraAnalyserDisplay from "@/components/tanpura/TanpuraAnalyserDisplay";
import TanpuraHarmonicsDisplay from "@/components/tanpura/TanpuraHarmonicsDisplay";
import TanpuraSpectrogram from "@/components/tanpura/TanpuraSpectrogram";
import TanpuraShrutiPanel from "@/components/tanpura/TanpuraShrutiPanel";
import TanpuraSection from "@/components/tanpura/TanpuraSection";
import CustomSelect from "@/components/ui/CustomSelect";

function loadTanpuraSettings() {
  const s = loadJSON("sg_settings", {});
  return {
    volume: s.tanpuraVolume ?? DEFAULT_TANPURA_SETTINGS.volume,
    mode: s.tanpuraMode === "single" ? "single" : "full",
    singleSemitone: Number.isFinite(s.tanpuraSingleNote) ? s.tanpuraSingleNote : 0,
    jawari: Number.isFinite(s.tanpuraJawari) ? s.tanpuraJawari : DEFAULT_TANPURA_SETTINGS.jawari,
    room: s.tanpuraRoom || "studio",
    loop: s.tanpuraLoop !== false,
    stringControls: s.tanpuraStrings?.length === 4
      ? s.tanpuraStrings
      : DEFAULT_STRING_CONTROLS.map((x) => ({ ...x })),
    showWaveform: s.tanpuraShowWaveform === true,
    showSpectrum: s.tanpuraShowSpectrum === true,
    showHarmonics: s.tanpuraShowHarmonics === true,
    showSpectrogram: s.tanpuraShowSpectrogram === true,
    showDrone: s.tanpuraShowDrone === true,
    showJawariRoom: s.tanpuraShowJawariRoom === true,
    showStrings: s.tanpuraShowStrings === true,
    showShruti: s.tanpuraShowShruti === true,
    showPracticeFocus: s.tanpuraShowPracticeFocus === true,
  };
}

function persistSettings(patch) {
  saveJSON("sg_settings", { ...loadJSON("sg_settings", {}), ...patch });
}

export default function TanpuraStudio({ profile, saPitch, setSaPitch, onPlayingChange, stopRef }) {
  const engineRef = useRef(null);
  const initial = useRef(loadTanpuraSettings());

  const [playing, setPlaying] = useState(false);
  const [plucks, setPlucks] = useState([]);
  const [volume, setVolume] = useState(initial.current.volume);
  const [mode, setMode] = useState(initial.current.mode);
  const [singleNote, setSingleNote] = useState(initial.current.singleSemitone);
  const [jawari, setJawari] = useState(initial.current.jawari);
  const [room, setRoom] = useState(initial.current.room);
  const [loop, setLoop] = useState(initial.current.loop);
  const [stringControls, setStringControls] = useState(initial.current.stringControls);
  const [analyser, setAnalyser] = useState(null);
  const [thaatPractice, setThaatPractice] = useState("");
  const [ragaPractice, setRagaPractice] = useState("");
  const [showWaveform, setShowWaveform] = useState(initial.current.showWaveform);
  const [showSpectrum, setShowSpectrum] = useState(initial.current.showSpectrum);
  const [showHarmonics, setShowHarmonics] = useState(initial.current.showHarmonics);
  const [showSpectrogram, setShowSpectrogram] = useState(initial.current.showSpectrogram);
  const [showDrone, setShowDrone] = useState(initial.current.showDrone);
  const [showJawariRoom, setShowJawariRoom] = useState(initial.current.showJawariRoom);
  const [showStrings, setShowStrings] = useState(initial.current.showStrings);
  const [showShruti, setShowShruti] = useState(initial.current.showShruti);
  const [showPracticeFocus, setShowPracticeFocus] = useState(initial.current.showPracticeFocus);

  const toggleVis = (key, setter) => {
    setter((v) => {
      const next = !v;
      persistSettings({ [key]: next });
      return next;
    });
  };

  const engineOptions = useCallback(
    () => ({
      mode,
      singleSemitone: singleNote,
      jawari,
      room,
      loop,
      stringControls,
    }),
    [mode, singleNote, jawari, room, loop, stringControls]
  );

  useEffect(() => {
    const engine = getTanpuraEngine();
    engineRef.current = engine;
    engine.setOnPluck((e) => {
      setPlucks((prev) => [...prev.slice(-12), e]);
    });

    const live = engine.isPlaying();
    setPlaying(live);
    if (live) setAnalyser(engine.getAnalyser() ?? null);
    onPlayingChange?.(live);

    return () => {
      engine.setOnPluck(null);
    };
  }, [onPlayingChange]);

  useEffect(() => {
    if (!stopRef) return undefined;
    stopRef.current = () => {
      engineRef.current?.stop();
      setPlaying(false);
      setAnalyser(null);
      onPlayingChange?.(false);
    };
    return () => {
      stopRef.current = null;
    };
  }, [stopRef, onPlayingChange]);

  const restartIfPlaying = useCallback(
    async (overrides = {}) => {
      if (!playing) return;
      await engineRef.current?.restart(saPitch, volume, { ...engineOptions(), ...overrides });
      setAnalyser(engineRef.current?.getAnalyser() ?? null);
    },
    [playing, saPitch, volume, engineOptions]
  );

  const applyEngineLive = useCallback(
    (patch) => {
      const eng = engineRef.current;
      if (!eng) return;
      if (patch.jawari != null) eng.setJawari(patch.jawari);
      if (patch.room != null) eng.setRoom(patch.room);
      if (patch.loop != null) eng.setLoop(patch.loop);
      if (patch.stringControls) eng.setStringControls(patch.stringControls);
    },
    []
  );

  const togglePlay = async () => {
    if (playing) {
      engineRef.current?.stop();
      setPlaying(false);
      setAnalyser(null);
      onPlayingChange?.(false);
      return;
    }
    await engineRef.current?.start(saPitch, volume, engineOptions());
    setPlaying(true);
    setAnalyser(engineRef.current?.getAnalyser() ?? null);
    onPlayingChange?.(true);
  };

  const updateString = (id, patch) => {
    const next = stringControls.map((s) => (s.id === id ? { ...s, ...patch } : s));
    setStringControls(next);
    applyEngineLive({ stringControls: next });
    persistSettings({ tanpuraStrings: next });
    restartIfPlaying({ stringControls: next });
  };

  const droneHz =
    mode === "single" ? swaraFrequency(saPitch, singleNote) : saPitch;

  const saLabel = SA_PITCH_OPTIONS.find((o) => o.hz === saPitch)?.label ?? `${saPitch} Hz`;
  const droneSummary = `${saLabel} · ${mode === "full" ? "Full tanpura" : TARGET_NOTES[singleNote]?.swar || "Single"}`;
  const jawariSummary = `${Math.round(jawari * 100)}% jawari · ${ROOM_PRESETS.find((r) => r.id === room)?.label || room}`;
  const pitchMeta =
    mode === "full"
      ? `Sa ${saPitch} Hz · Pa ${Math.round(saPitch * 0.75)} Hz`
      : `Sa ${saPitch} Hz · ${TARGET_NOTES[singleNote]?.swar} ${Math.round(droneHz)} Hz`;
  const practiceSummary = ragaPractice || thaatPractice || "General riyaz";

  return (
    <div className="tanpura-studio">
      <div className="tanpura-studio-hero glass-panel">
        <div className="tanpura-studio-hero-head">
          <h2 className="tanpura-studio-title">
            Tanpura Studio
            <InfoTip label="Tanpura tuning">
              <strong>Full tanpura:</strong> Pa — Sa — Sa — Sa (fixed). <strong>Single note:</strong> one shruti.
              Adjust Sa pitch to match your voice. Per-string volume and fine tune in controls below.
            </InfoTip>
          </h2>
          <div className="tanpura-hero-actions">
            <label className={`tanpura-loop-pill ${loop ? "is-on" : ""}`}>
              <input
                type="checkbox"
                checked={loop}
                onChange={(e) => {
                  setLoop(e.target.checked);
                  engineRef.current?.setLoop(e.target.checked);
                  persistSettings({ tanpuraLoop: e.target.checked });
                }}
              />
              <span className="tanpura-loop-track" aria-hidden="true" />
              <span className="tanpura-loop-label">Loop</span>
            </label>
            <button
              type="button"
              className={`tanpura-live-badge tanpura-play-badge ${playing ? "live" : "idle"}`}
              onClick={togglePlay}
              aria-pressed={playing}
              aria-label={playing ? "Stop tanpura drone" : "Start tanpura drone"}
            >
              {playing
                ? "● Live · Stop"
                : `Start · ${mode === "single" ? TARGET_NOTES[singleNote]?.swar || "note" : "tanpura"}`}
            </button>
          </div>
        </div>

        <TanpuraVisual plucks={plucks} playing={playing} />

        <TanpuraAnalyserDisplay
          analyser={analyser}
          active={playing}
          showWaveform={showWaveform}
          showSpectrum={showSpectrum}
          onToggleWaveform={() => toggleVis("tanpuraShowWaveform", setShowWaveform)}
          onToggleSpectrum={() => toggleVis("tanpuraShowSpectrum", setShowSpectrum)}
        />

        <div className="tanpura-phase-b-grid">
          <TanpuraHarmonicsDisplay
            analyser={analyser}
            active={playing}
            fundamentalHz={droneHz}
            open={showHarmonics}
            onToggle={() => toggleVis("tanpuraShowHarmonics", setShowHarmonics)}
          />
          <TanpuraSpectrogram
            analyser={analyser}
            active={playing}
            open={showSpectrogram}
            onToggle={() => toggleVis("tanpuraShowSpectrogram", setShowSpectrogram)}
          />
        </div>
      </div>

      <div className="tanpura-studio-grid">
        <TanpuraSection
          title="Drone type"
          open={showDrone}
          onToggle={() => toggleVis("tanpuraShowDrone", setShowDrone)}
          summary={droneSummary}
        >
          <div className="chip-group" style={{ marginBottom: "0.75rem" }}>
            {TANPURA_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`chip ${mode === m.id ? "selected" : ""}`}
                onClick={() => {
                  setMode(m.id);
                  persistSettings({ tanpuraMode: m.id });
                  restartIfPlaying({ mode: m.id });
                }}
              >
                {m.label}
              </button>
            ))}
          </div>

          {mode === "single" && (
            <div className="field">
              <label>Drone swara</label>
              <CustomSelect
                value={singleNote}
                onChange={(idx) => {
                  const note = Number(idx);
                  setSingleNote(note);
                  persistSettings({ tanpuraSingleNote: note });
                  restartIfPlaying({ singleSemitone: note });
                }}
                options={TARGET_NOTES.map((n, i) => ({
                  value: i,
                  label: `${n.swar} — ${Math.round(swaraFrequency(saPitch, i))} Hz`,
                }))}
              />
            </div>
          )}

          <div className="field">
            <label>Your Sa pitch</label>
            <CustomSelect
              value={saPitch}
              onChange={async (hz) => {
                const pitch = Number(hz);
                setSaPitch(pitch);
                saveProfile({ ...profile, saPitch: pitch });
                engineRef.current?.setSa(pitch);
                restartIfPlaying();
              }}
              options={SA_PITCH_OPTIONS.map((o) => ({ value: o.hz, label: o.label }))}
            />
          </div>

          <div className="slider-field">
            <label><span>Master volume</span><span>{Math.round(volume * 100)}%</span></label>
            <input
              type="range"
              min={0.3}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => {
                const v = Number(e.target.value);
                setVolume(v);
                engineRef.current?.setVolume(v);
                persistSettings({ tanpuraVolume: v });
              }}
            />
          </div>
        </TanpuraSection>

        <TanpuraSection
          title="Jawari & room"
          open={showJawariRoom}
          onToggle={() => toggleVis("tanpuraShowJawariRoom", setShowJawariRoom)}
          summary={jawariSummary}
        >
          <div className="slider-field">
            <label><span>Jawari buzz</span><span>{Math.round(jawari * 100)}%</span></label>
            <input
              type="range"
              min={0.15}
              max={0.75}
              step={0.01}
              value={jawari}
              onChange={(e) => {
                const v = Number(e.target.value);
                setJawari(v);
                applyEngineLive({ jawari: v });
                persistSettings({ tanpuraJawari: v });
              }}
            />
          </div>
          <div className="chip-group">
            {ROOM_PRESETS.map((r) => (
              <button
                key={r.id}
                type="button"
                className={`chip ${room === r.id ? "selected" : ""}`}
                onClick={() => {
                  setRoom(r.id);
                  applyEngineLive({ room: r.id });
                  persistSettings({ tanpuraRoom: r.id });
                }}
              >
                {r.label}
              </button>
            ))}
          </div>
        </TanpuraSection>
      </div>

      {mode === "full" && (
        <TanpuraSection
          title="Per-string controls"
          open={showStrings}
          onToggle={() => toggleVis("tanpuraShowStrings", setShowStrings)}
          summary={`${stringControls.filter((s) => !s.muted).length}/4 strings active`}
        >
          <div className="tanpura-string-controls">
            {stringControls.map((s) => (
              <div key={s.id} className="tanpura-string-control-row">
                <button
                  type="button"
                  className={`tanpura-string-mute ${s.muted ? "muted" : ""}`}
                  onClick={() => updateString(s.id, { muted: !s.muted })}
                  aria-label={`${s.muted ? "Unmute" : "Mute"} ${s.label}`}
                >
                  {s.label}
                </button>
                <label className="tanpura-mini-label">
                  Vol
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={s.volume}
                    disabled={s.muted}
                    onChange={(e) => updateString(s.id, { volume: Number(e.target.value) })}
                  />
                </label>
                <label className="tanpura-mini-label">
                  Fine ¢
                  <input
                    type="range"
                    min={-30}
                    max={30}
                    step={1}
                    value={s.fineCents}
                    disabled={s.muted}
                    onChange={(e) => updateString(s.id, { fineCents: Number(e.target.value) })}
                  />
                </label>
              </div>
            ))}
          </div>
        </TanpuraSection>
      )}

      <TanpuraSection
        title="Shruti mic check"
        open={showShruti}
        onToggle={() => toggleVis("tanpuraShowShruti", setShowShruti)}
        summary={pitchMeta}
      >
        <TanpuraShrutiPanel targetHz={droneHz} enabled={showShruti} />
        <p className="tanpura-studio-meta">{pitchMeta}</p>
      </TanpuraSection>

      <TanpuraSection
        title="Practice focus"
        open={showPracticeFocus}
        onToggle={() => toggleVis("tanpuraShowPracticeFocus", setShowPracticeFocus)}
        summary={practiceSummary}
      >
        <div className="field">
          <label>Thaat practice (Part IV)</label>
          <CustomSelect
            value={thaatPractice}
            onChange={setThaatPractice}
            placeholder="General riyaz"
            options={[
              { value: "", label: "General riyaz" },
              ...THAAT_PRESETS.map((p) => ({ value: p.thaat, label: p.thaat })),
            ]}
          />
        </div>
        <div className="field">
          <label>Raga practice (Part V)</label>
          <CustomSelect
            value={ragaPractice}
            onChange={setRagaPractice}
            placeholder="Select raga…"
            options={[
              { value: "", label: "Select raga…" },
              ...RAGA_PRESETS.map((p) => ({ value: p.raga, label: p.raga })),
            ]}
          />
        </div>
        {ragaPractice && (
          <p className="tanpura-studio-hint">
            {RAGA_PRESETS.find((p) => p.raga === ragaPractice)?.tanpuraFocus}
          </p>
        )}
      </TanpuraSection>
    </div>
  );
}
