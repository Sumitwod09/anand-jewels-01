import type { Metadata, Viewport } from "next";
import { Belleza, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import WhatsAppButton from "@/components/WhatsAppButton";

// FontAwesome optimization
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;

const belleza = Belleza({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-belleza",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "Anand Jewels — Custom Gold Jewellery & Bespoke Bridal Sets Mumbai",
    template: "%s | Anand Jewels",
  },
  description:
    "Discover Anand Jewels, Mumbai's premier destination for custom handmade gold jewellery, bespoke bridal sets, and minimalist daily wear. Explore our BIS hallmarked gold and sustainable artisan designs.",
  keywords: [
    "Anand Jewels", "Custom Gold Jewellery", "Bespoke Bridal Sets", 
    "Mumbai Artisan", "Minimalist Daily Wear", "BIS Hallmarked Gold", 
    "22K & 24K Gold Rates", "Sustainable Gold", "gold jewellery Mumbai",
    "bridal gold sets Mumbai", "artisan gold rings", "handcrafted jewelry designs",
    "dainty gold necklaces", "minimalist earrings", "22k gold price Mumbai"
  ],
  authors: [{ name: "Anand Jewels" }],
  creator: "Anand Jewels",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://anandjewels.com",
    siteName: "Anand Jewels",
    title: "Anand Jewels — Custom Gold Jewellery & Bespoke Bridal Sets",
    description: "Bespoke gold jewellery & bridal sets. BIS hallmarked. Mumbai's trusted artisan jeweller.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Anand Jewels" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anand Jewels",
    description: "Custom handmade gold and bespoke bridal jewellery from Mumbai.",
    images: ["/og-image.jpg"],
  },
  manifest: "/manifest.json",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#150C0C",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${belleza.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body>
        <Header />
        <main className="page-wrapper">{children}</main>
        <Footer />
        <BottomNav />
        <WhatsAppButton />
      </body>
    </html>
  );
}
