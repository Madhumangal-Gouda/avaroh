"use client";

const NAV_ITEMS = [
  { id: "home", label: "Learn", icon: "📚", desktop: "Lessons" },
  { id: "guide", label: "Guide", icon: "📖", desktop: "Guide" },
  { id: "riyaz", label: "Practice", icon: "🕯️", desktop: "Riyaz" },
  { id: "studio", label: "Studio", icon: "🎵", desktop: "Studio" },
  { id: "profile", label: "You", icon: "👤", desktop: "Profile" },
];

export default function AppShell({
  screen,
  setScreen,
  profile,
  xp,
  streak,
  onNavigate,
  children,
}) {
  const mainScreen = ["lesson", "quiz"].includes(screen) ? "home" : screen === "tanpura" || screen === "pitch" || screen === "recordings" ? "studio" : screen;

  const go = (id) => {
    onNavigate?.();
    setScreen(id);
  };

  return (
    <div className="app-root">
      <header className="topbar">
        <div className="topbar-brand">
          <span className="topbar-title">Sangeet Guru</span>
          <span className="topbar-sub">
            {profile?.name ? `Namaste, ${profile.name}` : "Hindustani Vocal"}
          </span>
        </div>
        <nav className="desktop-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-pill ${mainScreen === item.id ? "active" : ""}`}
              onClick={() => go(item.id)}
            >
              {item.desktop}
            </button>
          ))}
        </nav>
        <div className="topbar-meta">
          {streak.count > 0 && <span className="badge badge-streak">🔥 {streak.count}</span>}
          <span className="badge">{xp} XP</span>
        </div>
      </header>

      <main className="app-main">{children}</main>

      <nav className="bottom-nav" aria-label="Main">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`bottom-nav-item ${mainScreen === item.id ? "active" : ""}`}
            onClick={() => go(item.id)}
          >
            <span className="icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export { NAV_ITEMS };
