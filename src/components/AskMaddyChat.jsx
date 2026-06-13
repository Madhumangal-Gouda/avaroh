"use client";

import { useState, useRef, useEffect } from "react";
import { askGuruOffline } from "@/lib/guruFaq";

const GREETING =
  "Namaste! I'm Maddy. Ask about riyaz, pitch, raga, taal, meend, or breath — I'll guide you from the gurukul.";

const QUICK_PROMPTS = ["Tanpura", "Riyaz", "Meend", "Raga", "Taal"];

export default function AskMaddyChat({ open, onToggle, context }) {
  const [messages, setMessages] = useState([{ role: "assistant", text: GREETING }]);
  const [input, setInput] = useState("");
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  const send = (text) => {
    const q = (text ?? input).trim();
    if (!q) return;
    const answer = askGuruOffline(q);
    setMessages((m) => [...m, { role: "user", text: q }, { role: "assistant", text: answer }]);
    setInput("");
  };

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onToggle();
    };
    document.addEventListener("keydown", onKey);
    inputRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onToggle]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  return (
    <>
      {!open && (
        <button
          type="button"
          className="maddy-fab"
          onClick={onToggle}
          aria-label="Ask Maddy"
        >
          <span className="maddy-fab-icon" aria-hidden="true">🎵</span>
          <span className="maddy-fab-label">Ask Maddy</span>
        </button>
      )}

      {open && (
        <div className="maddy-chat-root" role="dialog" aria-modal="true" aria-label="Ask Maddy">
          <button type="button" className="maddy-chat-backdrop" onClick={onToggle} aria-label="Close chat" />
          <div className="maddy-chat-panel">
            <header className="maddy-chat-header">
              <div className="maddy-chat-identity">
                <span className="maddy-chat-avatar" aria-hidden="true">🎵</span>
                <div>
                  <strong className="maddy-chat-title">Ask Maddy</strong>
                  <p className="maddy-chat-sub">Your riyaz guide</p>
                </div>
              </div>
              <button type="button" className="maddy-chat-close" onClick={onToggle} aria-label="Close">
                ✕
              </button>
            </header>

            <div className="maddy-chat-body" ref={bodyRef}>
              {messages.map((msg, i) => (
                <div key={i} className={`maddy-bubble maddy-bubble-${msg.role}`}>
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="maddy-chat-chips">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="maddy-chip"
                  onClick={() => send(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>

            <footer className="maddy-chat-footer">
              <input
                ref={inputRef}
                className="input maddy-chat-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={context ? `Ask about ${context}…` : "Your question…"}
                onKeyDown={(e) => e.key === "Enter" && send()}
              />
              <button type="button" className="btn btn-primary maddy-chat-send" onClick={() => send()}>
                Send
              </button>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
