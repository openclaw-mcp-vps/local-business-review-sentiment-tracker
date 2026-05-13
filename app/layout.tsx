import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReviewPulse — Track Sentiment Across All Review Platforms",
  description: "Monitor Google, Yelp, Facebook reviews in one dashboard. AI-powered sentiment tracking and instant alerts for local businesses."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bbfa134f-c059-4228-925e-276026d966ed"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
