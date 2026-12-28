import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@fontsource/pixelify-sans/latin-500.css";
import "@fontsource/pixelify-sans/latin-700.css";
import "@fontsource-variable/outfit";
import { SITE_URL } from "@/lib/config";
import "./globals.css";

const nastaliq = localFont({ src: "./fonts/nastaliq-wordmark.woff2", variable: "--font-nastaliq", display: "block" });

const description = "Seven questions a day. The rarer your answer, the further you fly. The rare-answer trivia game for Pakistanis everywhere.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Pakrillion: The Daily Descent",
  description,
  applicationName: "Pakrillion",
  appleWebApp: { capable: true, title: "Pakrillion", statusBarStyle: "black-translucent" },
  openGraph: { title: "Pakrillion: The Daily Descent", description, url: "/", siteName: "Pakrillion", type: "website" },
  twitter: { card: "summary_large_image", title: "Pakrillion: The Daily Descent", description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#052e20",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={nastaliq.variable}>
      <body>{children}</body>
    </html>
  );
}
