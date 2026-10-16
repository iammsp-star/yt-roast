import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TubeRoast — Get Your YouTube Roasted",
  description: "Your YouTube subscriptions, roasted by AI.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-roastBlack text-slate-100 antialiased selection:bg-neonRed selection:text-white">
        {children}
      </body>
    </html>
  );
}
