/** Book chapters 71–125 for Phase 2 curriculum generator */

function ch(num, partId, type, title, icon, tags, blocks, quizExtra, widget) {
  const id = `ch-${String(num).padStart(3, "0")}`;
  const exBlock = (blocks.exercises || []).map((e) => `• ${e}`).join("\n");
  const listenBlock = (blocks.listening || []).map((l) => `• **${l}**`).join("\n");
  const sections = [
    {
      id: "intro",
      title: blocks.introTitle || "Introduction",
      content: blocks.intro,
    },
    {
      id: "detail",
      title: blocks.detailTitle || "Technique & Context",
      content: blocks.detail || blocks.intro,
    },
  ];
  if (exBlock) {
    sections.push({
      id: "practice",
      title: "Practice",
      content: `**Exercises:**\n${exBlock}${widget ? `\n\n{{widget:${widget}}}` : ""}`,
    });
  } else if (widget) {
    sections.push({ id: "practice", title: "Practice", content: `{{widget:${widget}}}` });
  }
  if (listenBlock) {
    sections.push({ id: "listening", title: "Listening", content: listenBlock });
  }
  return {
    id,
    partId,
    number: num,
    type,
    title,
    duration: "22 min",
    icon,
    tags,
    sections,
    quiz: [
      quizExtra,
      { q: "Regular riyaz matters because:", options: ["Music is memorized once", "Technique builds over months", "Only talent counts", "Skip fundamentals"], correct: 1 },
      { q: "Use tanpura when practicing:", options: ["Never", "For pitch reference", "Only in concerts", "Only for tabla"], correct: 1 },
    ],
    ragaMeta: null,
    listening: (blocks.listening || []).map((t) => ({ title: t, artist: "", notes: "" })),
  };
}

export const PART07 = [
  ch(71, "part-07", "lesson", "Meend", "〰️", ["ornament", "meend"], {
    intro: "**Meend** (मींद) is a smooth glide between two swaras — the foundation of Hindustani vocal expression.\n\nWithout meend, sargam sounds mechanical. With meend, the raga breathes.",
    detail: "**Technique:** Connect swaras in one breath without re-articulating each note. Start slowly S→R, R→G, G→M on tanpura.\n\n**Context:** Essential in alap, bandish, and thumri. Bhairav family uses meend on komal swaras.\n\n**Common mistake:** Breaking the glide into two separate notes.",
    exercises: ["S→G meend in madhya saptak — 5 min daily", "R→M→P slow glide landing on Sam", "Listen to Jasraj meend in Yaman before imitating"],
    introTitle: "What is Meend?",
  }, { q: "Meend is:", options: ["Smooth glide between notes", "A tala", "Fast taan", "Tabla bol"], correct: 0 }, "ornament-drill:meend"),
  ch(72, "part-07", "lesson", "Gamak", "〰️", ["ornament", "gamak"], {
    intro: "**Gamak** (गमक) is rapid oscillation around a swara — intensity and ornament density.",
    detail: "**Technique:** Faster than andolan; used in drut taans and certain gharana styles.\n\n**Context:** Kirana and Jaipur styles use gamak prominently. Begin after meend is stable.",
    exercises: ["Practice gamak on Sa only — 2 min", "Compare gamak vs andolan on komal Re in Bhairav"],
  }, { q: "Gamak is:", options: ["Slow glide", "Rapid oscillation", "Grace note", "Rest"], correct: 1 }, "ornament-drill:gamak"),
  ch(73, "part-07", "lesson", "Murki", "🌀", ["ornament", "murki"], {
    intro: "**Murki** (मुर्की) is a quick turn of 3–4 notes — a decorative flourish.",
    detail: "**Technique:** Light, precise clusters like G R S or M G R. Never heavy in vilambit alap early on.",
    exercises: ["G R S murki slowly, then medium speed", "Use in drut bandish only after vilambit secure"],
  }, { q: "Murki involves:", options: ["One note only", "Quick turn of 3–4 notes", "Silence", "Tala cycle"], correct: 1 }, "ornament-drill:murki"),
  ch(74, "part-07", "lesson", "Kan Swar", "·", ["ornament", "kan"], {
    intro: "**Kan swar** (कण स्वर) is a grace note — a flick into the main swara from adjacent note.",
    detail: "**Technique:** Yaman approaches Re and Ga from Ni below using kan. Very short, not a full meend.",
    exercises: ["N→R kan in Yaman pakad", "D→P kan in fast sargam"],
  }, { q: "Kan swar is:", options: ["Grace note approach", "Full octave jump", "Tala sam", "Meend only"], correct: 0 }, "ornament-drill:kan"),
  ch(75, "part-07", "lesson", "Sparsh", "👆", ["ornament", "sparsh"], {
    intro: "**Sparsh** (स्पर्श) — touching a note lightly without sustaining it.",
    detail: "**Context:** More common in instrumental playing; vocalists use sparingly for emphasis.",
    exercises: ["Touch Ma briefly between G and P in sargam"],
  }, { q: "Sparsh means:", options: ["Light touch on a note", "Long sustain", "Silence", "Taan"], correct: 0 }, "ornament-drill:sparsh"),
  ch(76, "part-07", "lesson", "Krintan", "✂️", ["ornament", "krintan"], {
    intro: "**Krintan** — cutting between notes with sharp articulation.",
    detail: "**Context:** Rhythmic ornament in drut passages; advanced technique.",
    exercises: ["Slow krintan S R G R S before speed"],
  }, { q: "Krintan involves:", options: ["Sharp cuts between notes", "Only meend", "Silence", "Drone"], correct: 0 }, "ornament-drill:krintan"),
  ch(77, "part-07", "lesson", "Andolan", "🌊", ["ornament", "andolan"], {
    intro: "**Andolan** (अंडोलन) is gentle oscillation on a swara — essential in Bhairav and Bhairavi.",
    detail: "**Technique:** Slow wavering on komal Re and Dha in Bhairav — not fast gamak.\n\n> Part V Ch 30 Bhairav — andolan is mandatory on komal Re/Dha.",
    exercises: ["Hold komal Re with andolan 30 seconds", "Bhairav pakad G r S with andolan"],
  }, { q: "Andolan in Bhairav is on:", options: ["Sa and Pa", "Komal Re and Dha", "Tivra Ma", "Ni only"], correct: 1 }, "ornament-drill:andolan"),
  ch(78, "part-07", "lesson", "Khatka", "⚡", ["ornament", "khatka"], {
    intro: "**Khatka** — sudden accent or bite on a swara within fast passage.",
    detail: "**Context:** Drut taans and tarana; use after layakari fundamentals.",
    exercises: ["Light khatka on Ga in drut sargam"],
  }, { q: "Khatka is used mainly in:", options: ["Vilambit alap only", "Fast passages", "Silence", "Tuning"], correct: 1 }, "ornament-drill:khatka"),
  ch(79, "part-07", "lesson", "Zamzama", "🔀", ["ornament", "zamzama"], {
    intro: "**Zamzama** — cascading ornament linking multiple swaras in quick succession.",
    detail: "**Context:** Advanced khayal and tarana ornament; gharana-specific flavours.",
    exercises: ["Study zamzama in Rashid Khan recordings before attempting"],
  }, { q: "Zamzama is:", options: ["Cascading quick ornaments", "Single note hold", "Tala khali", "Alap only"], correct: 0 }, "ornament-drill:zamzama"),
];

export const PART08 = [
  ch(80, "part-08", "lesson", "Dhrupad", "🕉️", ["gayaki", "dhrupad"], {
    intro: "**Dhrupad** is the oldest surviving form of Hindustani vocal music — austere, meditative, temple and court origins.",
    detail: "**Structure:** Alap in nom-tom bols, then composition in Chautal/Dhamar.\n\n**Style:** Minimal ornament, maximum resonance. Related to Part X instruments and Part VI Dhamar tala.",
    listening: ["Ustad F. Wasifuddin Dagar — Dhrupad alap", "Pandit Uday Bhawalkar"],
  }, { q: "Dhrupad is:", options: ["Oldest classical vocal form", "Film song form", "Carnatic only", "Tabla solo"], correct: 0 }),
  ch(81, "part-08", "lesson", "Dhamar", "🎪", ["gayaki", "dhamar"], {
    intro: "**Dhamar** — Holi festival form in 14-beat Dhamar tala, swinging dhamar ang.",
    detail: "**Link:** Part VI Ch 65 Dhamar tala · Part VIII dhrupad family.\n\n**Character:** Playful, rhythmic, devotional.",
    listening: ["Dhrupad dhamar in Holi tradition"],
  }, { q: "Dhamar uses which tala?", options: ["Teentaal", "Dhamar 14-beat", "Dadra", "Rupak only"], correct: 1 }),
  ch(82, "part-08", "lesson", "Khayal", "🎤", ["gayaki", "khayal"], {
    intro: "**Khayal** (ख़याल) — dominant Hindustani vocal form: vilambit then drut, bandish-based improvisation.",
    detail: "**Structure:** Alap → Vilambit khayal (Ektaal/Tilwada) → Drut khayal (Teentaal) → optional Tarana.\n\n{{illustration:khayal-structure}}\n\n**Bandish:** Sthayi (lower) + Antara (upper). Always return to bandish mukhda.",
    listening: ["Bhimsen Joshi — vilambit Yaman", "Rashid Khan — drut khayal"],
  }, { q: "Khayal bandish has:", options: ["Sthayi and Antara", "Only tabla", "No raga", "English lyrics"], correct: 0 }),
  ch(83, "part-08", "lesson", "Tarana", "🔮", ["gayaki", "tarana"], {
    intro: "**Tarana** — fast syllables (nom, tom, dir, tan) instead of poetry; Amir Khusrau tradition.",
    detail: "**Purpose:** Speed, rhythm, breath control. Master vilambit khayal first.\n\n**Bols:** nom · tom · dim · tanom · yalali — gharana variations.",
    listening: ["Jasraj tarana", "Shruti Sadolikar tarana"],
  }, { q: "Tarana uses:", options: ["Abstract syllables", "Sanskrit poetry only", "English", "Silence"], correct: 0 }),
  ch(84, "part-08", "lesson", "Tappa", "🏃", ["gayaki", "tappa"], {
    intro: "**Tappa** — Punjabi-origin form with rapid, jumping passages and irregular phrasing.",
    detail: "**Character:** Virtuosic, playful. Associated with Gwalior and Punjabi styles.",
    listening: ["Gwalior tappa recordings"],
  }, { q: "Tappa is known for:", options: ["Slow alap only", "Fast jumping passages", "No rhythm", "Carnatic"], correct: 1 }),
  ch(85, "part-08", "lesson", "Thumri", "💃", ["gayaki", "thumri"], {
    intro: "**Thumri** — semi-classical shringara expression, bol-banav (playing with lyrics).",
    detail: "**Tala:** Teentaal, Ektaal, or Deepchandi. Emphasis on one word stretched across many swaras.\n\n**Artists:** Girija Devi, Siddheshwari Devi.",
    listening: ["Girija Devi thumri in Khamaj ang"],
  }, { q: "Thumri emphasizes:", options: ["Lyric expression", "Only speed", "No emotion", "Harmony"], correct: 0 }),
  ch(86, "part-08", "lesson", "Dadra", "🌸", ["gayaki", "dadra"], {
    intro: "**Dadra** — six-beat light classical form, folk tenderness.",
    detail: "**Link:** Part VI Ch 63 Dadra tala.\n\n**Mood:** Intimate, lyrical — lighter than khayal.",
    listening: ["Dadra in Raag Khamaj"],
  }, { q: "Dadra is in:", options: ["6-beat tala", "16-beat only", "No tala", "Carnatic"], correct: 0 }),
  ch(87, "part-08", "lesson", "Bhajan", "🙏", ["gayaki", "bhajan"], {
    intro: "**Bhajan** — devotional song; accessible entry to classical swara and raga ang.",
    detail: "**Practice:** Often Keherwa tala. Good for building repertoire and public performance confidence.",
    listening: ["Bhimsen Joshi bhajans"],
  }, { q: "Bhajan is primarily:", options: ["Devotional song", "Tabla solo", "Dhrupad only", "Film only"], correct: 0 }),
];

export const PART09 = [
  ch(88, "part-09", "lesson", "Alaap", "🌅", ["improvisation", "alap"], {
    intro: "**Alaap** — free rhythm exploration of raga before tabla enters.",
    detail: "**Method:** Unfold swaras slowly; establish vadi/samvadi; nom-tom in dhrupad ang.\n\n{{widget:improv-lab:alap}}",
    exercises: ["5 min alap on one raga — no rhythm", "Record and check vadi emphasis"],
  }, { q: "Alaap is sung:", options: ["Without tala", "Only in drut", "Without raga", "In English"], correct: 0 }, "improv-lab:alap"),
  ch(89, "part-09", "lesson", "Bol Alaap", "📣", ["improvisation", "bol-alap"], {
    intro: "**Bol alap** — rhythmic alap using akar or nom-tom syllables with implicit pulse.",
    detail: "**Bridge:** Between free alap and bandish. Builds laya sense before full tabla.",
    exercises: ["Nom-tom on Sa–Pa–Sa with internal Teentaal count"],
  }, { q: "Bol alap uses:", options: ["Rhythmic syllables in alap", "Only tabla", "Film lyrics", "Silence"], correct: 0 }, "improv-lab:bol-alap"),
  ch(90, "part-09", "lesson", "Sargam Improvisation", "🎵", ["improvisation", "sargam"], {
    intro: "**Sargam** improvisation — singing swara names in rhythmic patterns within bandish.",
    detail: "**Practice:** Teentaal sargam on bandish mukhda, landing on Sam.",
    exercises: ["S R G M in dugun on Teentaal", "Return to bandish sthayi after sargam"],
  }, { q: "Sargam improv uses:", options: ["Swara names rhythmically", "English words", "Only silence", "Tabla bols only"], correct: 0 }, "improv-lab:sargam"),
  ch(91, "part-09", "lesson", "Bol Taan", "🗣️", ["improvisation", "bol-taan"], {
    intro: "**Bol taan** — fast passages using bandish lyrics or akar in rhythmic runs.",
    detail: "**Link:** Extends Part III palte and Part IX layakari.",
    exercises: ["One bol taan phrase per bandish mukhda"],
  }, { q: "Bol taan uses:", options: ["Lyric syllables in fast runs", "Only tabla", "No rhythm", "Carnatic"], correct: 0 }, "improv-lab:bol-taan"),
  ch(92, "part-09", "lesson", "Sapaat Taan & Layakari", "⚡", ["improvisation", "taan"], {
    intro: "**Sapaat taan** — straight fast runs on swaras. **Layakari** — barabar, dugun, tigun, chaugun subdivisions.",
    detail: "**Tihai:** Phrase sung 3 times ending on Sam — satisfying rhythmic resolution.\n\n{{widget:improv-lab:taan}}",
    exercises: ["Barabar then dugun S R G M on Teentaal", "Simple 3-beat tihai on Pa→Sa"],
  }, { q: "Layakari dugun means:", options: ["Two notes per beat", "Half speed", "No tala", "One note only"], correct: 0 }, "improv-lab:taan"),
];

export const PART10 = [
  ch(93, "part-10", "reference", "Tanpura", "🎵", ["instrument", "tanpura"], {
    intro: "**Tanpura** — drone instrument anchoring Sa and Pa for vocal/instrumental riyaz.",
    detail: "**Tuning:** Pa–Sa–Sa–Sā (5-string) or Ma/Sa variants.\n\n**Jivari:** Buzzing bridge resonance — the soul of the drone.\n\n> **Studio:** Tanpura tab — set your Sa pitch and practice.",
    exercises: ["Calibrate Sa in Studio before every session", "Listen to jawari quality — steady not wavering"],
  }, { q: "Tanpura provides:", options: ["Shruti drone", "Tabla rhythm", "Lyrics", "Harmony chords"], correct: 0 }),
  ch(94, "part-10", "reference", "Tabla", "🥁", ["instrument", "tabla"], {
    intro: "**Tabla** — paired drums (dayan + bayan) providing tala for Hindustani music.",
    detail: "**For vocalists:** Understand sam, khali, and basic bols — communicate with accompanist.\n\n**Link:** Part VI tala chapters.",
    exercises: ["Clap tala while listening to tabla solo", "Identify sam in khayal recording"],
  }, { q: "Tabla player's role includes:", options: ["Following singer to sam", "Ignoring tala", "Playing melody", "Drone only"], correct: 0 }),
  ch(95, "part-10", "reference", "Harmonium", "🎹", ["instrument", "harmonium"], {
    intro: "**Harmonium** — reed keyboard used for sargam reference and accompaniment.",
    detail: "{{illustration:harmonium}}\n\n**For vocalists:** Learn sargam on harmonium for pitch clarity — not a substitute for ear training.",
    exercises: ["Match harmonium Sa to tanpura Sa"],
  }, { q: "Harmonium helps with:", options: ["Sargam pitch reference", "Tabla solos", "Drone replacement only", "Film mixing"], correct: 0 }),
  ch(96, "part-10", "reference", "Sitar", "🎸", ["instrument", "sitar"], {
    intro: "**Sitar** — iconic plucked string instrument; Vilayat Khan and Ravi Shankar lineages.",
    detail: "**Vocalist relevance:** Listen to sitar for meend and raga exposition reference.",
    listening: ["Ustad Vilayat Khan — Yaman", "Pandit Ravi Shankar"],
  }, { q: "Sitar is primarily:", options: ["Plucked string instrument", "Drum", "Flute", "Voice"], correct: 0 }),
  ch(97, "part-10", "reference", "Sarod", "🎻", ["instrument", "sarod"], {
    intro: "**Sarod** — fretless sarod with deep resonance; Amjad Ali Khan tradition.",
    listening: ["Ustad Amjad Ali Khan"],
  }, { q: "Sarod is:", options: ["Fretless plucked instrument", "Flute", "Tabla", "Tanpura"], correct: 0 }),
  ch(98, "part-10", "reference", "Sarangi", "🎻", ["instrument", "sarangi"], {
    intro: "**Sarangi** — bowed instrument mimicking vocal nuance; accompaniment and solo.",
    listening: ["Ustad Sultan Khan sarangi"],
  }, { q: "Sarangi is known for:", options: ["Vocal-like expression", "Percussion", "Drone only", "Carnatic"], correct: 0 }),
  ch(99, "part-10", "reference", "Santoor", "🎼", ["instrument", "santoor"], {
    intro: "**Santoor** — hammered dulcimer; Shivkumar Sharma popularized in Hindustani context.",
    listening: ["Pandit Shivkumar Sharma"],
  }, { q: "Santoor is played with:", options: ["Hammers/mallets", "Bow only", "Plucking only", "Breath"], correct: 0 }),
  ch(100, "part-10", "reference", "Bansuri", "🪈", ["instrument", "bansuri"], {
    intro: "**Bansuri** — bamboo flute; Hariprasad Chaurasia tradition.",
    detail: "**Vocalists:** Flute recordings excellent for breath and phrasing models.",
    listening: ["Pandit Hariprasad Chaurasia — Bhoopali"],
  }, { q: "Bansuri is:", options: ["Bamboo flute", "String instrument", "Tabla", "Harmonium"], correct: 0 }),
];

function gharana(num, name, icon, origin, style, artists, listening) {
  return ch(num, "part-11", "reference", `${name}`, icon, ["gharana", name.toLowerCase().split(" ")[0]], {
    intro: `**${name} Gharana** — ${origin}`,
    detail: `**Style:** ${style}\n\n**Major artists:** ${artists}`,
    listening,
  }, { q: `${name} gharana is known for:`, options: [style.slice(0, 40), "Film only", "Carnatic", "No vocal"], correct: 0 });
}

export const PART11 = [
  gharana(101, "Gwalior Gharana", "🏛️", "Oldest gharana; Tansen lineage", "Balanced, clear, tappa and khayal", "Krishnarao Shankar Pandit, Veena Sahasrabuddhe", ["Gwalior khayal archive"]),
  gharana(102, "Kirana Gharana", "🌙", "Abdul Karim Khan; slow meditative alap", "Sustained notes, emotional depth", "Bhimsen Joshi, Gangubai Hangal", ["Bhimsen Joshi — Puriya Dhanashri"]),
  gharana(103, "Jaipur-Atrauli Gharana", "👑", "Alladiya Khan", "Complex taans, layakari, rare ragas", "Kesarbai Kerkar, Mallikarjun Mansur", ["Kesarbai Kerkar"]),
  gharana(104, "Agra Gharana", "🦁", "Faiyaz Khan lineage", "Powerful voice, nom-tom alap, deep resonance", "Faiyaz Khan, Sharafat Hussain Khan", ["Ustad Faiyaz Khan"]),
  gharana(105, "Patiala Gharana", "🎭", "Patiala state tradition", "Ornate taans, thumri influence", "Bade Ghulam Ali Khan, Ajoy Chakrabarty", ["Bade Ghulam Ali Khan"]),
  gharana(106, "Mewati Gharana", "📿", "Rajasthan devotional strain", "Bhajan and khayal blend", "Jasraj (Mewati affiliation)", ["Pandit Jasraj"]),
  gharana(107, "Rampur-Sahaswan Gharana", "🌟", "Ustad Inayat Khan", "Serious khayal, sapaat taan", "Rashid Khan, Nissar Hussain Khan", ["Ustad Rashid Khan"]),
  gharana(108, "Bhendi Bazaar Gharana", "🕌", "Mumbai tradition", "Merukhand, unique bandish repertoire", "Azizuddin Khan, Aman Ali Khan", ["Bhendi Bazaar khayal"]),
];

function master(num, name, icon, gharana, style, listening) {
  return ch(num, "part-12", "reference", name, icon, ["master"], {
    intro: `**${name}** — ${gharana}`,
    detail: `**Musical style:** ${style}\n\n> Cross-link: Part XI gharana chapters.`,
    listening,
  }, { q: `${name} is associated with:`, options: [gharana.split("·")[0].trim(), "Film only", "Carnatic", "Tabla"], correct: 0 });
}

export const PART12 = [
  master(109, "Tansen", "👑", "Gwalior · Mughal court", "Legendary dhrupad/khayal ancestor; ragas Miyan ki Malhar, Miyan ki Todi", ["Historical references · Dagar tradition"]),
  master(110, "Pandit Bhimsen Joshi", "🌟", "Kirana gharana", "Powerful voice, emotional alap, Kirana meend", ["Puriya Dhanashri", "Miyan ki Todi", "Bhajan"]),
  master(111, "Kumar Gandharva", "🔥", "Independent · Dewas", "Revolutionary phrasing, folk influence, intellectual ragas", ["Malkauns", "Bhimpalasi"]),
  master(112, "Gangubai Hangal", "🌊", "Kirana gharana", "Deep mature voice, Kirana alap", ["Bhimpalasi", "Bhairavi"]),
  master(113, "Kishori Amonkar", "✨", "Jaipur-Atrauli", "Unique introspective style, rare ragas", ["Bageshri", "Jaunpuri"]),
  master(114, "Ustad Rashid Khan", "🎤", "Rampur-Sahaswan", "Modern khayal clarity, virtuosic taan", ["Yaman", "Chhayanat"]),
  master(115, "Pandit Jasraj", "🕉️", "Mewati gharana", "Devotional depth, hridya swara concept", ["Darbari", "Bhajan"]),
  master(116, "Ustad Amir Khan", "🌙", "Indore · Kirana influence", "Vilambit serenity, slow alap master", ["Darbari Kanada", "Marwa"]),
  master(117, "Ustad Bade Ghulam Ali Khan", "👑", "Patiala gharana", "Thumri-khyal blend, unmatched tonal beauty", ["Thumri", "Sindhura"]),
  master(118, "Girija Devi", "💃", "Benaras · Thumri", "Thumri queen, bol-banav master", ["Thumri in Khamaj", "Dadra"]),
];

export const PART13 = [
  ch(119, "part-13", "assessment", "365-Day Riyaz Planner", "📅", ["assessment", "planner"], {
    intro: "**Year-long riyaz** — same time daily beats intensity spikes. This chapter maps the full curriculum across 365 days.",
    detail: "**Philosophy:** Month 1–3 foundations · 4–6 thaats/ragas · 7–9 gayaki/improv · 10–12 mastery review.\n\n{{widget:riyaz-planner}}",
    exercises: ["Mark today in planner after riyaz", "Never skip two consecutive days"],
  }, { q: "Daily riyaz should be:", options: ["Same time when possible", "Random only", "Once a month", "Never recorded"], correct: 0 }, "riyaz-planner"),
  ch(120, "part-13", "assessment", "Weekly Schedules", "📋", ["assessment", "schedule"], {
    intro: "**Weekly structure** — balance shruti, tala, raga, and review.",
    detail: "**Beginner week:** Mon–Fri 20 min · Sat review · Sun shravan.\n\n**Intermediate:** Add second short PM session.\n\n> See Riyaz tab schedule templates.",
    exercises: ["Write your weekly schedule on paper", "Follow SCHEDULE_TEMPLATES in app"],
  }, { q: "Weekly schedule should include:", options: ["Rest and review days", "Only speed", "No shruti", "Skip tala"], correct: 0 }),
  ch(121, "part-13", "assessment", "Monthly Goals", "🎯", ["assessment", "goals"], {
    intro: "**Monthly goals** — one raga, one tala, one ornament per month for beginners.",
    detail: "**Example:** Month 1 Yaman + Teentaal + Meend.\n\n{{widget:monthly-goals}}",
    exercises: ["Set one measurable goal this month", "Review last day of month"],
  }, { q: "Good monthly goals are:", options: ["Specific and measurable", "Vague wishes", "50 ragas at once", "No practice"], correct: 0 }, "monthly-goals"),
  ch(122, "part-13", "assessment", "Part Exams", "📝", ["assessment", "exam"], {
    intro: "**Self-assessment** — quiz scores across each part validate readiness to advance.",
    detail: "**13 part exams** — aggregate chapter quizzes per part. Pass threshold: 70%.\n\n{{widget:part-exams}}",
    exercises: ["Take Part I exam when Parts 1–2 complete", "Re-study weak chapters"],
  }, { q: "Part exams help:", options: ["Identify weak areas", "Replace riyaz", "Skip chapters", "Avoid listening"], correct: 0 }, "part-exams"),
  ch(123, "part-13", "assessment", "Worksheets", "📄", ["assessment", "worksheet"], {
    intro: "**Worksheets** — swara writing, tala counting, raga analysis on paper.",
    detail: "**Types:** Swara dictation · Tala clap chart · Raga card fill-in (aroh/avaroh/pakad).\n\n{{widget:worksheet-raga}}",
    exercises: ["Fill one raga analysis worksheet per week", "Clap Teentaal chart on paper"],
  }, { q: "Worksheets build:", options: ["Active recall", "Only passive listening", "Nothing", "Tabla skill only"], correct: 0 }, "worksheet-raga"),
  ch(124, "part-13", "assessment", "Ear Training Tests", "👂", ["assessment", "ear"], {
    intro: "**Ear tests** — extends Part III Ch 17 with scored levels aligned to curriculum.",
    detail: "**Levels:** Swara ID · Raga family · Time of day association.\n\n{{widget:ear-training}}",
    exercises: ["Score 80%+ on Level 1 before Level 2", "Weekly 5-min ear test"],
  }, { q: "Ear training tests measure:", options: ["Listening discrimination", "Volume only", "Lyrics memory", "Tabla speed"], correct: 0 }, "ear-training"),
  ch(125, "part-13", "assessment", "Performance Preparation", "🎭", ["assessment", "performance"], {
    intro: "**Home baithak** — 15-minute structured performance even if audience is only you.",
    detail: "**Structure:** Alap (3 min) → Bandish sthayi/antara (5 min) → Improvisation (4 min) → Recording review (3 min).\n\n**Rubric:** Shruti · Laya · Rasa · Repertoire · Breath.",
    exercises: ["Monthly recorded baithak", "Self-score using rubric below 70% = review weak area"],
  }, { q: "Home performance should start with:", options: ["Alap without rhythm", "Fast taan cold", "No tanpura", "Random song"], correct: 0 }),
];

export const ALL_PHASE2_CHAPTERS = [
  ...PART07,
  ...PART08,
  ...PART09,
  ...PART10,
  ...PART11,
  ...PART12,
  ...PART13,
];
