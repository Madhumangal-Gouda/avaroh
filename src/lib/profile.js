export const DEFAULT_PROFILE = {
  onboardingComplete: false,
  name: "",
  voiceType: "male",
  experience: "beginner",
  dailyMinutes: 20,
  goal: "home-riyaz",
  saPitch: 147,
};

export function loadProfile() {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  try {
    const raw = localStorage.getItem("sg_profile");
    if (!raw) return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile) {
  if (typeof window === "undefined") return;
  localStorage.setItem("sg_profile", JSON.stringify(profile));
  localStorage.setItem("sg_settings", JSON.stringify({
    saPitch: profile.saPitch,
    tanpuraVolume: 0.85,
  }));
}

export const VOICE_SA_MAP = {
  male: 147,
  female: 220,
};

export const EXPERIENCE_OPTIONS = [
  { id: "beginner", label: "Complete beginner", desc: "Never studied classical vocal" },
  { id: "some", label: "Some exposure", desc: "Heard / tried a little" },
  { id: "returning", label: "Returning student", desc: "Studied before, restarting" },
];

export const GOAL_OPTIONS = [
  { id: "home-riyaz", label: "Daily riyaz at home", desc: "No time for physical class" },
  { id: "foundation", label: "Strong foundations", desc: "Shruti, sargam, first ragas" },
  { id: "perform", label: "Perform someday", desc: "Khayal / home concerts" },
];

export const MINUTES_OPTIONS = [
  { id: 15, label: "15 min / day" },
  { id: 20, label: "20 min / day" },
  { id: 30, label: "30 min / day" },
];
