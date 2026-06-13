/** Guided vocal warm-up sequence for riyaz — used by VoiceExerciseGuide. */
export const VOICE_WARMUP = [
  {
    id: "breath",
    title: "Diaphragmatic breath",
    durationSec: 45,
    instruction: "Hand on belly. Inhale 4 counts — belly rises. Exhale 6 counts. No shoulder lift.",
    register: "—",
  },
  {
    id: "mandra-sa",
    title: "Mandra Sa hum",
    durationSec: 30,
    instruction: "Low Sa with tanpura. Feel chest vibration. Soft — no throat push.",
    register: "Mandra",
  },
  {
    id: "madhya-sa",
    title: "Madhya Sa hum",
    durationSec: 30,
    instruction: "Middle Sa. Open throat, relaxed jaw. Match tanpura exactly.",
    register: "Madhya",
  },
  {
    id: "lip-trill",
    title: "Gentle lip trill / humming",
    durationSec: 30,
    instruction: "Loose lips or closed-mouth hum on Sa. Keeps airflow free before sargam.",
    register: "Madhya",
  },
  {
    id: "slow-sargam",
    title: "Slow sargam ascent",
    durationSec: 60,
    instruction: "S R G M P — one swara per breath if needed. Clarity over speed.",
    register: "Madhya",
  },
  {
    id: "meend-sa-pa",
    title: "Meend Sa ↔ Pa",
    durationSec: 45,
    instruction: "Glide slowly Sa to Pa and back. Feel every shruti between — no jumps.",
    register: "Madhya",
  },
  {
    id: "sustain-sa",
    title: "Sustained Sa",
    durationSec: 20,
    instruction: "Hold Sa on one breath without strain. Note your time — goal 30+ sec over months.",
    register: "Madhya",
  },
];

export const WARMUP_TOTAL_SEC = VOICE_WARMUP.reduce((a, s) => a + s.durationSec, 0);

/** Post-riyaz cool-down (optional). */
export const VOICE_COOLDOWN = [
  {
    id: "silent-breath",
    title: "Silent breathing",
    durationSec: 30,
    instruction: "Return to natural breath. No singing.",
    register: "—",
  },
  {
    id: "gentle-hum",
    title: "Gentle Sa hum down",
    durationSec: 20,
    instruction: "One soft Sa, then rest. Voice thanks you.",
    register: "Madhya",
  },
];
