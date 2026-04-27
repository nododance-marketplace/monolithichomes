import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

// Fraunces — closest free Google Font to the actual Monolithic wordmark.
// Modern serif with wedge-style serifs, even-weight strokes, geometric "O".
// Variable axes available: opsz (optical size), SOFT, WONK.
const display = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap"
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Monolithic Homes — Homes from the earth. Built to endure.",
  description:
    "The first 3D-printed home building company in the Carolinas. Homes printed from local clay, designed by AI, delivered turn-key in under 30 days.",
  metadataBase: new URL("https://monolithichomes.com"),
  openGraph: {
    title: "Monolithic Homes",
    description:
      "3D-printed homes built from North Carolina clay, designed by AI, delivered turn-key in under 30 days.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans antialiased bg-limestone text-charcoal">
        {children}
      </body>
    </html>
  );
}
