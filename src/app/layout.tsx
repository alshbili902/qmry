import type { Metadata, Viewport } from "next";
import { Amiri, Aref_Ruqaa, IBM_Plex_Sans_Arabic } from "next/font/google";
import { qamariConfig } from "@/config/qamari-content";
import { UniverseStateProvider } from "@/context/universe-state-context";
import { ShareProvider } from "@/context/share-context";
import { PersistentYouTubeHost } from "@/components/chrome/PersistentYouTubeHost";
import "./globals.css";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-aref-ruqaa",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${qamariConfig.identity.projectNameAr} | ${qamariConfig.identity.projectNameEn}`,
  description: qamariConfig.identity.metaDescription,
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title: `${qamariConfig.identity.projectNameAr} — ${qamariConfig.identity.taglineAr}`,
    description: qamariConfig.identity.metaDescription,
    locale: "ar_SA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${qamariConfig.identity.projectNameAr} | ${qamariConfig.identity.projectNameEn}`,
    description: qamariConfig.identity.metaDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#050712",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmPlexArabic.variable} ${amiri.variable} ${arefRuqaa.variable}`}
    >
      <body className="bg-void text-ivory antialiased selection:bg-champagne/25 selection:text-ivory">
        <PersistentYouTubeHost />
        <UniverseStateProvider>
          <ShareProvider>{children}</ShareProvider>
        </UniverseStateProvider>
      </body>
    </html>
  );
}
