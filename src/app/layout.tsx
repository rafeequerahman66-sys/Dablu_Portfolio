import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Priyabrata Sahu, known as Dablu, is a freelance cinematographer working on commercial advertisements. Explore his approach to visual storytelling.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Priyabrata Sahu — Cinematographer",
  description,
  applicationName: "Priyabrata Sahu",
  authors: [{ name: "Priyabrata Sahu" }],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    title: "Priyabrata Sahu — Cinematographer",
    description,
    siteName: "Priyabrata Sahu",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Priyabrata Sahu — Cinematographer",
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
