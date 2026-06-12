const FAQ = [
  {
    keys: ["tanpura", "drone", "shruti"],
    answer:
      "Set your Sa to a comfortable pitch for your voice. Start the tanpura, hum Sa for 10 minutes daily before sargam. Shruti shuddhi (pitch purity) is the foundation — never rush past it.",
  },
  {
    keys: ["komal ga", "sharp", "flat", "pitch", "cents"],
    answer:
      "If a note goes sharp, relax your throat and jaw — imagine the note melting downward. If flat, support from the diaphragm and lift the soft palate. Always approach difficult notes via meend (glide) from Sa, never by jumping.",
  },
  {
    keys: ["riyaz", "practice", "daily", "schedule"],
    answer:
      "One hour daily beats five hours on weekends. Beginner riyaz: 10 min shruti + 15 min sargam + 15 min alankars + 15 min listening + 15 min raga (when ready). Practice at the same time each day.",
  },
  {
    keys: ["meend", "glide", "ornament"],
    answer:
      "Meend is the smooth glide between notes — the most important ornament for beginners. Spend 3 months on meend before gamak or murki. Slide slowly through every shruti between two notes.",
  },
  {
    keys: ["raga", "yaman", "bhairav", "bhairavi"],
    answer:
      "Learn one Raga deeply before moving to the next. Start with Yaman (evening, tivra Ma). Study its pakad (signature phrase), aroha, avaroha, and listen to 5 master recordings before singing.",
  },
  {
    keys: ["taal", "teentaal", "ektaal", "rhythm", "sam"],
    answer:
      "Teentaal has 16 beats — clap on 1, 5, 13 and wave on 9 (khali). Always land on Sam (beat 1). Practice clapping Teentaal for 10 minutes daily before singing with rhythm.",
  },
  {
    keys: ["breath", "voice", "hoarse", "strain"],
    answer:
      "Breathe from the diaphragm, not the chest. Never sing when hoarse — rest completely. Warm up slowly from low notes. Cold water before practice harms the voice. Steam and rest are your best remedies.",
  },
  {
    keys: ["alankar", "sargam", "scale"],
    answer:
      "Practice alankars very slowly with tanpura on. Only increase speed when every note is pitch-perfect. Cover all three saptaks (Mandra, Madhya, Taar) gradually — never force upper notes.",
  },
];

export function askGuruOffline(question) {
  const q = question.toLowerCase();
  for (const item of FAQ) {
    if (item.keys.some((k) => q.includes(k))) return item.answer;
  }
  return "Focus on shruti shuddhi with tanpura, daily riyaz, and deep listening (shravan). Ask about: tanpura, riyaz, meend, raga, taal, breath, or alankar for specific guidance.";
}
