/** @typedef {{ step: number, name: string, time: string, minutes: number, desc: string, optional?: boolean }} RiyazStep */

const BASE_STEPS = [
  {
    key: "shruti",
    name: "Tanpura + Shruti",
    weight: 0.2,
    desc: "After Ch 18 breathing checklist. Tanpura on — hum Sa and match pitch.",
  },
  {
    key: "tala",
    name: "Tala",
    weight: 0.14,
    desc: "Riyaz tab → Tala player. Clap one avartan before sargam (Part VI Ch 59+).",
  },
  {
    key: "sargam",
    name: "Sargam",
    weight: 0.26,
    desc: "Slow Sa Re Ga Ma Pa Dha Ni Sā in madhya saptak. Clarity over speed.",
  },
  {
    key: "pattern",
    name: "Alankar or Raga",
    weight: 0.26,
    desc: "One alankar from Part III or a raga phrase from the Music Guide.",
  },
  {
    key: "review",
    name: "Record & Review",
    weight: 0.12,
    desc: "Studio → Record tab. Listen once — note pitch and breath, not judgment.",
    optional: true,
  },
  {
    key: "shravan",
    name: "Shravan",
    weight: 0.1,
    desc: "Guide → pick a reference recording. Listen deeply — one phrase only.",
    optional: true,
  },
];

const EXPERIENCE_TWEAKS = {
  beginner: { shruti: "+2 min focus on matching Sa", pattern: "Alankars only — no raga yet" },
  some: { pattern: "Alternate alankar and short raga sargam" },
  returning: { shruti: "Include mandra Sa check", pattern: "Raga bandish or palta when ready" },
};

const GOAL_TWEAKS = {
  "home-riyaz": {},
  foundation: { sargam: "Add one octave expansion drill", pattern: "Prioritize alankars + ear training" },
  perform: { review: "Record every session", shravan: "Study one master recording per week" },
};

/** @param {number} totalMinutes @param {boolean} optional */
function formatStepTime(totalMinutes, optional) {
  if (optional && totalMinutes <= 15) return "skip";
  const m = Math.max(1, Math.round(totalMinutes));
  return `${m} min`;
}

/**
 * Build a daily riyaz plan from profile settings.
 * @param {{ dailyMinutes?: number, experience?: string, goal?: string }} profile
 * @returns {{ steps: RiyazStep[], totalMinutes: number, label: string }}
 */
export function buildRiyazPlan(profile = {}) {
  const totalMinutes = profile.dailyMinutes || 20;
  const experience = profile.experience || "beginner";
  const goal = profile.goal || "home-riyaz";
  const expTweak = EXPERIENCE_TWEAKS[experience] || {};
  const goalTweak = GOAL_TWEAKS[goal] || {};

  const compact = totalMinutes <= 15;
  const steps = BASE_STEPS.filter((s) => !(compact && s.optional))
    .map((base, i) => {
      const minutes = Math.max(1, Math.round(totalMinutes * base.weight));
      let desc = base.desc;
      if (expTweak[base.key]) desc = expTweak[base.key];
      if (goalTweak[base.key]) desc = goalTweak[base.key];
      return {
        step: i + 1,
        name: base.name,
        minutes,
        time: formatStepTime(minutes, base.optional),
        desc,
        optional: base.optional,
      };
    });

  const labels = {
    beginner: "Beginner",
    some: "Some exposure",
    returning: "Returning student",
  };

  return {
    steps,
    totalMinutes,
    label: `${labels[experience] || "Beginner"} · ${totalMinutes} min/day`,
  };
}

export const SCHEDULE_TEMPLATES = {
  beginner: {
    title: "Beginner (months 1–6)",
    blocks: ["Morning preferred · same time daily", "15–20 min minimum", "Shruti before sargam always"],
  },
  intermediate: {
    title: "Intermediate (6–24 months)",
    blocks: ["30–45 min when possible", "Add palte + one raga focus per month", "Weekly recording review"],
  },
  advanced: {
    title: "Advanced (2+ years)",
    blocks: ["60–90 min split AM/PM if needed", "Vilambit + drut in same raga", "Regular guru or peer feedback"],
  },
};
