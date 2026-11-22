import type { Metadata } from "next";
import { Outfit, Montserrat } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["100", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lifeline Wellness | Human Performance Center",
  description:
    "Science-backed recovery and performance. Red light therapy, cryotherapy, IV therapy, and more — driven by real data about your body.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
