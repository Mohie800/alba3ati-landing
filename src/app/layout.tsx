import type { Metadata, Viewport } from "next";
import { Aref_Ruqaa, Cairo, Reem_Kufi, Rubik } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

// Google Analytics 4 measurement ID. Override with NEXT_PUBLIC_GA_ID if needed.
const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim() || "G-141C8EGZXW";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://alba3ati.mohyeldeen.dev";
const metadataBase = new URL(siteUrl);

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const reemKufi = Reem_Kufi({
  variable: "--font-reem-kufi",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

const arefRuqaa = Aref_Ruqaa({
  variable: "--font-ruqaa",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
});

export const viewport: Viewport = {
  themeColor: "#12162e",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "لعبة البعاتي | لعبة أدوار اجتماعية سودانية",
    template: "%s | البعاتي",
  },
  applicationName: "البعاتي",
  description:
    "البعاتي لعبة أدوار سرية سودانية. العبها أونلاين بالصوت مع 5 إلى 20 لاعب، أو مع الشلة على تلفون واحد بدون إنترنت. مجانية على Android.",
  keywords: [
    // Brand
    "لعبة البعاتي",
    "البعاتي",
    "بعاتي",
    "تحميل لعبة البعاتي",
    "لعبة البعاتي اونلاين",
    "لعبة البعاتي تنزيل",
    // Genre — Arabic
    "لعبة أدوار",
    "لعبة أدوار سرية",
    "لعبة اجتماعية",
    "لعبة سودانية",
    "ألعاب سودانية",
    "ألعاب جماعية",
    "العاب جماعية اونلاين",
    "لعبة صوتية",
    "العاب صوتية جماعية",
    "لعبة مافيا",
    "لعبة مافيا عربية",
    "لعبة مافيا صوتية",
    "لعبة الذئاب",
    "لعبة الجاسوس",
    "من هو الجاسوس",
    "لعبة قروب",
    "العاب مع الاصدقاء",
    "العاب مع الاصحاب",
    "ألعاب أونلاين",
    "لعبة تخمين الأدوار",
    // Roles / in-game terms
    "العمدة",
    "الكاشف",
    "ابو جنزير",
    "وَد الزلط",
    "شيخ الدمازين",
    "بله اب سيف",
    // English
    "Alba3ati",
    "Alba3ati game",
    "download Alba3ati",
    "Mafia game",
    "Arabic mafia game",
    "social deduction game",
    "hidden roles game",
    "voice chat party game",
    "party game",
    "Sudanese game",
    "werewolf game",
  ],
  authors: [{ name: "البعاتي", url: siteUrl }],
  creator: "البعاتي",
  publisher: "البعاتي",
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  alternates: {
    canonical: "/",
    languages: {
      ar: "/",
      "x-default": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "لعبة البعاتي | في القرية بعاتي، منو هو؟",
    description:
      "لعبة أدوار سرية سودانية. العبها أونلاين بالصوت مع 5 إلى 20 لاعب، أو أوفلاين مع الشلة على تلفون واحد. مجانية على Android.",
    url: "/",
    siteName: "البعاتي",
    locale: "ar_SD",
    type: "website",
    // Image comes from the file-based `opengraph-image.jpg` (1200×630).
  },
  twitter: {
    card: "summary_large_image",
    title: "لعبة البعاتي | لعبة أدوار اجتماعية سودانية",
    description:
      "لعبة أدوار سرية سودانية تلعبها بالصوت مع أصحابك، أو أوفلاين مع الشلة على تلفون واحد.",
    // Image comes from the file-based `twitter-image.jpg` (1200×630).
  },
  manifest: "/manifest.webmanifest",
  category: "games",
  // Set GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION in the environment
  // to emit the verification <meta> tags for Search Console & Bing Webmaster.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : {},
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${reemKufi.variable} ${arefRuqaa.variable} ${rubik.variable} antialiased`}>
        {children}
      </body>
      <GoogleAnalytics gaId={gaId} />
    </html>
  );
}
