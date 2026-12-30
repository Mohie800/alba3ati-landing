import Image from "next/image";
import TonightStatus from "@/components/home/TonightStatus";
import Headcount from "@/components/hella/Headcount";
import Nugara from "@/components/hella/Nugara";
import TwoSides from "@/components/hella/TwoSides";
import VillageHero from "@/components/hella/VillageHero";
import VillageMap from "@/components/hella/VillageMap";
import { SiteFooter, SiteHeader, StoreRow } from "@/components/home/Site";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/components/home/storeLinks";
import s from "@/components/home/home.module.css";
import h from "@/components/hella/hella.module.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://alba3ati.mohyeldeen.dev";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "البعاتي",
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icons/icon-512.png`,
        width: 512,
        height: 512,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "البعاتي",
      description: "البعاتي لعبة أدوار سرية سودانية بالصوت المباشر.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "ar",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: "لعبة البعاتي | لعبة أدوار اجتماعية سودانية",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#game` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}/opengraph-image.jpg`,
        width: 1200,
        height: 630,
      },
      inLanguage: "ar",
      description:
        "البعاتي لعبة أدوار سرية سودانية. لِف في الحلة بالليل، خلّص شغلك واكشف البعاتي بالصوت مع أصحابك.",
    },
    {
      "@type": ["MobileApplication", "VideoGame"],
      "@id": `${SITE_URL}/#game`,
      name: "البعاتي",
      url: `${SITE_URL}/`,
      description:
        "لعبة أدوار سرية سودانية: لِف في الحلة بالليل، خلّص شغلك، واكشف البعاتي بالصوت المباشر. من 5 إلى 12 لاعب.",
      operatingSystem: "Android, iOS",
      applicationCategory: "GameApplication",
      applicationSubCategory: "Social Deduction Game",
      genre: ["Social Deduction", "Party Game", "Mafia"],
      gamePlatform: ["Android", "iOS"],
      playMode: "MultiPlayer",
      numberOfPlayers: {
        "@type": "QuantitativeValue",
        minValue: 5,
        maxValue: 12,
      },
      inLanguage: "ar",
      image: `${SITE_URL}/opengraph-image.jpg`,
      keywords:
        "لعبة البعاتي, الحلة, لعبة أدوار سرية, لعبة اجتماعية سودانية, محادثة صوتية مباشرة, لعبة جماعية",
      datePublished: "2026-03-17",
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      downloadUrl: [GOOGLE_PLAY_URL, APP_STORE_URL],
      installUrl: [GOOGLE_PLAY_URL, APP_STORE_URL],
    },
  ],
};

export default function HomePage() {
  return (
    <main className={s.page} dir="rtl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      <SiteHeader />

      <VillageHero />
      <TwoSides />
      <VillageMap />
      <Nugara />
      <Headcount />

      <section className={s.tonight} aria-labelledby="tonight-title">
        <div className={s.wrap}>
          <div className={s.tonightInner}>
            <div className={s.tonightLamp}>
              <Image src="/art/night-safe.webp" alt="" fill sizes="150px" />
            </div>
            <div>
              <h2 id="tonight-title" className={s.tonightTitle}>
                الحلة بتتلمّ كل ليلة الساعة 8
              </h2>
              <p className={s.tonightText}>
                أغلب اللعب الأونلاين بيكون من 8 لـ 11 بالليل بتوقيت السودان. عندك شلة؟
                افتحوا غرفة في أي وقت وأرسلوا ليهم الرابط.
              </p>
            </div>
            <TonightStatus />
          </div>
        </div>
      </section>

      <section className={h.final} aria-labelledby="final-title">
        <div className={h.finalArt}>
          <Image src="/hella/splash-killed.webp" alt="" fill sizes="100vw" />
        </div>
        <div className={h.finalShade} />
        <div className={s.wrap}>
          <h2 id="final-title" className={s.sectionTitle}>
            ما تمشي براك، جيب ناسك
          </h2>
          <p className={h.finalText}>
            افتح غرفة، اختار الحلة، وأرسل الرابط لأصحابك. من 5 لـ 12 لاعب.
          </p>
          <StoreRow />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
