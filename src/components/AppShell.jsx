"use client";

import AppBrand from "@/components/AppBrand.jsx";
import UserAvatar from "@/components/ui/UserAvatar";
import { APP_SHORT_TAGLINE } from "@/lib/brand.js";
import { DEV_UNLOCK_ALL } from "@/lib/dev";

const NAV_ITEMS = [
  { id: "home", label: "Learn", icon: "📚", desktop: "Lessons" },
  { id: "guide", label: "Guide", icon: "📖", desktop: "Guide" },
  { id: "riyaz", label: "Practice", icon: "🕯️", desktop: "Riyaz" },
  { id: "studio", label: "Studio", icon: "🎵", desktop: "Studio" },
];

export default function AppShell({
  screen,
  setScreen,
  profile,
  authPhotoURL,
  xp,
  streak,
  tanpuraPlaying = false,
  onStopTanpura,
  profileOpen,
  onProfileOpen,
  onNavigate,
  children,
}) {
  const mainScreen = ["lesson", "quiz"].includes(screen)
    ? "home"
    : screen === "tanpura" || screen === "pitch" || screen === "recordings"
      ? "studio"
      : screen;

  const go = (id) => {
    onNavigate?.();
    setScreen(id);
  };

  return (
    <div className="app-root">
      <header className="topbar">
        <div className="topbar-brand">
          <AppBrand compact showTagline={false} className="topbar-app-brand" />
          <span className="topbar-sub">
            {profile?.name ? `Namaste, ${profile.name.split(" ")[0]}` : APP_SHORT_TAGLINE}
          </span>
        </div>
        <nav className="desktop-nav" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-pill ${mainScreen === item.id ? "active" : ""}`}
              onClick={() => go(item.id)}
              aria-current={mainScreen === item.id ? "page" : undefined}
            >
              {item.desktop}
            </button>
          ))}
        </nav>
        <div className="topbar-meta">
          {DEV_UNLOCK_ALL && (
            <span className="badge badge-dev" title="Development build — all parts unlocked">
              DEV
            </span>
          )}
          {tanpuraPlaying && (
            <button
              type="button"
              className="badge badge-tanpura-live"
              onClick={onStopTanpura}
              aria-label="Stop tanpura drone"
              title="Tanpura is playing — tap to stop"
            >
              ● Stop drone
            </button>
          )}
          {streak.count > 0 && (
            <span className="badge badge-streak" title="Practice streak">
              🔥 {streak.count}
            </span>
          )}
          <span className="badge badge-xp" title="Experience points">
            {xp} XP
          </span>
          <button
            type="button"
            className={`profile-avatar-btn ${profileOpen ? "open" : ""}`}
            onClick={onProfileOpen}
            aria-label="Open profile and settings"
            aria-expanded={profileOpen}
            aria-haspopup="dialog"
          >
            <UserAvatar name={profile?.name} photoURL={authPhotoURL} size={36} />
          </button>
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
            aria-current={mainScreen === item.id ? "page" : undefined}
          >
            <span className="icon" aria-hidden="true">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export { NAV_ITEMS };
