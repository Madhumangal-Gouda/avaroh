export const CONCEPTS = {
  thaat: {
    title: "Thaat (थाट)",
    summary: "A parent scale system — 10 thaats classify most Hindustani ragas.",
    what: "Thaat is NOT a raga you perform. It is a theoretical grouping of 7 swaras (like a scale template). Bhatkhande created 10 thaats to organize hundreds of ragas.",
    whenToUse: [
      "When learning which ragas are related (Yaman & Bhupali both come from Kalyan thaat family)",
      "When understanding which swaras define a raga family",
      "In exams and theory — not during performance improvisation",
    ],
    whereNot: "You do NOT sing 'Thaat Kalyan' in concert — you sing Raga Yaman, which belongs to Kalyan thaat.",
    thaats: [
      { name: "Bilawal", swaras: "All shuddha", ragas: "Bilawal, Bhoopali (related)" },
      { name: "Kalyan", swaras: "Tivra Ma", ragas: "Yaman, Bhupali, Shuddha Sarang" },
      { name: "Khamaj", swaras: "Komal Ni", ragas: "Desh, Khamaj, Jhinjhoti" },
      { name: "Bhairav", swaras: "Komal Re & Dha", ragas: "Bhairav, Ahir Bhairav" },
      { name: "Kafi", swaras: "Komal Ga & Ni", ragas: "Kafi, Bhimpalasi, Dhani" },
      { name: "Bhairavi", swaras: "r g d n komal", ragas: "Bhairavi, Mishra Bhairavi" },
    ],
  },
  raga: {
    title: "Raga (राग)",
    summary: "A living melodic personality — rules, emotion, and time of day.",
    what: "Raga = specific swaras + aroha/avaroha + pakad (signature phrase) + vadi/samvadi + prescribed time + rasa (emotion). It is NOT just a scale.",
    whenToUse: [
      "Alap & khayal performance — the raga is your entire world for that piece",
      "Daily riyaz — practice ONE raga deeply for weeks",
      "Choosing repertoire — match time of day (Yaman at evening, Bhairav at dawn)",
    ],
    practiceOrder: "Shravan (listen) → Alap slow → Pakad → Bandish → Improvisation",
  },
  alankar: {
    title: "Alankar (अलंकार)",
    summary: "Melodic exercises — gym for your voice and pitch.",
    what: "Fixed swara patterns (S R G M, S R G R S, etc.) sung with tanpura. Builds muscle memory and shruti shuddhi.",
    whenToUse: [
      "Every riyaz — first 5 minutes after Sa matching",
      "Before learning a new raga — clean sargam first",
      "When pitch breaks — slow alankars, not fast taans",
    ],
    whereNot: "Never in performance — alankars are practice only. In concert you sing raga phrases, not exercises.",
    examples: ["S R G M P D N S", "S R G R S | R G M G R", "G R S R G M (turn pattern)"],
  },
  laya: {
    title: "Laya (लय)",
    summary: "Tempo and rhythmic feel — vilambit, madhya, drut.",
    what: "Laya is the speed at which music flows. Same tala can feel slow (vilambit) or fast (drut).",
    whenToUse: [
      "Vilambit — alap, slow khayal, emotional depth (Darbari, Yaman alap)",
      "Madhya — medium bandish, learning phase",
      "Drut — fast khayal, taans, tarana",
      "Layakari — doubling/tripling note speed within same tala",
    ],
    tip: "Land on Sam (beat 1) always — laya game is useless without sam alignment.",
  },
  taal: {
    title: "Tala (ताल)",
    summary: "Rhythmic cycle — the grid within which you improvise.",
    what: "Repeating beat cycle (matras). Has Sam (beat 1), khali (empty clap), and vibhags (groups).",
    whenToUse: [
      "Teentaal (16) — most khayal, drut compositions",
      "Ektaal (12) — vilambit khayal",
      "Keherwa (8) — bhajan, thumri, light songs",
      "Rupak (7) — tarana, some bandishes, folk-classical",
      "Dadra (6) — dadra, thumri",
    ],
    practice: "Clap tala 5 min daily BEFORE singing with rhythm.",
  },
};

export const SAMPLE_REFERENCES = [
  {
    category: "raga",
    raga: "Yaman",
    thaat: "Kalyan",
    taal: "Teentaal / Ektaal",
    items: [
      {
        title: "Classical Khayal in Yaman",
        artist: "Pandit Jasraj / Ustad Rashid Khan",
        type: "Khayal",
        note: "The gold standard for learning evening raga Yaman — vilambit then drut.",
      },
      {
        title: "Om Jai Jagdish Hare (devotional)",
        artist: "Various",
        type: "Bhajan",
        note: "Popular bhajan often sung in Yaman ang — good beginner listening.",
      },
      {
        title: "Chadhat Ankhiyan (thumri ang)",
        artist: "Girija Devi / Siddheshwari Devi",
        type: "Thumri",
        note: "Semi-classical; uses Yaman/Kalyan scale with emotional bol-banav.",
      },
    ],
  },
  {
    category: "raga",
    raga: "Bhairav",
    thaat: "Bhairav",
    taal: "Teentaal / Ektaal",
    items: [
      {
        title: "Raga Bhairav — Vocal",
        artist: "Pandit Bhimsen Joshi",
        type: "Khayal",
        note: "Dawn raga — listen for andolan on komal Re and Dha.",
      },
      {
        title: "Jago Mohan Pyaare",
        artist: "Various bhajan",
        type: "Bhajan",
        note: "Morning bhajan in Bhairav family — common in temples at dawn.",
      },
    ],
  },
  {
    category: "raga",
    raga: "Bhairavi",
    thaat: "Bhairavi",
    taal: "Teentaal / Keherwa",
    items: [
      {
        title: "Concert closing Bhairavi",
        artist: "Any major vocalist",
        type: "Khayal / Thumri",
        note: "Traditionally ends concerts — warm, farewell mood.",
      },
      {
        title: "Babul Mora Naihar",
        artist: "K.L. Saigal / classical versions",
        type: "Thumri",
        note: "Famous thumri in Bhairavi — emotional, accessible.",
      },
    ],
  },
  {
    category: "raga",
    raga: "Desh",
    thaat: "Khamaj",
    taal: "Keherwa / Teentaal",
    items: [
      {
        title: "Vande Mataram",
        artist: "Classical / patriotic",
        type: "Composition",
        note: "National song set in Raga Desh — monsoon, longing rasa.",
      },
      {
        title: "Raga Desh — Monsoon",
        artist: "Pandit Hariprasad Chaurasia",
        type: "Instrumental / Vocal ref",
        note: "Light, playful monsoon character — M P N leap is signature.",
      },
    ],
  },
  {
    category: "raga",
    raga: "Bhoopali",
    thaat: "Bilawal (pentatonic)",
    taal: "Teentaal",
    items: [
      {
        title: "Raga Bhoopali",
        artist: "Pandit Hariprasad Chaurasia",
        type: "Alap + composition",
        note: "5-note raga — perfect for pitch purity practice.",
      },
    ],
  },
  {
    category: "taal",
    raga: "Any",
    thaat: "—",
    taal: "Teentaal (16 beats)",
    items: [
      {
        title: "Most Khayal bandishes",
        artist: "All gharanas",
        type: "Khayal",
        note: "Default tala for Hindustani vocal — clap 1,5,13 wave 9.",
      },
      {
        title: "Drut khayal & taans",
        artist: "Pandit Bhimsen Joshi",
        type: "Khayal",
        note: "Fast compositions almost always Teentaal.",
      },
    ],
  },
  {
    category: "taal",
    raga: "Any",
    thaat: "—",
    taal: "Ektaal (12 beats)",
    items: [
      {
        title: "Vilambit Khayal",
        artist: "Ustad Amir Khan / Kishori Amonkar",
        type: "Khayal",
        note: "Slow khayal — 12 beats give space for long alap phrases.",
      },
    ],
  },
  {
    category: "taal",
    raga: "Tarana",
    thaat: "—",
    taal: "Rupak (7 beats)",
    items: [
      {
        title: "Tarana compositions",
        artist: "Pandit Jasraj / Ustad Rashid Khan",
        type: "Tarana",
        note: "Many taranas use Rupak — fast syllables dir tom na. Sam is khali (wave on 1).",
      },
      {
        title: "Bhajan in Rupak",
        artist: "Various",
        type: "Bhajan",
        note: "Some Krishna bhajans and light classical pieces in 7 beats.",
      },
    ],
  },
  {
    category: "taal",
    raga: "Thumri / Bhajan",
    thaat: "—",
    taal: "Keherwa (8 beats)",
    items: [
      {
        title: "Bhajans & film semi-classical",
        artist: "Various",
        type: "Bhajan",
        note: "Most popular bhajans — Dha Ge Na Ti | Na Ka Dhi Na.",
      },
      {
        title: "Thumri in Keherwa",
        artist: "Girija Devi",
        type: "Thumri",
        note: "Light classical — emotional, lyrical.",
      },
    ],
  },
  {
    category: "taal",
    raga: "Dadra / Thumri",
    thaat: "—",
    taal: "Dadra (6 beats)",
    items: [
      {
        title: "Dadra compositions",
        artist: "Begum Akhtar / Shobha Gurtu",
        type: "Dadra",
        note: "6-beat cycle — tender, folk-classical feel.",
      },
    ],
  },
];

export const GUIDE_TABS = [
  { id: "concepts", label: "How to Use" },
  { id: "ragas", label: "Ragas & Songs" },
  { id: "taals", label: "Taals & Songs" },
];

export function getRagaReferences() {
  return SAMPLE_REFERENCES.filter((r) => r.category === "raga");
}

export function getTaalReferences() {
  return SAMPLE_REFERENCES.filter((r) => r.category === "taal");
}
