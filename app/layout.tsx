import "./globals.css";

import { Copse } from "next/font/google";

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

import RegionProvider from "@/store/RegionContext";
import CookieBanner from "@/components/general/CookiesModal";
import GoogleAnalytics from "@/components/general/GoogleAnalytics";
import { getCookieConsent } from "@/actions/cookies";
import { Metadata } from "@/types/seo";

const copse = Copse({
  variable: "--font-copse",
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Eloquent Shelf",
  description:
    "Curated non-fiction for curious minds - a place to discover books and ideas that matter.",
  openGraph: {
    images: [
      {
        url: `/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Eloquent Shelf OG Image",
      },
    ],
  },
  metadataBase: new URL("https://www.eloquentshelf.com"),
  alternates: {
    canonical: "https://www.eloquentshelf.com/",
  },
};

const RootLayout: React.FC<{ children: React.ReactNode }> = async ({ children }) => {
  const consent = await getCookieConsent();

  return (
    <html lang="en" className="bg-parchment">
      <body
        className={`${copse.variable} antialiased w-full text-black bg-parchment`}
      >
        <RegionProvider>
          <Header />
          <main className="relative px-4 py-8 max-w-[1200px] min-h-[calc(100vh-56px-147px)] mx-auto text-black bg-parchment">
            {children}
          </main>
          <Footer />
          <CookieBanner />
        </RegionProvider>
        <GoogleAnalytics consent={consent?.analytics || false} />
      </body>
    </html>
  );
};

export default RootLayout;
