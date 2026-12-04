import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Furniture Marketplace AI Integration — Experience Intelligence Platform Case Study",
  description: "An editorial technical case study documenting the AI-Powered Experience Intelligence Platform: an end-to-end market intelligence automation system built for Furniture Marketplace using n8n and Google Gemini.",
  authors: [{ name: "AI Automation Architect" }],
  keywords: [
    "AI Process Automation",
    "Experience Intelligence",
    "Furniture Marketplace",
    "Google Gemini",
    "n8n",
    "Experience Economy",
    "Market Intelligence",
    "Case Study",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased min-h-screen selection:bg-primary/20 bg-canvas-light dark:bg-canvas-dark text-text-primary-light dark:text-text-primary-dark transition-colors duration-200">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
