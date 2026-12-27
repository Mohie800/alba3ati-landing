import type { MetadataRoute } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://alba3ati.mohyeldeen.dev";

// Bump a page's date when its content changes; build time would mark every page as new on each deploy.
const routes: { path: string; updated: string; priority: number }[] = [
  { path: "", updated: "2026-12-27", priority: 1 },
  { path: "how-to-play", updated: "2026-12-27", priority: 0.9 },
  { path: "gameplay", updated: "2026-12-27", priority: 0.9 },
  { path: "classic", updated: "2026-12-27", priority: 0.5 },
  { path: "community", updated: "2026-12-27", priority: 0.5 },
  { path: "privacy", updated: "2026-12-04", priority: 0.4 },
  { path: "contact", updated: "2026-12-04", priority: 0.4 },
  { path: "delete-data", updated: "2026-12-04", priority: 0.3 },
];

const roleImages = [
  "RoleAl3omda",
  "RoleDamazeen",
  "RoleSitAlwada3",
  "RoleJenabu",
  "RoleBallahAbuSeif",
  "RoleWadAlzalat",
  "RoleBa3ati",
  "RoleBa3atiKabeer",
  "RoleAbuJanzeer",
].map((name) => `${siteUrl}/roles/${name}.png`);

const routeImages: Record<string, string[]> = {
  "": [`${siteUrl}/opengraph-image.jpg`, `${siteUrl}/hella/village.webp`],
  "how-to-play": [`${siteUrl}/how-to-play/opengraph-image.jpg`],
  classic: [`${siteUrl}/classic/opengraph-image.jpg`, ...roleImages],
  gameplay: [
    "hella-walk", "hella-chore", "hella-kill", "hella-body", "hella-discussion",
  ].map((name) => `${siteUrl}/gameplay/${name}.webp`),
};

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: r.path ? `${siteUrl}/${r.path}` : `${siteUrl}/`,
    lastModified: new Date(`${r.updated}T00:00:00Z`),
    changeFrequency: r.path === "" ? "weekly" : "monthly",
    priority: r.priority,
    ...(routeImages[r.path] ? { images: routeImages[r.path] } : {}),
  }));
}
