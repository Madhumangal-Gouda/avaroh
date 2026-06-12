import "./globals.css";

export const metadata = {
  title: "Sangeet Guru — Hindustani Vocal",
  description: "Learn Indian classical singing from beginner to Khayal — local, offline-first.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Sangeet Guru",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
