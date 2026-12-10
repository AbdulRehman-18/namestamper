import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Shantell_Sans,
} from "next/font/google";
import "./globals.css";
import { initializeTheme } from "./theme";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const shantellSans = Shantell_Sans({
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NameStamper — Tactile Ink Stamps & Enamel Pins",
  description:
    "Postal seals, labyrinth hankos, mascot stamps, and hard-enamel pins for the web.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${shantellSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body className="paper-desk min-h-screen">{children}</body>
    </html>
  );
}
