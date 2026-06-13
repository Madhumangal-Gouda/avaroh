import "./globals.css";
import ThemeInit from "@/components/ThemeInit";
import { APP_DESCRIPTION, APP_NAME } from "@/lib/brand.js";

export const metadata = {
  title: `${APP_NAME} — Hindustani Vocal`,
  description: APP_DESCRIPTION,
  manifest: "/manifest.json",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  appleWebApp: {
    capable: true,
    title: APP_NAME,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <ThemeInit />
        {children}
      </body>
    </html>
  );
}
