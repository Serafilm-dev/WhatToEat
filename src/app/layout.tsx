import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/charm/thai-700.css";
import "@fontsource/kalam/latin-700.css";
import "@fontsource/mali/thai-500.css";
import "@fontsource/mali/thai-700.css";
import "@fontsource/trirong/thai-500.css";
import Navbar from "@/components/Navbar";
import { FavoritesProvider } from "@/components/Favorites";
import BrushCursor from "@/components/BrushCursor";
import "./globals.css";

export const metadata: Metadata = {
  title: "What to Eat",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th">
      <body>
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <defs>
            {[2, 8, 5, 13].map((seed, i) => (
              <filter key={seed} id={`ink-${i}`} colorInterpolationFilters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency=".038" numOctaves="2" seed={seed} result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            ))}
          </defs>
        </svg>
        <FavoritesProvider>
          <Navbar />
          {children}
        </FavoritesProvider>
        <BrushCursor />
      </body>
    </html>
  );
}
