import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Addresses of the old hybrid-1.com site, sent to the matching section here (needed once the domain moves).
const oldPages = { events: "events", register: "jeddah", contact: "faq", gallery: "events", volunteer: "faq" };

const nextConfig: NextConfig = {
  redirects: async () =>
    Object.entries(oldPages).map(([from, to]) => ({ source: `/${from}`, destination: `/#${to}`, permanent: false })),
  images: {
    // Allows images served from Sanity's CDN once the CMS is connected.
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
};

export default withNextIntl(nextConfig);
