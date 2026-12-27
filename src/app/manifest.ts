import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "لعبة البعاتي",
    short_name: "البعاتي",
    description:
      "البعاتي لعبة أدوار سرية سودانية. لِف في الحلة بالليل، خلّص شغلك، واكشف البعاتي بالصوت مع أصحابك.",
    start_url: "/",
    display: "standalone",
    background_color: "#12162e",
    theme_color: "#12162e",
    lang: "ar",
    dir: "rtl",
    categories: ["games", "entertainment", "social"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
