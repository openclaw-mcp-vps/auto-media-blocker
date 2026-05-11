import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Auto Media Blocker — Block Auto-Playing Media Across All Browsers",
  description:
    "Browser extension and system-level tool that prevents auto-playing videos, audio, and animations with granular controls. Perfect for productivity and accessibility."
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
          data-website-id="a9305d58-4456-4507-a5bd-e6f571ada04b"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
