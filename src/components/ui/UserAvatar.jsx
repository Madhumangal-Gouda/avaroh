"use client";

/** User avatar — Google photo or initials on a gold ring. */
export default function UserAvatar({ name = "", photoURL, size = 36 }) {
  const initials = name
    ? name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("")
    : "🎵";

  if (photoURL) {
    return (
      <img
        src={photoURL}
        alt=""
        className="user-avatar user-avatar-img"
        width={size}
        height={size}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <span className="user-avatar user-avatar-initials" style={{ width: size, height: size, fontSize: size * 0.38 }}>
      {initials.length <= 2 ? initials : "🎵"}
    </span>
  );
}
