import type { Metadata, Viewport } from "next";
import { DM_Sans, Outfit, Playfair_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";
import MadeBy from "@/components/MadeBy";
import { EVENT } from "@/utils/event";

const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-outfit", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-dm-sans", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-space-grotesk", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600"], style: ["normal", "italic"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"
  ),
  title: `${EVENT.name} · ${EVENT.presenter}`,
  description: `${EVENT.name}, ${EVENT.dateLong} at ${EVENT.venue}, ${EVENT.city}.`,
  icons: { icon: "/assets/img/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#21154F",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable} ${spaceGrotesk.variable} ${playfair.variable}`}>
      <body>
        {children}
        <MadeBy />
      </body>
    </html>
  );
}
