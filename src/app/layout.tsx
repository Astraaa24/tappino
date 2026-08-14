import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartToast } from "@/components/cart/CartToast";
import { Header } from "@/components/layout/Header";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { siteConfig } from "@/lib/config";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tappino — Premium Coffee | SIP. CHILL. REPEAT.",
    template: "%s | Tappino",
  },
  description:
    "Tappino — premium coffee culture with bold flavors and chill vibes. Order iced coffee, hot coffee, and Tappino specials online.",
  keywords: ["Tappino", "coffee", "iced coffee", "filter coffee", "premium coffee", "coffee shop"],
  openGraph: {
    title: "Tappino — SIP. CHILL. REPEAT.",
    description: "Premium coffee culture for the chill generation.",
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    images: [
      {
        url: "https://res.cloudinary.com/dsqxboxoc/image/upload/v1786688501/officialtappino_14050523_114952927_q7nlwe.jpg",
        width: 1080,
        height: 1080,
        alt: "Tappino Official Logo",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0b0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <CartProvider>
          {/* Loading screen — mounts first, fades out after ~2s */}
          <LoadingScreen />
          {/* Custom cursor — desktop only, no-op on touch */}
          <CustomCursor />

          <Header />
          <main>{children}</main>
          <CartDrawer />
          {/* Cart add toast — fires on every addItem */}
          <CartToast />
        </CartProvider>
      </body>
    </html>
  );
}
