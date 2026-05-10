import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MeetingPulse – Track Team Energy During Video Calls",
  description:
    "Analyze Zoom meeting audio in real-time. Measure speaking time, voice tone, and participation patterns to identify low-engagement meetings."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="996c1542-b39a-4b7e-8452-501028578e79"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
