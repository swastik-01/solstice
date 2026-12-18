import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { ReservationProvider } from "@/context/ReservationContext";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SanctuaryNav } from "@/components/layout/SanctuaryNav";
import { SolsticeFooter } from "@/components/layout/SolsticeFooter";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: {
    default: "SOLSTICE · Coastal Sanctuary & Thermal Retreat",
    template: "%s · SOLSTICE",
  },
  description:
    "Discover a world beyond the ordinary. Coastal cliffside villas, subterranean saltwater baths, interactive sunlight exploration, and private concierge stays.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-linen text-espresso antialiased">
        <ReservationProvider>
          <SmoothScrollProvider>
            <SanctuaryNav />
            <main className="flex-1">{children}</main>
            <SolsticeFooter />
          </SmoothScrollProvider>
        </ReservationProvider>
      </body>
    </html>
  );
}
