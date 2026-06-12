"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { saveRecording, listRecordings, deleteRecording, formatDuration, blobUrl } from "@/lib/recordings";

export default function RecordingsPanel() {
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [label, setLabel] = useState("");
  const [items, setItems] = useState([]);
  const [playingId, setPlayingId] = useState(null);
  const [error, setError] = useState("");

  const mediaRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const audioRef = useRef(null);
  const startTimeRef = useRef(0);

  const load = useCallback(async () => {
    try {
      setItems(await listRecordings());
    } catch {
      setError("Could not load recordings.");
    }
  }, []);

  useEffect(() => {
    load();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      audioRef.current?.pause();
    };
  }, [load]);

  const stopTracks = () => {
    mediaRef.current?.getTracks().forEach((t) => t.stop());
    mediaRef.current = null;
  };

  const startRecording = async () => {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRef.current = stream;
      const mime = MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "audio/mp4";
      const recorder = new MediaRecorder(stream, { mimeType: mime });
      chunksRef.current = [];
      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      recorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: mime });
        const durationSec = (Date.now() - startTimeRef.current) / 1000;
        if (durationSec >= 1) {
          await saveRecording({ blob, label: label.trim() || "Riyaz recording", durationSec });
          setLabel("");
          await load();
        }
        stopTracks();
      };
      recorderRef.current = recorder;
      startTimeRef.current = Date.now();
      recorder.start(250);
      setRecording(true);
      setElapsed(0);
      timerRef.current = setInterval(() => setElapsed(Math.floor((Date.now() - startTimeRef.current) / 1000)), 500);
    } catch {
      setError("Microphone permission required.");
    }
  };

  const stopRecording = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRecording(false);
    recorderRef.current?.stop();
    recorderRef.current = null;
  };

  const playItem = (item) => {
    audioRef.current?.pause();
    const audio = new Audio(blobUrl(item.blob));
    audioRef.current = audio;
    setPlayingId(item.id);
    audio.play();
    audio.onended = () => setPlayingId(null);
  };

  const removeItem = async (id) => {
    if (playingId === id) { audioRef.current?.pause(); setPlayingId(null); }
    await deleteRecording(id);
    await load();
  };

  return (
    <div>
      <div className="card card-accent">
        <h2 className="card-title">Record riyaz</h2>
        <p className="card-sub">Saved on device only — never uploaded.</p>
        <input className="input" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Label e.g. Raga Yaman alap" disabled={recording} style={{ marginBottom: "0.75rem" }} />
        {!recording ? (
          <button type="button" className="btn btn-primary" onClick={startRecording}>Start recording</button>
        ) : (
          <button type="button" className="btn btn-secondary" onClick={stopRecording}>Stop · {formatDuration(elapsed)}</button>
        )}
        {error && <p style={{ color: "var(--saffron)", fontSize: "0.85rem", marginTop: "0.5rem" }}>{error}</p>}
      </div>
      <div className="card">
        <h3 className="card-title" style={{ fontSize: "1rem" }}>Your recordings ({items.length})</h3>
        {items.length === 0 && <p className="empty-state">No recordings yet.</p>}
        {items.map((item) => (
          <div key={item.id} className="ref-item" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
            <div>
              <div className="ref-title">{item.label}</div>
              <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{new Date(item.date).toLocaleString()} · {formatDuration(item.durationSec)}</div>
            </div>
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => playItem(item)}>{playingId === item.id ? "Playing" : "Play"}</button>
              <button type="button" className="btn btn-sm btn-ghost" onClick={() => removeItem(item.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
