import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_URL, profile } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "optional" });
// "optional": the preloaded font is used if it arrives within ~100ms, otherwise
// the metric-matched fallback stays. No late swap means no LCP re-render.
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "optional", preload: false });

const title = `${profile.name} — ${profile.role}`;
const description =
  "Senior full-stack software engineer with 7+ years building web, mobile and backend systems with React, Next.js, React Native, Node.js and TypeScript. Frontend lead on Nigeria’s NEMSAS emergency medical platform.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${profile.shortName}` },
  description,
  applicationName: `${profile.shortName} Portfolio`,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  keywords: [
    "Enaholo Akhere",
    "Enaholo Desmond Akhere",
    "Full-Stack Software Engineer",
    "Senior Frontend Engineer",
    "React developer",
    "Next.js developer",
    "TypeScript",
    "Node.js",
    "Nigeria software engineer",
    "NEMSAS",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: `${profile.shortName} Portfolio`,
    title,
    description,
    locale: "en_US",
    firstName: "Enaholo",
    lastName: "Akhere",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen overflow-x-clip">{children}</body>
    </html>
  );
}
