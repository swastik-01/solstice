import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://solstice-sanctuary.example";
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/suites`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/experiences`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/reserve`, changeFrequency: "weekly", priority: 0.85 },
  ];
}
