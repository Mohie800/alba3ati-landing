import type { Metadata } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://alba3ati.mohyeldeen.dev";

const title = "الحلة بالصور — شوف البعاتي من جوه";
const description =
  "ليلة كاملة في الحلة بصور من لعبة البعاتي: اللف والشغل بالليل، البلاغ، النقاش بالصوت، والتصويت.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/gameplay" },
  openGraph: { title, description, url: "/gameplay", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${siteUrl}/` },
    { "@type": "ListItem", position: 2, name: "الحلة بالصور", item: `${siteUrl}/gameplay` },
  ],
};

export default function GameplayLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
