import type { Metadata } from "next";
import { faq, steps } from "@/components/guide/classic";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://alba3ati.mohyeldeen.dev";

export const metadata: Metadata = {
  title: "البعاتي الكلاسيك — شرح الأدوار والقواعد",
  description:
    "قواعد الكلاسيك في لعبة البعاتي: الفرق التلاتة وشروط الفوز، مراحل الجولة، قدرات الأدوار التسعة ونصايح لكل دور، ومنو بيوقف منو بالليل، واللعب أوفلاين.",
  alternates: { canonical: "/classic" },
  openGraph: {
    title: "البعاتي الكلاسيك — شرح الأدوار والقواعد",
    description:
      "شرح كامل لأدوار لعبة البعاتي التسعة، مراحل الليل والنهار، التصويت، وشروط الفوز.",
    url: "/classic",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "البعاتي الكلاسيك — شرح الأدوار والقواعد",
    description: "شرح كامل لأدوار لعبة البعاتي ومراحل اللعب وشروط الفوز.",
  },
};

const classicJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/classic/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "الكلاسيك", item: `${siteUrl}/classic` },
      ],
    },
    {
      "@type": "HowTo",
      "@id": `${siteUrl}/classic/#howto`,
      name: "كيف تلعب البعاتي الكلاسيك",
      description:
        "مراحل جولة البعاتي: تجهيز الغرفة وتوزيع الأدوار، الليل، الصباح، النقاش بالصوت، والتصويت.",
      inLanguage: "ar",
      image: `${siteUrl}/classic/opengraph-image.jpg`,
      step: steps.map((st, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: st.title,
        text: st.body,
        url: `${siteUrl}/classic#round`,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/classic/#faq`,
      inLanguage: "ar",
      mainEntity: faq.map((x) => ({
        "@type": "Question",
        name: x.q,
        acceptedAnswer: { "@type": "Answer", text: x.a },
      })),
    },
  ],
};

export default function ClassicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(classicJsonLd) }}
      />
      {children}
    </>
  );
}
