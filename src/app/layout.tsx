import type { Metadata } from "next";
import {
  Chakra_Petch,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const chakra = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "PITLANE // 1:64 — DieCast HotWheels Market",
  description:
    "Motorsport collector pit-lane marketplace for 1:64 HotWheels RLC Exclusives, Super Treasure Hunts, Car Culture Real Riders, and rare diecast castings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${chakra.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#0A0B0E] text-zinc-100 font-sans antialiased selection:bg-[#E11D48] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
