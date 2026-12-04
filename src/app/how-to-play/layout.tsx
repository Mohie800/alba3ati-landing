import type { Metadata } from "next";
import { faq, steps } from "@/components/guide/content";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://alba3ati.mohyeldeen.dev";

export const metadata: Metadata = {
  title: "كيف تلعب البعاتي — شرح الأدوار والقواعد",
  description:
    "قواعد لعبة البعاتي كاملة: الفرق التلاتة وشروط الفوز، مراحل الجولة، قدرات الأدوار التسعة ونصايح لكل دور، ومنو بيوقف منو بالليل، واللعب أوفلاين.",
  alternates: { canonical: "/how-to-play" },
  openGraph: {
    title: "كيف تلعب البعاتي — شرح الأدوار والقواعد",
    description:
      "شرح كامل لأدوار لعبة البعاتي التسعة، مراحل الليل والنهار، التصويت، وشروط الفوز.",
    url: "/how-to-play",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "كيف تلعب البعاتي — شرح الأدوار والقواعد",
    description: "شرح كامل لأدوار لعبة البعاتي ومراحل اللعب وشروط الفوز.",
  },
};

const howToPlayJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/how-to-play/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "كيف تلعب البعاتي", item: `${siteUrl}/how-to-play` },
      ],
    },
    {
      "@type": "HowTo",
      "@id": `${siteUrl}/how-to-play/#howto`,
      name: "كيف تلعب لعبة البعاتي",
      description:
        "مراحل جولة البعاتي: تجهيز الغرفة وتوزيع الأدوار، الليل، الصباح، النقاش بالصوت، والتصويت.",
      inLanguage: "ar",
      image: `${siteUrl}/how-to-play/opengraph-image.jpg`,
      step: steps.map((st, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: st.title,
        text: st.body,
        url: `${siteUrl}/how-to-play#round`,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/how-to-play/#faq`,
      inLanguage: "ar",
      mainEntity: faq.map((x) => ({
        "@type": "Question",
        name: x.q,
        acceptedAnswer: { "@type": "Answer", text: x.a },
      })),
    },
  ],
};

export default function HowToPlayLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToPlayJsonLd) }}
      />
      {children}
    </>
  );
}
