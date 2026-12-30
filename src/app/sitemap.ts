import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hybrid-1.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: siteUrl, ar: `${siteUrl}/ar` };
  return Object.values(languages).map((url) => ({
    url, lastModified: new Date(), changeFrequency: "weekly", priority: 1, alternates: { languages },
  }));
}
