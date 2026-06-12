import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// DATA — 50+ lessons across 5 levels
// ============================================================
const LEVELS = [
  {
    id: 1, name: "Shravan", subtitle: "Listening & Foundations", color: "#E8621A", icon: "👂",
    desc: "Train your ears before your voice. Understand what Indian Classical music is."
  },
  {
    id: 2, name: "Sargam", subtitle: "The Seven Notes", color: "#C8922A", icon: "🎵",
    desc: "Learn all 12 swaras, octaves, and basic melodic patterns."
  },
  {
    id: 3, name: "Raga Parichay", subtitle: "Introduction to Ragas", color: "#2D6A4F", icon: "🌿",
    desc: "Explore your first 8 Ragas, their grammar and emotional essence."
  },
  {
    id: 4, name: "Taal & Laya", subtitle: "Rhythm & Time", color: "#1565A8", icon: "🥁",
    desc: "Master Teentaal, Ektaal, and rhythmic improvisation."
  },
  {
    id: 5, name: "Khayal Gayaki", subtitle: "The Art of Singing", color: "#7B1FA2", icon: "🎤",
    desc: "Compose, improvise, and perform full Khayal bandishes."
  }
];

const ALL_LESSONS = [
  // LEVEL 1
  { id:1, level:1, title:"What is Indian Classical Music?", duration:"15 min", icon:"🏛️",
    content:`Indian Classical Music (Shastriya Sangeet) is one of the world's oldest living musical traditions — over 3,000 years old. Unlike Western music, it is primarily improvisational, built on two pillars:\n\n**Raga** (राग) — the melodic framework. A Raga is not just a scale; it is a living personality with rules about which notes to use, how to approach them, and what emotion it creates.\n\n**Tala** (ताल) — the rhythmic cycle. A fixed repeating pattern of beats within which the singer improvises.\n\n**Two Great Traditions:**\n• **Hindustani** (North India) — more Persian/Mughal influence, freer improvisation, instruments like Sitar and Sarod\n• **Carnatic** (South India) — more ancient Sanskrit roots, more composition-based, Veena and Violin prominent\n\nYou are learning **Hindustani Vocal** — the path of the Khayal singer.\n\n**Key principle:** In Indian music, there is no fixed pitch. Your Sa (tonic) can be any frequency comfortable for your voice. All other notes are defined relative to your Sa.`,
    quiz:[
      { q:"What are the two pillars of Indian Classical Music?", options:["Melody and Harmony","Raga and Tala","Notes and Rhythm","Shruti and Swara"], correct:1 },
      { q:"Hindustani music is primarily:", options:["Composition-based","Improvisational","Written notation","Percussion-driven"], correct:1 },
      { q:"In Indian music, your Sa (tonic) is:", options:["Always C","Always D","Relative to your voice","Fixed at 440 Hz"], correct:2 }
    ]
  },
  { id:2, level:1, title:"The Guru-Shishya Tradition", duration:"10 min", icon:"🙏",
    content:`The **Guru-Shishya Parampara** (गुरु-शिष्य परम्परा) is the sacred teacher-student lineage at the heart of Indian Classical Music.\n\nKnowledge is passed directly, person to person, through years of close association. This is why great musicians speak of their gharana (घराना) — their school and lineage — with deep pride.\n\n**Famous Gharanas (schools):**\n• **Kirana Gharana** — Known for slow, meditative alap, sustained notes, emotional depth. Founded by Ustad Abdul Karim Khan. Famous exponents: Pandit Bhimsen Joshi, Gangubai Hangal.\n• **Jaipur-Atrauli Gharana** — Complex taans, strong rhythmic sense. Alladiya Khan's lineage. Kesarbai Kerkar is iconic.\n• **Agra Gharana** — Powerful voice, strong nom-tom alap. Faiyaz Khan is legendary.\n• **Gwalior Gharana** — The oldest. Clear, balanced style. Pure classical. Miyan Tansen's lineage.\n\n**What this means for you as a student:**\nYou must listen deeply. Before you sing, you must hear — hundreds of hours. Your ears must be trained before your voice can follow. This is called **Shravan** (श्रवण).\n\n**Recommended listening today:**\n• Pandit Bhimsen Joshi — Raga Puriya Dhanashri\n• Ustad Rashid Khan — Raga Yaman\n• Kishori Amonkar — Raga Bhairavi`,
    quiz:[
      { q:"What does 'Gharana' mean?", options:["A type of Raga","A school/lineage of music","A rhythmic pattern","A type of composition"], correct:1 },
      { q:"Which is the oldest Gharana?", options:["Kirana","Jaipur","Agra","Gwalior"], correct:3 },
      { q:"'Shravan' in music means:", options:["Singing","Playing tabla","Deep listening","Composing"], correct:2 }
    ]
  },
  { id:3, level:1, title:"Setting Up Your Practice Space", duration:"12 min", icon:"🕯️",
    content:`**Riyaz** (रियाज़) — daily practice — is the foundation of everything. Before you sing a single note, set up your environment correctly.\n\n**The Tanpura — Your Sonic Foundation**\nThe tanpura is a 4-string drone instrument that sustains Sa, Pa, Sa, Sa continuously. It is not melody — it is the harmonic universe within which you sing. Every Indian Classical vocalist practices against a tanpura.\n\nFor now, use a **tanpura app** (iTanpura, Tanpura Droid, or the pitch analyzer in this app). Set it to a comfortable pitch for your voice:\n• Men: typically C, C#, or D (Sa at 130–147 Hz)\n• Women: typically G, G#, or A (Sa at 196–220 Hz)\n\n**Daily Riyaz Schedule (Beginner):**\n1. **Shruti Shuddhi** (10 min) — Sit quietly. Hum Sa with the tanpura. Just listen and match.\n2. **Sargam** (15 min) — Sing scales slowly, Sa Re Ga Ma Pa Dha Ni Sā\n3. **Alankars** (15 min) — Melodic patterns\n4. **Raga practice** (15 min) — Once you know a Raga\n5. **Listening** (15 min) — Active, attentive listening to a master\n\n**Golden Rules:**\n• Practice at the same time every day (morning is traditional)\n• Never rush. Slow is correct. Fast is a reward.\n• One hour daily beats five hours on weekends\n• Your voice needs rest. Never strain.`,
    quiz:[
      { q:"What is the purpose of the Tanpura?", options:["It plays melody","It keeps time/rhythm","It provides a harmonic drone foundation","It replaces the teacher"], correct:2 },
      { q:"For male voices, Sa is typically around:", options:["440 Hz","220 Hz","130–147 Hz","80 Hz"], correct:2 },
      { q:"'Riyaz' means:", options:["A type of Raga","Daily disciplined practice","Morning prayer","A musical scale"], correct:1 }
    ]
  },
  { id:4, level:1, title:"Understanding Shruti — Microtones", duration:"18 min", icon:"🔬",
    content:`**Shruti** (श्रुति) means "that which is heard." Indian music recognizes **22 shrutis** within one octave — far more than the 12 semitones of Western music.\n\nThis is why Indian Classical Music sounds so different. Notes are not fixed points — they are zones, and the exact intonation carries deep meaning. The slight flatness of a komal Gandhar in Raga Bhairav versus Bhairavi is not an error — it is the character of the Raga.\n\n**What this means for your ears:**\nYou must train to hear these subtle differences. Western music training can actually work against you here — you may need to "unlearn" the habit of snapping to the nearest semitone.\n\n**Exercise: The Shruti Walk**\nSing Sa. Hold it for 10 seconds. Now slide very slightly upward — barely a whisper of movement. That tiny zone between Sa and Komal Re contains multiple shrutis. \n\n**The 4 Shrutis of Sa:**\nEven Sa itself has 4 shrutis — Tivra, Kumudvati, Manda, Chandovati — representing different flavors of the same note.\n\n**Practical takeaway:** Never think of notes as piano keys (fixed). Think of them as living, breathing zones with character. This mental shift is the most important thing a beginner can do.`,
    quiz:[
      { q:"How many shrutis does Indian music recognize in one octave?", options:["7","12","22","24"], correct:2 },
      { q:"Shruti literally means:", options:["A musical scale","That which is heard","A type of ornament","A rhythmic pattern"], correct:1 },
      { q:"Notes in Indian music are best thought of as:", options:["Fixed piano keys","Living zones with character","Western semitones","Digital frequencies"], correct:1 }
    ]
  },
  { id:5, level:1, title:"Rasa — The Emotional Soul of Music", duration:"14 min", icon:"💫",
    content:`**Rasa** (रस) is the emotional essence that music evokes. The ancient treatise Natyashastra (200 BCE) describes 9 primary rasas:\n\n| Rasa | Emotion | Color | Deity |\n|------|---------|-------|-------|\n| Shringara | Love, beauty | Green | Vishnu |\n| Hasya | Joy, humor | White | Shiva |\n| Karuna | Compassion, grief | Grey | Yama |\n| Raudra | Fury, anger | Red | Rudra |\n| Vira | Heroism, courage | Gold | Indra |\n| Bhayanaka | Fear, terror | Black | Kala |\n| Bibhatsa | Disgust, aversion | Blue | Shiva |\n| Adbhuta | Wonder, amazement | Yellow | Brahma |\n| Shanta | Peace, serenity | White | Vishnu |\n\n**Every Raga has a primary Rasa.** Raga Yaman evokes Shringara (romantic longing at dusk). Raga Bhairav evokes deep spiritual contemplation at dawn. This is why Ragas have prescribed times — the emotional atmosphere of a specific time of day matches the Rasa of the Raga.\n\n**For singers:** You are not performing notes. You are communicating an emotional experience. Technical perfection without Rasa is like a beautifully printed page with no meaning. Masters say: *Pehle Rasa, phir Raga* — first the emotion, then the Raga.`,
    quiz:[
      { q:"How many primary Rasas are described in Natyashastra?", options:["7","8","9","12"], correct:2 },
      { q:"Raga Yaman primarily evokes:", options:["Fear","Shringara (romantic longing)","Fury","Peace"], correct:1 },
      { q:"'Pehle Rasa, phir Raga' means:", options:["First the Raga, then emotion","First emotion, then the Raga","Practice before performing","Listen before singing"], correct:1 }
    ]
  },

  // LEVEL 2
  { id:6, level:2, title:"The 7 Shuddha Swaras", duration:"20 min", icon:"🎼",
    content:`The foundation of all Indian Classical music are the **7 Shuddha (pure) swaras**:\n\n**Sa Re Ga Ma Pa Dha Ni** — and back to Sa (higher octave)\n\nFull names:\n• **Sa** — Shadja (षड्ज) — "born of six" — the 6 organs: nose, throat, chest, palate, tongue, teeth\n• **Re** — Rishabha (ऋषभ) — the bull/ox\n• **Ga** — Gandhara (गान्धार) — the goat\n• **Ma** — Madhyama (मध्यम) — the middle one\n• **Pa** — Panchama (पञ्चम) — the fifth\n• **Dha** — Dhaivata (धैवत) — the horse\n• **Ni** — Nishada (निषाद) — the elephant\n\n**Critical rules:**\n• **Sa and Pa are ACHAL (fixed)** — they never become komal or tivra. They are immovable.\n• All other swaras (Re, Ga, Ma, Dha, Ni) are **Vikrit** — they can be altered.\n\n**Three Saptaks (octaves):**\n• **Mandra Saptak** — Lower register (dot below)\n• **Madhya Saptak** — Middle register (no dot)\n• **Taar Saptak** — Upper register (dot above)\n\nYour daily practice must cover all three, gradually expanding your range.`,
    quiz:[
      { q:"Which swaras are 'Achal' (fixed, never altered)?", options:["Sa and Ma","Re and Ni","Sa and Pa","Ga and Dha"], correct:2 },
      { q:"How many shuddha swaras are there?", options:["5","7","12","22"], correct:1 },
      { q:"'Taar Saptak' refers to:", options:["Lower register","Middle register","Upper register","A type of Raga"], correct:2 }
    ]
  },
  { id:7, level:2, title:"Komal & Tivra Swaras — All 12 Notes", duration:"22 min", icon:"🎹",
    content:`Beyond the 7 shuddha swaras, 5 more notes are created by lowering (komal) or raising (tivra) certain swaras:\n\n**Komal (♭ flat) swaras — 4 of them:**\n• **Komal Re** (re♭) — slightly lower than shuddha Re\n• **Komal Ga** (ga♭) — slightly lower than shuddha Ga  \n• **Komal Dha** (dha♭) — slightly lower than shuddha Dha\n• **Komal Ni** (ni♭) — slightly lower than shuddha Ni\n\n**Tivra (♯ sharp) swara — 1 only:**\n• **Tivra Ma** (ma♯) — slightly higher than shuddha Ma\n\n**Total: 12 swaras** (just like Western 12 semitones, but treated very differently)\n\n**Notation shorthand used in India:**\n• UPPER CASE = Shuddha: S R G M P D N\n• lower case = Komal: r g d n\n• M with line = Tivra Ma: M̄ or M'\n\n**Singing tip:** The difference between shuddha and komal is not just pitch — it is color. Komal Ga sounds tender and vulnerable. Shuddha Ga sounds bright and confident. Train your ear to hear the emotional difference, not just the pitch difference.`,
    quiz:[
      { q:"How many komal swaras are there?", options:["2","3","4","5"], correct:2 },
      { q:"Which is the only Tivra (sharp) swara?", options:["Tivra Re","Tivra Ga","Tivra Ma","Tivra Dha"], correct:2 },
      { q:"In notation, lower case letters (r, g, d, n) represent:", options:["Tivra swaras","Komal swaras","Shuddha swaras","Achal swaras"], correct:1 }
    ]
  },
  { id:8, level:2, title:"Alankars — Melodic Exercises", duration:"25 min", icon:"🏋️",
    content:`**Alankars** (अलंकार) are systematic melodic patterns — the scales and arpeggios of Indian Classical Music. The word means "ornament" or "decoration."\n\nAlankars train:\n• Pitch accuracy (swara shuddhi)\n• Voice flexibility\n• Muscle memory for melodic movement\n• Speed and agility over time\n\n**Basic Alankars for Beginners:**\n\n**Alankar 1 — Straight scale:**\nS R G M P D N Ṡ | Ṡ N D P M G R S\n\n**Alankar 2 — Skip pattern:**\nS R S R | R G R G | G M G M | M P M P... ascending\n\n**Alankar 3 — Groups of 3:**\nS R G | R G M | G M P | M P D | P D N | D N Ṡ\n\n**Alankar 4 — Groups of 4:**\nS R G M | R G M P | G M P D | M P D N | P D N Ṡ\n\n**Alankar 5 — Turn pattern:**\nG R S R G M | M G R G M P | P M G M P D...\n\n**Practice method:**\n1. Start at a comfortable tempo (very slow)\n2. Sing each note clearly and hold it\n3. Only increase speed when every note is pitch-perfect\n4. Practice with tanpura always on\n5. Do each alankar in all three saptaks (octaves)`,
    quiz:[
      { q:"What does 'Alankar' literally mean?", options:["Scale","Ornament/decoration","Exercise","Pattern"], correct:1 },
      { q:"When should you increase the speed of an Alankar?", options:["After 5 minutes","When every note is pitch-perfect","When it feels boring","After one week"], correct:1 },
      { q:"Alankars should be practiced:", options:["Without tanpura","In only middle octave","With tanpura in all three octaves","Only in the morning"], correct:2 }
    ]
  },
  { id:9, level:2, title:"Gayaki Ang — Vocal Ornaments", duration:"20 min", icon:"✨",
    content:`**Gayaki** (गायकी) is the art and style of singing. Indian Classical Vocal music uses rich ornaments that give it its distinctive character. These are not decorations — they are the language itself.\n\n**Essential Ornaments:**\n\n**Meend** (मींड) — The glide. The most fundamental ornament. Sliding smoothly from one note to another, passing through all intermediate shrutis. This is what makes Indian music sound different from piano — notes are connected, not separate.\n\n**Gamak** (गमक) — Oscillating between two notes rapidly with force. Used in vigorous passages. Harder to execute — requires strong breath control.\n\n**Andolan** (आंदोलन) — Gentle oscillation/slow vibrato around a note. Used on emotionally heavy notes. Raga Bhairav's Komal Re and Dha are sung with andolan.\n\n**Murki** (मुर्की) — A quick ornamental turn of 3-4 notes around the main note. Like a brief trill.\n\n**Kan Swara** (कण स्वर) — A grace note — a brief touch of an adjacent note before landing on the main note.\n\n**Khatka** — A sharp, quick oscillation, more percussive than Gamak.\n\n**For beginners:** Focus only on **Meend** first. The ability to glide smoothly between notes is the most important skill. Spend at least 3 months on meend before practicing other ornaments.`,
    quiz:[
      { q:"What is 'Meend'?", options:["A rhythmic pattern","A smooth glide between notes","A type of Raga","An octave jump"], correct:1 },
      { q:"Which ornament should beginners focus on first?", options:["Gamak","Murki","Meend","Khatka"], correct:2 },
      { q:"'Andolan' is:", options:["Fast oscillation","Gentle slow vibrato around a note","A grace note","A sharp trill"], correct:1 }
    ]
  },
  { id:10, level:2, title:"Saptak Practice & Range Building", duration:"30 min", icon:"📈",
    content:`Building vocal range in Indian Classical music is a patient, methodical process. Unlike Western training, you do not force your range — you coax it open over years.\n\n**The Three Saptaks:**\n\n**Mandra Saptak** (मंद्र सप्तक) — Lower octave\n• This is where your voice resonates in the chest\n• Singers often avoid this register at first — wrong approach\n• Lower notes ground your pitch sense and build foundation\n• Practice: Hum Sa in Mandra. Feel the vibration in your chest.\n\n**Madhya Saptak** (मध्य सप्तक) — Middle octave\n• Your primary register. Most comfort, most expression.\n• 80% of your practice will be here initially\n• This is where Rasa lives for most singers\n\n**Taar Saptak** (तार सप्तक) — Upper octave\n• Requires the most development\n• Never force upper notes — approach them gradually via Meend\n• Sa in Taar is the goal of your first year\n\n**Range Building Exercise:**\nSing S R G M P D N Ṡ slowly. When you reach Ṡ (taar Sa), hold it. Don't strain. If it's uncomfortable, stop at Ni or Dha. Next week, try again. Your ceiling rises millimeter by millimeter.\n\n**The crucial mistake:** Shouting upper notes. In Indian Classical music, taar notes must float, not be forced. The model is Kishori Amonkar's ethereal upper register — effortless, not strained.`,
    quiz:[
      { q:"In which saptak does the voice resonate in the chest?", options:["Taar","Madhya","Mandra","All equally"], correct:2 },
      { q:"How should upper (Taar) notes be approached?", options:["With force","Gradually via Meend, never forced","By shouting","With fast runs"], correct:1 },
      { q:"Most beginner practice happens in which Saptak?", options:["Mandra","Madhya","Taar","All three equally"], correct:1 }
    ]
  },
  { id:11, level:2, title:"Notation System — Swaralipi", duration:"18 min", icon:"📝",
    content:`Indian Classical Music was traditionally transmitted orally. Written notation (Swaralipi) is a tool — not the music itself. Never confuse reading notation with learning music.\n\n**Standard Notation (Bhatkhande system — most common):**\n\nSwaras: S R G M P D N (uppercase = shuddha)\nKomal: r g d n (lowercase or with underline)\nTivra: M̄ or M' (tivra Ma)\n\n**Octave markers:**\n• Dot below = Mandra saptak: Ṡ. (dot under)\n• No dot = Madhya saptak: S\n• Dot above = Taar saptak: Ṡ (dot above)\n\n**Duration:**\n• Regular note: S (one beat)\n• Half note: S- or underscore\n• Quarter note: SR (two in one beat)\n• Held: S— (multiple beats)\n\n**Example — Raga Yaman Aroha:**\nN' R G M' D N Ṡ (starting from lower Ni, going up)\n\n**Vishnunarayan Bhatkhande** (1860–1936) created this system to preserve and teach Indian Classical music systematically. Before him, everything was secret — only the guru's chosen students received knowledge.\n\n**Remember:** Learn to read notation, but always prioritize your ears. A notation is a map — not the territory.`,
    quiz:[
      { q:"In Bhatkhande notation, lowercase letters (r, g) represent:", options:["Taar saptak notes","Komal (flat) notes","Tivra notes","Mandra saptak notes"], correct:1 },
      { q:"Who created the standard Swaralipi (notation) system?", options:["Ravi Shankar","Miyan Tansen","Vishnunarayan Bhatkhande","Pandit Bhimsen Joshi"], correct:2 },
      { q:"A dot above a swara indicates:", options:["Komal note","Mandra saptak","Taar saptak","Hold the note longer"], correct:2 }
    ]
  },
  { id:12, level:2, title:"Voice Care & Breath Control", duration:"16 min", icon:"💨",
    content:`Your voice is your instrument. Unlike a sitar that can be replaced, your voice is irreplaceable. Protect it.\n\n**Breath Control — Pranayama for Singers:**\nIndian Classical Vocal music demands extraordinary breath control. Long sustained notes, slow Alap passages, and rapid Taan runs all require different breath techniques.\n\n**Basic Breath Exercises:**\n\n**1. Diaphragmatic Breathing**\nPlace hand on belly. When you inhale, belly should expand (not chest). This is the correct breathing for singing. Chest breathing is shallow and tires the voice.\n\n**2. Sustained Sa**\nTake a deep diaphragmatic breath. Sing Sa and hold it as long as possible without strain. Track your time. Goal: 15–20 seconds initially, 30+ seconds after 6 months.\n\n**3. Breath Rationing**\nSing S R G M P D N Ṡ N D P M G R S — one breath. Don't gasp. If you run out before finishing, practice diaphragm strength.\n\n**Voice Care Rules:**\n• Never sing when sick or hoarse — rest completely\n• Warm up slowly — never start with high notes\n• No cold water directly before or during practice\n• Avoid shouting, whispering (both strain the voice)\n• Steam inhalation is excellent for vocal health\n• Sleep is when the voice repairs itself\n• Honey and ginger (adrak) are traditional remedies\n\n**Warning signs to stop immediately:** Pain, scratchiness, voice cracking abnormally, feeling of tightness in throat.`,
    quiz:[
      { q:"Correct singing breath comes from:", options:["Chest","Diaphragm (belly)","Shoulders","Throat"], correct:1 },
      { q:"When your voice is hoarse or sick, you should:", options:["Sing softly","Sing normally","Rest completely","Drink cold water"], correct:2 },
      { q:"Goal for sustained Sa hold after 6 months of practice:", options:["5–10 seconds","10–15 seconds","30+ seconds","60 seconds"], correct:2 }
    ]
  },

  // LEVEL 3
  { id:13, level:3, title:"Anatomy of a Raga", duration:"25 min", icon:"🔬",
    content:`A Raga is defined by several precise characteristics. Understanding these makes you able to identify, sing, and eventually create Ragas.\n\n**The defining elements of every Raga:**\n\n**1. Aroha** (आरोह) — Ascending scale. The notes used going UP.\n**2. Avaroha** (अवरोह) — Descending scale. The notes used going DOWN. (Often different from Aroha!)\n**3. Pakad** (पकड़) — "Catch" — the signature phrase that immediately identifies the Raga. Like a fingerprint.\n**4. Vadi** (वादी) — The king note. The most important, most emphasized swara.\n**5. Samvadi** (संवादी) — The queen note. The second most important. Usually a fourth or fifth away from Vadi.\n**6. Anuvadi** — Supporting notes (used but not emphasized)\n**7. Vivadi** — Forbidden notes (not used in this Raga)\n\n**Jati (थाट/जाति) — Number of notes:**\n• Audav: 5 notes in Aroha or Avaroha (pentatonic)\n• Shadav: 6 notes\n• Sampoorna: all 7 notes\n\n**Time and Season:**\nEvery Raga has a prescribed time of day and sometimes a season. This is not arbitrary — the emotional character of the Raga matches the atmosphere of that time.\n\n**Raga vs Scale:** A Western scale has direction and notes. A Raga has all that PLUS specific ornamentation rules, forbidden phrases, characteristic movements, emotional essence, and time theory. It is infinitely more complex.`,
    quiz:[
      { q:"What is the 'Pakad' of a Raga?", options:["The ascending scale","The descending scale","The signature identifying phrase","The most important note"], correct:2 },
      { q:"'Vadi' means:", options:["Ascending scale","The king/most important note","A forbidden note","The signature phrase"], correct:1 },
      { q:"An 'Audav' Raga has how many notes in its scale?", options:["7","6","5","4"], correct:2 }
    ]
  },
  { id:14, level:3, title:"Raga Yaman — Your First Raga", duration:"35 min", icon:"🌅",
    content:`**Raga Yaman** (राग यमन) is traditionally the first Raga taught to every Hindustani student. It is beautiful, accessible, and complete.\n\n**Thaat:** Kalyan\n**Time:** Evening, 6–9 PM (sunset)\n**Rasa:** Shringara (romantic beauty, longing, peace)\n**Season:** All seasons\n**Jati:** Sampoorna-Sampoorna (all 7 notes, both ways)\n\n**The defining feature:** Tivra Ma (raised Ma, M̄). All other swaras are shuddha.\n\n**Aroha:** N' R G M̄ D N Ṡ\n(Starting from lower Ni, reaching upper Sa)\n\n**Avaroha:** Ṡ N D M̄ G R S\n\n**Pakad (signature phrase):** N R G M̄ D — this is unmistakably Yaman.\n\n**Vadi:** Ga (Ga is the emotional center)\n**Samvadi:** Ni\n\n**How to sing Yaman — approach notes:**\n• Re and Ga are approached with Kan swara from Ni below\n• Tivra Ma must be clearly shuddha Ma avoided — any Ma♮ destroys the Raga\n• Slow, lyrical movement — Yaman demands patience\n• Evening light, longing, beauty — let that be your mental image\n\n**Famous recordings to study:**\n• Pandit Jasraj — Raga Yaman (any recording)\n• Ustad Rashid Khan — Raga Yaman Vilambit\n• Kumar Gandharv — Raga Yaman`,
    quiz:[
      { q:"What makes Raga Yaman unique among all Ragas?", options:["It has Komal Re","It has Tivra Ma (raised Ma)","It uses only 5 notes","It has Komal Ga"], correct:1 },
      { q:"Raga Yaman is prescribed for which time?", options:["Dawn","Late morning","Evening 6–9 PM","Midnight"], correct:2 },
      { q:"The Pakad (signature) of Raga Yaman is:", options:["S G M P","N R G M̄ D","G M D N","R G M G R S"], correct:1 }
    ]
  },
  { id:15, level:3, title:"Raga Bhairav — The Dawn Raga", duration:"30 min", icon:"🌄",
    content:`**Raga Bhairav** (राग भैरव) is one of the most ancient and majestic Ragas. It is associated with Lord Shiva in his most meditative, cosmic form.\n\n**Thaat:** Bhairav\n**Time:** Early morning, dawn (5–8 AM)\n**Rasa:** Karuna, Shanta (compassion, peace, deep spirituality)\n**Season:** Winter, early spring\n\n**Notes used:** Komal Re, Shuddha Ga, Shuddha Ma, Shuddha Pa, Komal Dha, Shuddha Ni\n(Komal Re and Komal Dha are the characteristic notes)\n\n**Aroha:** S r G M P d N Ṡ\n**Avaroha:** Ṡ N d P M G r S\n\n**Pakad:** G r S — d P M G r S\n(This movement G-r-S, touching Komal Re then resolving to Sa, is Bhairav's soul)\n\n**Vadi:** Dha (komal)\n**Samvadi:** Re (komal)\n\n**Emotional character:**\nBhairav is not sad — it is vast. It evokes the stillness of pre-dawn, dew on leaves, smoke from incense. The komal Re and komal Dha create a particular ache — not grief, but profound peace.\n\n**Ornament advice:** Both Komal Re and Komal Dha are sung with **andolan** (gentle oscillation). This oscillation is not optional — it is the Raga's character.\n\n**Listen to:** Ustad Vilayat Khan — Raga Bhairav (sitar), Pandit Bhimsen Joshi — Raga Bhairav (vocal)`,
    quiz:[
      { q:"Which two notes give Raga Bhairav its characteristic sound?", options:["Komal Ga and Komal Ni","Komal Re and Komal Dha","Tivra Ma and Komal Ni","Komal Ga and Tivra Ma"], correct:1 },
      { q:"Raga Bhairav is sung at:", options:["Midnight","Early morning / dawn","Evening","Afternoon"], correct:1 },
      { q:"The ornament 'Andolan' (gentle oscillation) is essential on which notes in Bhairav?", options:["Sa and Pa","Ga and Ma","Komal Re and Komal Dha","Ni and Sa"], correct:2 }
    ]
  },
  { id:16, level:3, title:"Raga Bhairavi — The Farewell Raga", duration:"28 min", icon:"🌙",
    content:`**Raga Bhairavi** (राग भैरवी) is perhaps the most beloved Raga in all of Hindustani music. It traditionally ends every concert — a farewell that lingers.\n\n**Thaat:** Bhairavi\n**Time:** Early morning (but played at end of any concert, any time)\n**Rasa:** Karuna (compassion, yearning, sweet sadness)\n**Special quality:** Bhairavi is the most flexible Raga — all 5 vikrit swaras (r, g, d, n) can be used, and sometimes even notes from outside the Raga appear\n\n**Notes:** Komal Re, Komal Ga, Shuddha Ma, Shuddha Pa, Komal Dha, Komal Ni\n\n**Aroha:** S r G M P d n Ṡ (roughly)\n**Avaroha:** Ṡ n d P M G r S\n\n**Pakad:** M G r S — a simple but deeply moving phrase\n\n**Vadi:** Ma\n**Samvadi:** Sa\n\n**Why Bhairavi ends concerts:**\nThe 4 komal notes give Bhairavi a warmth and softness that feels like a loving farewell. After hours of complex, vigorous Ragas, Bhairavi brings everything home to the heart.\n\n**The great paradox of Bhairavi:** Despite being "sad," it never feels depressing. The master Bhairavi singer Girija Devi called it "the Raga that holds tears and smiles in the same breath."\n\n**Songs in Bhairavi you may know:** Many classical thumris, dadras, and bhajans use Bhairavi. The ghazal tradition also draws heavily from it.`,
    quiz:[
      { q:"Why is Raga Bhairavi traditionally sung at the END of concerts?", options:["It is the most difficult","Its warmth and softness create a loving farewell","It is prescribed for evening","It is the oldest Raga"], correct:1 },
      { q:"How many komal (flat) swaras does Bhairavi use?", options:["1","2","3","4"], correct:3 },
      { q:"The Vadi (most important note) of Bhairavi is:", options:["Sa","Re","Ma","Pa"], correct:2 }
    ]
  },
  { id:17, level:3, title:"Raga Bhimpalasi — Afternoon Longing", duration:"28 min", icon:"☀️",
    content:`**Raga Bhimpalasi** (राग भीमपलासी) is one of the most melodically satisfying Ragas to sing. Its combination of pentatonic ascent and full descent creates a unique emotional arc.\n\n**Thaat:** Kafi\n**Time:** Afternoon, 12–3 PM\n**Rasa:** Shringara and Karuna (longing, tenderness)\n\n**Notes:** Komal Ga, Shuddha Ma, Shuddha Pa, Komal Ni (Re and Dha omitted in ascent)\n\n**Aroha (pentatonic — 5 notes):** S G̣ M P n Ṡ\n(Notice: Re and Dha are SKIPPED in ascent)\n\n**Avaroha (full — 7 notes):** Ṡ n D P M G̣ r S\n(Re and Dha appear in descent)\n\n**Pakad:** n D P — M G̣ r S\n(This descending movement is the heart of Bhimpalasi)\n\n**Vadi:** Ma\n**Samvadi:** Sa\n\n**What makes Bhimpalasi special:**\nThe asymmetry between ascent and descent is what creates the tension and release. You climb simply (5 notes), then descend richly (7 notes). It is like a long exhale after a focused inhale.\n\n**Komal Ga is the soul of this Raga.** It must be approached with tenderness and a slight andolan. Rushing past Komal Ga in Bhimpalasi is like skipping the most beautiful line of a poem.\n\n**Great recordings:** Pandit Kumar Gandharv — Bhimpalasi, Pandit Jasraj — Bhimpalasi`,
    quiz:[
      { q:"In Raga Bhimpalasi, the ascent (Aroha) uses:", options:["All 7 notes","6 notes","5 notes (Re and Dha skipped)","Only 4 notes"], correct:2 },
      { q:"Which note is called 'the soul of Bhimpalasi'?", options:["Shuddha Ma","Komal Ga","Komal Ni","Shuddha Pa"], correct:1 },
      { q:"Bhimpalasi is prescribed for which time?", options:["Dawn","Morning","Afternoon 12–3 PM","Night"], correct:2 }
    ]
  },
  { id:18, level:3, title:"Raga Desh — The Monsoon Raga", duration:"25 min", icon:"🌧️",
    content:`**Raga Desh** (राग देश) is one of India's most beloved and accessible Ragas, associated with the joy and longing of the monsoon.\n\n**Thaat:** Khamaj\n**Time:** Late night, 9 PM – midnight\n**Season:** Monsoon (Varsha Ritu) — primarily\n**Rasa:** Shringara (joy of reunion, romantic longing)\n\n**Notes:** Komal Ni in descent only (both Ni used)\n\n**Aroha:** S R M P N Ṡ (Ga skipped, both Ni possible)\n**Avaroha:** Ṡ N D P M G R S\n\n**Pakad:** R M P — N D P — M G R S\n\n**Vadi:** Re\n**Samvadi:** Pa\n\n**Cultural significance:**\nRaga Desh inspired some of India's most famous songs. The national song "Vande Mataram" is set in Desh. Tagore's "Aaji Bari Jao Na" and countless thumris draw from this Raga. The sound of Desh IS the sound of rain in Indian musical culture.\n\n**Singing tip:** Desh has a lightness and joy that Bhairav does not. The movement should feel like raindrops — playful, quick, then tender. Don't sing Desh slowly and heavily. It wants to dance.\n\n**Characteristic movement:** The jump from Ma to Pa to Ni (M P N) in the ascent is unmistakably Desh. Practice this leap cleanly.`,
    quiz:[
      { q:"Raga Desh is primarily associated with which season?", options:["Winter","Spring","Summer","Monsoon"], correct:3 },
      { q:"Which national song/composition is set in Raga Desh?", options:["Jana Gana Mana","Vande Mataram","Saare Jahan Se Achha","Ae Mere Watan Ke Logo"], correct:1 },
      { q:"The characteristic ascending leap in Desh is:", options:["S R G","G M P","M P N","P D N"], correct:2 }
    ]
  },

  // LEVEL 4
  { id:19, level:4, title:"Tala System — Understanding Cycles", duration:"25 min", icon:"⏱️",
    content:`**Tala** (ताल) is the rhythmic framework of Indian Classical music — a cycle of beats that repeats indefinitely throughout a performance.\n\n**Key concepts:**\n\n**Matra** — A single beat (like a pulse)\n**Vibhag** — A group of beats (like a bar in Western music)\n**Sam** (सम) — The FIRST beat of the cycle. The most important moment. The point of resolution and return.\n**Khali** (खाली) — "Empty" beat — played differently (wave of hand instead of clap, thinner tabla sound). Creates tension.\n**Tali** — A clap point (marks the beginning of a vibhag)\n\n**How to keep Tala with hands:**\nIn Indian music, audiences and students keep Tala with hand gestures:\n• **Tali** = Clap\n• **Khali** = Wave of hand (palm facing out)\n• **Counting on fingers** for internal vibhags\n\n**The relationship between singer and tabla:**\nThe tabla player and singer are in constant dialogue. The tabla follows the singer's mood but also challenges them. At Sam, both must arrive together — this is the moment of satisfaction. Missing Sam is the cardinal error.\n\n**Laya (लय) — Tempo:**\n• **Vilambit** — Very slow (emotional, meditative)\n• **Madhya** — Medium tempo\n• **Drut** — Fast tempo (energetic, technically demanding)\n• **Ati-drut** — Very fast (virtuosic)`,
    quiz:[
      { q:"What is 'Sam' in Tala?", options:["Any beat","The last beat","The first, most important beat","A type of tempo"], correct:2 },
      { q:"'Khali' is marked by:", options:["A clap","A wave of the hand","Counting on fingers","Stomping the foot"], correct:1 },
      { q:"'Vilambit' laya means:", options:["Very fast","Medium tempo","Very slow","Irregular tempo"], correct:2 }
    ]
  },
  { id:20, level:4, title:"Teentaal — The 16-Beat Cycle", duration:"30 min", icon:"🥁",
    content:`**Teentaal** (तीन ताल) is the most common and important Tala in Hindustani Classical music. Every serious student must internalize it completely.\n\n**Structure: 16 beats in 4 vibhags (groups) of 4**\n\nBeat:   1  2  3  4  |  5  6  7  8  |  9  10  11  12  |  13  14  15  16\nTali:   ✋          |  ✋           |  👋             |  ✋\n\n• Vibhag 1 (beats 1–4): Tali (clap) — starts at Sam (beat 1)\n• Vibhag 2 (beats 5–8): Tali (clap) at beat 5\n• Vibhag 3 (beats 9–12): KHALI (wave) at beat 9 — empty/lighter\n• Vibhag 4 (beats 13–16): Tali (clap) at beat 13\n\n**Tabla Bols (syllables):**\n\nVibhag 1: **Dha Dhin Dhin Dha**\nVibhag 2: **Dha Dhin Dhin Dha**\nVibhag 3: **Dha Tin Tin Ta** (notice: lighter, "khali" sound)\nVibhag 4: **Ta Dhin Dhin Dha**\n\n**Practice method:**\n1. Clap the pattern (clap/wave pattern above) counting 1–16\n2. Add the bols with your mouth while clapping\n3. Count in Vilambit (very slow) first\n4. Only then add singing on top\n\n**The 16 beats feel like:** ONE(sam) 2 3 4 | FIVE 6 7 8 | nine(khali) 10 11 12 | THIRTEEN 14 15 16 | back to ONE`,
    quiz:[
      { q:"Teentaal has how many beats?", options:["8","12","16","14"], correct:2 },
      { q:"In Teentaal, the Khali (empty) vibhag starts at beat:", options:["5","8","9","13"], correct:2 },
      { q:"The tabla bols for the Khali vibhag of Teentaal are:", options:["Dha Dhin Dhin Dha","Dha Tin Tin Ta","Ta Dhin Dhin Dha","Ka Te Dha Ge"], correct:1 }
    ]
  },
  { id:21, level:4, title:"Ektaal — The 12-Beat Cycle", duration:"25 min", icon:"🎭",
    content:`**Ektaal** (एक ताल) has 12 beats and is used for slow Khayal compositions (Vilambit). Despite its name (Ek = one), it has 6 vibhags of 2 beats each.\n\n**Structure: 12 beats in 6 vibhags of 2**\n\nBeat:   1  2  |  3  4  |  5  6  |  7  8  |  9  10  |  11  12\nTali/Khali: ✋ | ✋ | 👋 | 👋 | ✋ | ✋\n\n**Tali/Khali pattern:**\n• Vibhag 1: Tali (Sam)\n• Vibhag 2: Tali\n• Vibhag 3: Khali\n• Vibhag 4: Khali\n• Vibhag 5: Tali\n• Vibhag 6: Tali\n\n**Tabla Bols:**\nTin Tin | Na Dhin | Dhin Na | Tin Tin | Na Dhin | Dhin Na\n\n**Why Ektaal for Vilambit Khayal?**\nThe slow tempo of Vilambit means 12 beats pass very slowly — giving the singer enormous space to explore, ornament, and emote within each cycle. A single cycle might take 30–60 seconds at Vilambit tempo.\n\n**Keherwa (8 beats):**\nFor thumri, bhajan, lighter forms:\nDha Ge Na Ti | Na Ka Dhi Na\nVibhag 1: Tali (Sam) | Vibhag 2: Khali\n\n**Rupak Tala (7 beats):**\nTin Tin Na | Dhin Na | Dhin Na\nUnique because Sam itself is Khali — the cycle starts in emptiness.`,
    quiz:[
      { q:"Ektaal has how many beats?", options:["8","10","12","16"], correct:2 },
      { q:"Ektaal is primarily used for:", options:["Fast taans","Vilambit (slow) Khayal","Thumri only","Tarana"], correct:1 },
      { q:"What is unique about Rupak Tala?", options:["It has 9 beats","Sam itself is Khali","It has no Khali","It is only for vocal"], correct:1 }
    ]
  },
  { id:22, level:4, title:"Layakari — Rhythmic Play", duration:"30 min", icon:"🎲",
    content:`**Layakari** (लयकारी) is the art of rhythmic subdivision and play — singing the same melody in different rhythmic patterns within the same Tala cycle.\n\n**The basic subdivisions:**\n\n**Barabar Laya (1:1)** — One note per beat. The baseline.\n\n**Dugun (2:1)** — Two notes per beat. Doubles the speed within the same tempo. The Tala cycle remains unchanged; you simply sing twice as many notes.\n\n**Tigun (3:1)** — Three notes per beat. Triplet feel.\n\n**Chaugun (4:1)** — Four notes per beat. Very fast feeling at Vilambit tempo.\n\n**How to practice Layakari:**\n1. Set a Tala (Teentaal) at Vilambit tempo\n2. Sing a simple phrase in Barabar (S R G M, one per beat)\n3. Now sing it in Dugun (S R G M twice as fast, still arriving at Sam)\n4. The challenge: You must always land on Sam precisely\n\n**Tihai** (तिहाई) — A rhythmic device where a phrase is sung exactly 3 times, ending precisely on Sam. This is one of the most satisfying moments in Indian Classical Music — performer and audience both know where Sam is, and the Tihai's landing is a moment of shared joy.\n\n**Example Tihai:** If Sam is at beat 1, a Tihai phrase P repeated 3 times should end exactly at beat 1. This requires mathematical calculation combined with musical instinct.`,
    quiz:[
      { q:"'Dugun' means singing at:", options:["Half speed","Normal speed","Double speed","Triple speed"], correct:2 },
      { q:"A 'Tihai' is a phrase sung:", options:["Once loudly","Twice then stopping","Exactly 3 times, landing on Sam","4 times in a cycle"], correct:2 },
      { q:"In Layakari, which must ALWAYS stay consistent?", options:["The speed of notes","The Tala cycle and Sam","The number of notes","The pitch"], correct:1 }
    ]
  },

  // LEVEL 5
  { id:23, level:5, title:"Khayal — The Heart of Hindustani Vocal", duration:"35 min", icon:"🎤",
    content:`**Khayal** (ख़याल) — meaning "imagination" or "thought" — is the dominant form of Hindustani Classical vocal music. It reached its peak under the Mughal emperors and remains the primary classical form today.\n\n**Structure of a Khayal performance:**\n\n**1. Alap** (आलाप) — Slow, free exploration of the Raga without rhythm. The tanpura plays; no tabla. This is the meditative heart. Can last 5–30 minutes. Introduces the Raga gradually, note by note.\n\n**2. Vilambit Khayal** — Slow composition (Bandish) set to Ektaal or Tilwada. The singer introduces the fixed composition, then improvises extensively.\n\n**3. Drut Khayal** — Fast composition, usually in Teentaal. More energetic; Taans (fast melodic runs) become prominent.\n\n**4. Tarana** — (Optional) A fast, abstract vocal composition using syllables (na, dir, da, ni) instead of words.\n\n**The Bandish** (बंदिश) — Fixed composition:\n• **Sthayi** — First section, stays in lower/middle register\n• **Antara** — Second section, reaches into upper register\n\n**What makes Khayal great:**\nKhayal is the most improvisational of Indian classical forms. Within the strict grammar of the Raga, the singer is free. Every performance is unique. This balance — absolute rules, infinite freedom — is the genius of the form.`,
    quiz:[
      { q:"'Khayal' means:", options:["Scale","Imagination/thought","Rhythm","Composition"], correct:1 },
      { q:"'Alap' is performed:", options:["With fast tabla","Without rhythm, with tanpura only","In Teentaal only","After the Bandish"], correct:1 },
      { q:"The 'Sthayi' of a Bandish stays in:", options:["Only Taar saptak","Lower/middle register","Only Mandra saptak","All three saptaks equally"], correct:1 }
    ]
  },
  { id:24, level:5, title:"Taan — The Art of Fast Passages", duration:"30 min", icon:"⚡",
    content:`**Taan** (तान) are fast melodic runs — the most technically demanding aspect of Khayal singing. A great Taan is like lightning — brilliant, precise, and over before you fully process it.\n\n**Types of Taan:**\n\n**Saral Taan** — Straight, stepwise movement. S R G M P D N Ṡ at high speed.\n\n**Koot Taan** — With jumps and leaps. Not stepwise — skips over notes.\n\n**Bol Taan** — Sung on the words of the Bandish, not on "aa."\n\n**Gamak Taan** — Sung with Gamak ornament on each note — powerful, forceful.\n\n**Misra Taan** — Mixed patterns, combining different types.\n\n**Building Taan:**\nTaans are not practiced fast first. Build them slowly:\n1. Practice the pattern at Alap tempo (very slow)\n2. Gradually increase speed over weeks and months\n3. Each note must still be clearly defined at full speed\n4. The Taan must start and end on strong beats\n5. Landing on Sam after a Taan is the highest skill\n\n**The golden rule:** A muddy Taan at high speed is worse than a clean Taan at medium speed. Clarity over speed, always.\n\n**What separates masters:** At any speed, every note is audible, in-tune, and musical. Pandit Jasraj's Taans at 80 sound cleaner than most singers at 40.`,
    quiz:[
      { q:"What is a 'Gamak Taan'?", options:["A slow, meditative run","A fast run sung with Gamak ornament on each note","A run on Bandish words","A stepwise ascending run"], correct:1 },
      { q:"How should Taans be built?", options:["Always start fast","Practice fast patterns only","Build from slow, increasing speed gradually","Only in Taar saptak"], correct:2 },
      { q:"'Bol Taan' means:", options:["Taan with jumps","Taan sung on Bandish words","Taan in Mandra saptak","Taan without ornaments"], correct:1 }
    ]
  },
  { id:25, level:5, title:"Raag Maalaa — The Garland of Ragas", duration:"40 min", icon:"🌺",
    content:`**Advanced Raga Knowledge** — Understanding the relationships between Ragas, the Thaat system, and building your personal repertoire.\n\n**The 10 Thaats (Bhatkhande's classification):**\nBhatkhande organized all Ragas into 10 parent scales (Thaats):\n1. **Bilawal** — All shuddha (like C major)\n2. **Kalyan** — Tivra Ma (Yaman belongs here)\n3. **Khamaj** — Komal Ni\n4. **Bhairav** — Komal Re and Dha\n5. **Poorvi** — Komal Re, Tivra Ma, Komal Dha\n6. **Marwa** — Komal Re, Tivra Ma\n7. **Kafi** — Komal Ga and Ni\n8. **Asavari** — Komal Ga, Dha, Ni\n9. **Bhairavi** — Komal Re, Ga, Dha, Ni\n10. **Todi** — Komal Re, Ga, Tivra Ma, Komal Dha\n\n**The 6 Time-Zones of Ragas:**\n• 6 AM–9 AM: Bhairav, Lalit, Gurjari Todi\n• 9 AM–12 PM: Sarang, Bhoopali\n• 12 PM–3 PM: Bhimpalasi, Multani\n• 3 PM–6 PM: Puriya, Shree, Marwa\n• 6 PM–9 PM: Yaman, Kedar, Bihag\n• 9 PM–12 AM: Darbari, Mian ki Malhar, Desh\n\n**Building Your Repertoire:** A performing singer should know 15–20 Ragas deeply. Know 3–4 per time zone. Always be learning a new Raga while maintaining existing ones.`,
    quiz:[
      { q:"How many Thaats are in Bhatkhande's system?", options:["7","8","9","10"], correct:3 },
      { q:"Raga Yaman belongs to which Thaat?", options:["Bilawal","Kalyan","Bhairav","Kafi"], correct:1 },
      { q:"A performing Khayal singer should know how many Ragas deeply?", options:["3–5","7–10","15–20","50+"], correct:2 }
    ]
  }
];

// ============================================================
// PITCH DETECTION CONSTANTS
// ============================================================
const NOTE_NAMES = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
const SWAR_MAP = {
  "C":"Sa","C#":"Komal Re","D":"Re","D#":"Komal Ga","E":"Ga","F":"Ma","F#":"Tivra Ma",
  "G":"Pa","G#":"Komal Dha","A":"Dha","A#":"Komal Ni","B":"Ni"
};

function freqToNote(freq) {
  if (!freq || freq < 80 || freq > 1200) return null;
  const noteNum = 12 * Math.log2(freq / 440) + 69;
  const rounded = Math.round(noteNum);
  const cents = Math.round((noteNum - rounded) * 100);
  const noteName = NOTE_NAMES[((rounded % 12) + 12) % 12];
  const octave = Math.floor(rounded / 12) - 1;
  const swar = SWAR_MAP[noteName] || noteName;
  return { noteName, octave, cents, swar, freq: Math.round(freq) };
}

function autoCorrelate(buf, sampleRate) {
  let SIZE = buf.length;
  let MAX_SAMPLES = Math.floor(SIZE / 2);
  let best_offset = -1, best_correlation = 0, rms = 0;
  for (let i = 0; i < SIZE; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / SIZE);
  if (rms < 0.008) return -1;
  let last_correlation = 1;
  for (let offset = 0; offset < MAX_SAMPLES; offset++) {
    let correlation = 0;
    for (let i = 0; i < MAX_SAMPLES; i++) correlation += Math.abs((buf[i]) - (buf[i + offset]));
    correlation = 1 - (correlation / MAX_SAMPLES);
    if (correlation > 0.9 && correlation > last_correlation) {
      best_correlation = correlation; best_offset = offset;
    }
    if (correlation < last_correlation && best_correlation > 0.9) break;
    last_correlation = correlation;
  }
  if (best_offset === -1) return -1;
  return sampleRate / best_offset;
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [screen, setScreen] = useState("home"); // home | lesson | quiz | pitch
  const [activeLevel, setActiveLevel] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [progress, setProgress] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sg_progress") || "{}"); } catch { return {}; }
  });
  const [quizState, setQuizState] = useState({ idx: 0, selected: null, score: 0, done: false, answers: [] });
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiQuestion, setAiQuestion] = useState("");

  // Pitch detection state
  const [pitchActive, setPitchActive] = useState(false);
  const [pitchData, setPitchData] = useState(null);
  const [targetNote, setTargetNote] = useState("Sa (C)");
  const [pitchHistory, setPitchHistory] = useState([]);
  const [pitchFeedback, setPitchFeedback] = useState("");
  const [pitchSuggestion, setPitchSuggestion] = useState("");
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const micStreamRef = useRef(null);
  const rafRef = useRef(null);

  const saveProgress = useCallback((lessonId, quizScore) => {
    setProgress(prev => {
      const updated = { ...prev, [lessonId]: { completed: true, score: quizScore, date: Date.now() } };
      try { localStorage.setItem("sg_progress", JSON.stringify(updated)); } catch {}
      return updated;
    });
  }, []);

  const completedCount = Object.keys(progress).length;
  const totalLessons = ALL_LESSONS.length;
  const xp = completedCount * 50 + Object.values(progress).reduce((a, p) => a + (p.score || 0) * 10, 0);

  // Pitch detection
  const startPitch = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtxRef.current = ctx;
      const analyser = ctx.createAnalyser();
      analyserRef.current = analyser;
      analyser.fftSize = 2048;
      const src = ctx.createMediaStreamSource(stream);
      src.connect(analyser);
      setPitchActive(true);

      const buf = new Float32Array(analyser.fftSize);
      const detect = () => {
        analyser.getFloatTimeDomainData(buf);
        const freq = autoCorrelate(buf, ctx.sampleRate);
        if (freq > 0) {
          const note = freqToNote(freq);
          if (note) {
            setPitchData(note);
            setPitchHistory(h => [...h.slice(-29), { ...note, t: Date.now() }]);
            // Feedback based on cents deviation
            const abs = Math.abs(note.cents);
            if (abs <= 10) {
              setPitchFeedback("✅ Perfect pitch!");
              setPitchSuggestion("Your intonation is spot-on. Hold this note and feel its resonance.");
            } else if (abs <= 25) {
              const dir = note.cents > 0 ? "slightly sharp (too high)" : "slightly flat (too low)";
              setPitchFeedback(`⚠️ ${dir} by ${abs} cents`);
              setPitchSuggestion(note.cents > 0
                ? `Relax your throat tension slightly. Imagine the note melting downward like honey. Try releasing your jaw.`
                : `Support from your diaphragm more. The note needs a firmer foundation. Imagine lifting your soft palate.`
              );
            } else {
              const dir = note.cents > 0 ? "sharp (too high)" : "flat (too low)";
              setPitchFeedback(`❌ ${abs} cents ${dir} — needs correction`);
              setPitchSuggestion(note.cents > 0
                ? `You are singing too high. Take a breath, reset. Come to Sa first, then approach this note from below via a slow meend (glide). Don't jump to the note — slide gently.`
                : `You are singing too low. Your breath support may be weak. Push from the diaphragm, imagine the note rising. Practice Sa then this note repeatedly until the ear guides you correctly.`
              );
            }
          }
        }
        rafRef.current = requestAnimationFrame(detect);
      };
      detect();
    } catch (e) {
      alert("Microphone access denied. Please allow microphone to use pitch trainer.");
    }
  }, []);

  const stopPitch = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (micStreamRef.current) micStreamRef.current.getTracks().forEach(t => t.stop());
    if (audioCtxRef.current) audioCtxRef.current.close();
    setPitchActive(false);
    setPitchData(null);
  }, []);

  useEffect(() => () => stopPitch(), [stopPitch]);

  const askGuru = useCallback(async (q) => {
    if (!q.trim()) return;
    setAiLoading(true);
    setAiAnswer("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6", max_tokens: 1000,
          system: `You are a professional Hindustani Classical Music guru teaching a beginner vocalist. Give precise, practical, encouraging answers. Use Sanskrit/Hindi terms with English explanations. Keep answers to 3-5 sentences unless more depth is truly needed. Format with line breaks for readability.`,
          messages: [{ role: "user", content: q }]
        })
      });
      const d = await res.json();
      setAiAnswer(d.content?.[0]?.text || "Please try again.");
    } catch { setAiAnswer("Connection error. Please try again."); }
    setAiLoading(false);
  }, []);

  // ---- RENDER ----
  const levelLessons = (lvl) => ALL_LESSONS.filter(l => l.level === lvl);
  const levelProgress = (lvl) => {
    const ls = levelLessons(lvl);
    const done = ls.filter(l => progress[l.id]).length;
    return { done, total: ls.length, pct: Math.round((done / ls.length) * 100) };
  };

  // Colors
  const C = {
    bg: "#0F0A06", card: "#1A1008", border: "#3A2510",
    gold: "#C8922A", saffron: "#E8621A", ivory: "#FAF6EE",
    muted: "#8A7060", text: "#E8DCC8"
  };

  const s = {
    app: { minHeight:"100vh", background: C.bg, color: C.text, fontFamily:"system-ui,sans-serif" },
    header: { background: C.card, borderBottom: `1px solid ${C.border}`, padding:"1rem 1.5rem", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:50 },
    logo: { fontSize:"1.2rem", fontWeight:700, color: C.gold, letterSpacing:"0.05em" },
    xpBadge: { background:"#2A1A08", border:`1px solid ${C.gold}`, borderRadius:20, padding:"0.3rem 0.8rem", fontSize:"0.78rem", color: C.gold },
    navBtn: (active) => ({ background: active ? C.saffron : "transparent", border: `1px solid ${active ? C.saffron : C.border}`, color: active ? "#fff" : C.muted, padding:"0.4rem 1rem", borderRadius:2, cursor:"pointer", fontSize:"0.8rem", transition:"all 0.15s" }),
    card: { background: C.card, border: `1px solid ${C.border}`, borderRadius:4, padding:"1.2rem" },
    btn: (col="#E8621A") => ({ background: col, color:"#fff", border:"none", padding:"0.7rem 1.5rem", borderRadius:2, cursor:"pointer", fontWeight:600, fontSize:"0.88rem", transition:"opacity 0.15s" }),
    pill: (col) => ({ background: col+"22", border:`1px solid ${col}44`, borderRadius:20, padding:"0.2rem 0.7rem", fontSize:"0.72rem", color: col }),
  };

  // HOME
  if (screen === "home") return (
    <div style={s.app}>
      <header style={s.header}>
        <div style={s.logo}>🎵 Sangeet Guru <span style={{fontSize:"0.7rem",color:C.muted,fontWeight:400}}>Hindustani Vocal</span></div>
        <div style={{display:"flex",gap:"0.5rem",alignItems:"center"}}>
          <div style={s.xpBadge}>⚡ {xp} XP</div>
          <button style={s.navBtn(screen==="pitch")} onClick={()=>setScreen("pitch")}>🎤 Pitch Lab</button>
        </div>
      </header>

      <div style={{maxWidth:860,margin:"0 auto",padding:"1.5rem"}}>
        {/* Progress bar */}
        <div style={{...s.card, marginBottom:"1.5rem", borderLeft:`3px solid ${C.saffron}`}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:"0.5rem"}}>
            <span style={{fontSize:"0.85rem",fontWeight:600}}>Your Journey</span>
            <span style={{fontSize:"0.8rem",color:C.muted}}>{completedCount}/{totalLessons} lessons · {xp} XP</span>
          </div>
          <div style={{background:"#2A1A08",borderRadius:4,height:8,overflow:"hidden"}}>
            <div style={{width:`${(completedCount/totalLessons)*100}%`,height:"100%",background:`linear-gradient(90deg,${C.saffron},${C.gold})`,borderRadius:4,transition:"width 0.5s"}}/>
          </div>
        </div>

        {/* Levels */}
        {LEVELS.map(lv => {
          const lp = levelProgress(lv.id);
          const isUnlocked = lv.id === 1 || levelProgress(lv.id-1).pct >= 60;
          return (
            <div key={lv.id} style={{marginBottom:"1.2rem"}}>
              <div style={{display:"flex",alignItems:"center",gap:"0.75rem",marginBottom:"0.75rem"}}>
                <div style={{fontSize:"1.4rem"}}>{lv.icon}</div>
                <div>
                  <div style={{fontWeight:700,fontSize:"1rem"}}>{lv.name} <span style={{color:C.muted,fontWeight:400,fontSize:"0.85rem"}}>— {lv.subtitle}</span></div>
                  <div style={{fontSize:"0.78rem",color:C.muted}}>{lp.done}/{lp.total} complete</div>
                </div>
                {!isUnlocked && <div style={{marginLeft:"auto",...s.pill("#888")}}>🔒 Complete previous level 60%</div>}
                {isUnlocked && lp.pct===100 && <div style={{marginLeft:"auto",...s.pill(C.gold)}}>✓ Complete</div>}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:"0.75rem"}}>
                {levelLessons(lv.id).map(lesson => {
                  const done = !!progress[lesson.id];
                  return (
                    <div key={lesson.id}
                      onClick={() => isUnlocked ? (setCurrentLesson(lesson), setScreen("lesson")) : null}
                      style={{...s.card, cursor: isUnlocked?"pointer":"not-allowed", opacity: isUnlocked?1:0.4,
                        borderLeft:`3px solid ${done?C.gold:lv.color}`,
                        transition:"transform 0.15s,box-shadow 0.15s",
                      }}
                      onMouseEnter={e=>{if(isUnlocked){e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.4)"}}}
                      onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none"}}
                    >
                      <div style={{fontSize:"1.3rem",marginBottom:"0.3rem"}}>{lesson.icon} {done && "✅"}</div>
                      <div style={{fontWeight:600,fontSize:"0.88rem",marginBottom:"0.2rem"}}>{lesson.title}</div>
                      <div style={{fontSize:"0.75rem",color:C.muted}}>⏱ {lesson.duration} · {lesson.quiz.length} questions</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  // PITCH LAB
  if (screen === "pitch") return (
    <div style={s.app}>
      <header style={s.header}>
        <button style={{...s.navBtn(false),marginRight:"0.5rem"}} onClick={()=>{stopPitch();setScreen("home")}}>← Back</button>
        <div style={s.logo}>🎤 Pitch Lab</div>
        <div style={s.xpBadge}>⚡ {xp} XP</div>
      </header>
      <div style={{maxWidth:700,margin:"0 auto",padding:"1.5rem"}}>
        <div style={{...s.card,marginBottom:"1rem",textAlign:"center"}}>
          <div style={{fontSize:"0.8rem",color:C.muted,marginBottom:"0.5rem"}}>TARGET NOTE</div>
          <select value={targetNote} onChange={e=>setTargetNote(e.target.value)}
            style={{background:"#2A1A08",color:C.gold,border:`1px solid ${C.border}`,borderRadius:2,padding:"0.5rem 1rem",fontSize:"0.9rem",marginBottom:"1rem"}}>
            {["Sa (C)","Komal Re (C#)","Re (D)","Komal Ga (D#)","Ga (E)","Ma (F)","Tivra Ma (F#)","Pa (G)","Komal Dha (G#)","Dha (A)","Komal Ni (A#)","Ni (B)"].map(n=>
              <option key={n}>{n}</option>
            )}
          </select>
          <div style={{marginBottom:"1rem"}}>
            {!pitchActive
              ? <button style={s.btn(C.saffron)} onClick={startPitch}>🎤 Start Listening</button>
              : <button style={s.btn("#555")} onClick={stopPitch}>⏹ Stop</button>
            }
          </div>

          {pitchData && (
            <div>
              {/* Big pitch display */}
              <div style={{background:"#2A1A08",borderRadius:6,padding:"1.5rem",marginBottom:"1rem"}}>
                <div style={{fontSize:"2.5rem",fontWeight:800,color:Math.abs(pitchData.cents)<=10?C.gold:Math.abs(pitchData.cents)<=25?"#F5A623":"#E8621A"}}>
                  {pitchData.swar}
                </div>
                <div style={{fontSize:"1rem",color:C.muted}}>{pitchData.noteName}{pitchData.octave} · {pitchData.freq} Hz</div>

                {/* Cents meter */}
                <div style={{margin:"1rem auto",maxWidth:300}}>
                  <div style={{position:"relative",height:24,background:"#1A0E04",borderRadius:12,overflow:"hidden"}}>
                    <div style={{position:"absolute",left:"50%",width:2,height:"100%",background:"#555",transform:"translateX(-50%)",zIndex:2}}/>
                    <div style={{
                      position:"absolute", top:4, height:16, borderRadius:8,
                      width:`${Math.min(Math.abs(pitchData.cents)*2,100)}%`,
                      background: Math.abs(pitchData.cents)<=10?"#2D9348":Math.abs(pitchData.cents)<=25?"#F5A623":"#E8621A",
                      left: pitchData.cents > 0 ? "50%" : `${50-Math.min(Math.abs(pitchData.cents)*2,50)}%`,
                      transition:"all 0.1s"
                    }}/>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.7rem",color:C.muted,marginTop:"0.25rem"}}>
                    <span>← Flat</span><span>In Tune</span><span>Sharp →</span>
                  </div>
                  <div style={{textAlign:"center",fontSize:"0.85rem",marginTop:"0.25rem",color:C.muted}}>
                    {pitchData.cents > 0 ? `+${pitchData.cents}` : pitchData.cents} cents
                  </div>
                </div>
              </div>

              {/* Feedback */}
              <div style={{...s.card,textAlign:"left",borderLeft:`3px solid ${Math.abs(pitchData.cents)<=10?C.gold:"#E8621A"}`}}>
                <div style={{fontWeight:700,fontSize:"1rem",marginBottom:"0.5rem"}}>{pitchFeedback}</div>
                <div style={{fontSize:"0.88rem",color:C.muted,lineHeight:1.6}}>{pitchSuggestion}</div>
              </div>
            </div>
          )}

          {!pitchActive && !pitchData && (
            <div style={{color:C.muted,fontSize:"0.88rem",padding:"1rem"}}>
              Press Start, then sing into your microphone. The app will detect your pitch in real-time and tell you how to correct it.
            </div>
          )}
        </div>

        {/* Ask Guru about pitch */}
        <div style={s.card}>
          <div style={{fontWeight:600,marginBottom:"0.75rem",fontSize:"0.9rem"}}>🧑‍🏫 Ask Guru About Your Pitch Issues</div>
          <textarea
            value={aiQuestion} onChange={e=>setAiQuestion(e.target.value)}
            placeholder="e.g. My Komal Ga always goes sharp. How do I fix it?"
            style={{width:"100%",background:"#2A1A08",border:`1px solid ${C.border}`,borderRadius:2,padding:"0.7rem",color:C.text,fontSize:"0.85rem",minHeight:70,resize:"vertical",boxSizing:"border-box"}}
          />
          <button style={{...s.btn(C.saffron),marginTop:"0.5rem",width:"100%"}} onClick={()=>askGuru(aiQuestion)} disabled={aiLoading}>
            {aiLoading ? "Guru is thinking..." : "Ask Guru ↗"}
          </button>
          {aiAnswer && <div style={{marginTop:"0.75rem",fontSize:"0.85rem",lineHeight:1.7,color:C.text,whiteSpace:"pre-line",borderTop:`1px solid ${C.border}`,paddingTop:"0.75rem"}}>{aiAnswer}</div>}
        </div>
      </div>
    </div>
  );

  // LESSON VIEW
  if (screen === "lesson" && currentLesson) {
    const formatted = currentLesson.content.split("\n").map((line, i) => {
      if (line.startsWith("**") && line.endsWith("**")) return <div key={i} style={{fontWeight:700,color:C.gold,marginTop:"0.75rem",marginBottom:"0.2rem"}}>{line.replace(/\*\*/g,"")}</div>;
      if (line.startsWith("**")) return <div key={i} style={{fontSize:"0.9rem",lineHeight:1.7,marginBottom:"0.1rem"}} dangerouslySetInnerHTML={{__html: line.replace(/\*\*(.*?)\*\*/g,"<strong style='color:#E8DCC8'>$1</strong>")}}/>
      if (line.startsWith("•")) return <div key={i} style={{fontSize:"0.87rem",color:C.muted,paddingLeft:"1rem",marginBottom:"0.15rem"}}>◦ {line.slice(1).trim()}</div>;
      if (line === "") return <div key={i} style={{height:"0.5rem"}}/>
      if (line.startsWith("|")) return <div key={i} style={{fontFamily:"monospace",fontSize:"0.78rem",color:C.muted,marginBottom:"0.1rem"}}>{line}</div>;
      return <div key={i} style={{fontSize:"0.88rem",lineHeight:1.7,marginBottom:"0.1rem"}} dangerouslySetInnerHTML={{__html: line.replace(/\*\*(.*?)\*\*/g,"<strong style='color:#E8DCC8'>$1</strong>")}}/>
    });

    return (
      <div style={s.app}>
        <header style={s.header}>
          <button style={s.navBtn(false)} onClick={()=>setScreen("home")}>← Lessons</button>
          <div style={{fontSize:"0.9rem",fontWeight:600}}>{currentLesson.icon} {currentLesson.title}</div>
          <div style={s.xpBadge}>⚡ {xp} XP</div>
        </header>
        <div style={{maxWidth:740,margin:"0 auto",padding:"1.5rem"}}>
          <div style={{...s.pill(LEVELS.find(l=>l.id===currentLesson.level)?.color||C.gold),marginBottom:"1rem",display:"inline-block"}}>
            Level {currentLesson.level} · {currentLesson.duration}
          </div>
          <div style={{...s.card,marginBottom:"1rem"}}>
            {formatted}
          </div>

          {/* Ask guru inline */}
          <div style={{...s.card,marginBottom:"1rem"}}>
            <div style={{fontWeight:600,fontSize:"0.88rem",marginBottom:"0.5rem"}}>🧑‍🏫 Ask Guru About This Lesson</div>
            <div style={{display:"flex",gap:"0.5rem"}}>
              <input value={aiQuestion} onChange={e=>setAiQuestion(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&askGuru(aiQuestion)}
                placeholder={`Ask about "${currentLesson.title}"...`}
                style={{flex:1,background:"#2A1A08",border:`1px solid ${C.border}`,borderRadius:2,padding:"0.6rem",color:C.text,fontSize:"0.85rem"}}
              />
              <button style={s.btn(C.saffron)} onClick={()=>askGuru(aiQuestion)} disabled={aiLoading}>
                {aiLoading?"...":"Ask"}
              </button>
            </div>
            {aiAnswer && <div style={{marginTop:"0.75rem",fontSize:"0.85rem",lineHeight:1.7,color:C.text,whiteSpace:"pre-line",borderTop:`1px solid ${C.border}`,paddingTop:"0.75rem"}}>{aiAnswer}</div>}
          </div>

          <button style={{...s.btn(C.saffron),width:"100%",padding:"0.9rem"}}
            onClick={()=>{setQuizState({idx:0,selected:null,score:0,done:false,answers:[]});setScreen("quiz")}}>
            Take Quiz & Complete Lesson →
          </button>
        </div>
      </div>
    );
  }

  // QUIZ
  if (screen === "quiz" && currentLesson) {
    const q = currentLesson.quiz[quizState.idx];
    if (quizState.done) {
      const pct = Math.round((quizState.score / currentLesson.quiz.length) * 100);
      const passed = pct >= 60;
      if (passed && !progress[currentLesson.id]) saveProgress(currentLesson.id, quizState.score);
      return (
        <div style={s.app}>
          <header style={s.header}>
            <button style={s.navBtn(false)} onClick={()=>setScreen("home")}>← Home</button>
            <div style={{fontSize:"0.9rem",fontWeight:600}}>Quiz Result</div>
            <div style={s.xpBadge}>⚡ {xp} XP</div>
          </header>
          <div style={{maxWidth:500,margin:"3rem auto",padding:"1.5rem",textAlign:"center"}}>
            <div style={{fontSize:"4rem",marginBottom:"1rem"}}>{pct===100?"🏆":pct>=60?"✅":"📚"}</div>
            <div style={{fontSize:"2rem",fontWeight:800,color:passed?C.gold:"#E8621A",marginBottom:"0.5rem"}}>{pct}%</div>
            <div style={{fontSize:"1rem",color:C.muted,marginBottom:"1.5rem"}}>{quizState.score}/{currentLesson.quiz.length} correct {passed?"· +50 XP earned!":"· Review and retry"}</div>
            <div style={{...s.card,textAlign:"left",marginBottom:"1.5rem"}}>
              {currentLesson.quiz.map((qq,i)=>(
                <div key={i} style={{padding:"0.6rem 0",borderBottom:`1px solid ${C.border}`,fontSize:"0.85rem"}}>
                  <span style={{color:quizState.answers[i]===qq.correct?C.gold:"#E8621A"}}>{quizState.answers[i]===qq.correct?"✓":"✗"}</span>
                  <span style={{marginLeft:"0.5rem",color:C.muted}}>{qq.q}</span>
                  {quizState.answers[i]!==qq.correct && <div style={{fontSize:"0.78rem",color:C.gold,marginLeft:"1.2rem"}}>Answer: {qq.options[qq.correct]}</div>}
                </div>
              ))}
            </div>
            <div style={{display:"flex",gap:"0.75rem",justifyContent:"center"}}>
              {!passed && <button style={s.btn("#555")} onClick={()=>setQuizState({idx:0,selected:null,score:0,done:false,answers:[]})}>Retry Quiz</button>}
              <button style={s.btn(C.saffron)} onClick={()=>setScreen("home")}>Continue Learning →</button>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div style={s.app}>
        <header style={s.header}>
          <button style={s.navBtn(false)} onClick={()=>setScreen("lesson")}>← Lesson</button>
          <div style={{fontSize:"0.9rem",fontWeight:600}}>Question {quizState.idx+1} of {currentLesson.quiz.length}</div>
          <div style={s.xpBadge}>⚡ {xp} XP</div>
        </header>
        <div style={{maxWidth:600,margin:"3rem auto",padding:"1.5rem"}}>
          {/* Progress dots */}
          <div style={{display:"flex",gap:"0.4rem",marginBottom:"1.5rem",justifyContent:"center"}}>
            {currentLesson.quiz.map((_,i)=>(
              <div key={i} style={{width:10,height:10,borderRadius:"50%",background:i<quizState.idx?C.gold:i===quizState.idx?C.saffron:C.border}}/>
            ))}
          </div>
          <div style={{...s.card,marginBottom:"1rem"}}>
            <div style={{fontWeight:600,fontSize:"1rem",marginBottom:"1.2rem",lineHeight:1.5}}>{q.q}</div>
            {q.options.map((opt,i)=>{
              let bg = "transparent", border = C.border, col = C.text;
              if (quizState.selected !== null) {
                if (i === q.correct) { bg="#1A3A1A"; border="#2D9348"; col="#6DDE88"; }
                else if (i === quizState.selected && i !== q.correct) { bg="#3A1010"; border="#E8621A"; col="#E8621A"; }
              } else if (quizState.selected === i) { bg="#2A1A08"; border=C.gold; }
              return (
                <div key={i} onClick={()=>{if(quizState.selected===null)setQuizState(s=>({...s,selected:i}))}}
                  style={{padding:"0.8rem 1rem",border:`1px solid ${border}`,borderRadius:3,marginBottom:"0.5rem",
                    cursor:quizState.selected===null?"pointer":"default",background:bg,color:col,fontSize:"0.88rem",transition:"all 0.15s"}}>
                  {opt}
                </div>
              );
            })}
          </div>
          {quizState.selected !== null && (
            <button style={{...s.btn(C.saffron),width:"100%",padding:"0.9rem"}} onClick={()=>{
              const correct = quizState.selected === q.correct;
              const newAnswers = [...quizState.answers, quizState.selected];
              const newScore = quizState.score + (correct?1:0);
              const nextIdx = quizState.idx + 1;
              if (nextIdx >= currentLesson.quiz.length) {
                setQuizState(s=>({...s,score:newScore,done:true,answers:newAnswers}));
              } else {
                setQuizState(s=>({...s,idx:nextIdx,selected:null,score:newScore,answers:newAnswers}));
              }
            }}>
              {quizState.idx+1 < currentLesson.quiz.length ? "Next Question →" : "See Results →"}
            </button>
          )}
        </div>
      </div>
    );
  }

  return <div style={s.app}><div style={{padding:"2rem",textAlign:"center",color:C.muted}}>Loading...</div></div>;
}
