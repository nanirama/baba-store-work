import type { Metadata, Viewport } from "next";

import "./globals.css";

function adminSiteOrigin(): string {
  const raw = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  try {
    return new URL(raw).origin;
  } catch {
    return "http://localhost:3000";
  }
}

export const metadata: Metadata = {
  metadataBase: new URL(adminSiteOrigin()),
  title: {
    default: "Baba.ge Admin",
    template: "%s | Baba.ge Admin",
  },
  robots: { index: false, follow: false },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ka" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
