import type { Metadata } from "next";
import { faq, steps } from "@/components/guide/hella";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://alba3ati.mohyeldeen.dev";

export const metadata: Metadata = {
  title: "كيف تلعب الحلة — قواعد لعبة البعاتي",
  description:
    "قواعد الحلة في لعبة البعاتي: اللف والشغل بالليل، الأدوار، البلاغ والنقارة، النقاش بالصوت والتصويت، وكيف يفوز كل فريق.",
  alternates: { canonical: "/how-to-play" },
  openGraph: {
    title: "كيف تلعب الحلة — قواعد لعبة البعاتي",
    description:
      "لِف، خلّص شغلك، واكشف البعاتي. كل قواعد الحلة ونصايحها.",
    url: "/how-to-play",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "كيف تلعب الحلة — قواعد لعبة البعاتي",
    description: "لِف، خلّص شغلك، واكشف البعاتي. كل قواعد الحلة ونصايحها.",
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
        { "@type": "ListItem", position: 2, name: "كيف تلعب الحلة", item: `${siteUrl}/how-to-play` },
      ],
    },
    {
      "@type": "HowTo",
      "@id": `${siteUrl}/how-to-play/#howto`,
      name: "كيف تلعب الحلة في لعبة البعاتي",
      description:
        "مراحل الليلة في الحلة: لمّ الناس، اللف والشغل، البلاغ أو النقارة، النقاش بالصوت، والتصويت.",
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
