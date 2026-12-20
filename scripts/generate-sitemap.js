// Builds public/sitemap.xml from the routes in src/App.jsx, the data files
// that back the detail pages and the public news published from the JKLF app.
// Runs automatically before `npm run build`. Articles published after a build
// are added at the next deployment; their pages work immediately either way.

import { writeFileSync } from "node:fs";

import { positionTopics } from "../src/data/positions.js";
import { allLeadershipProfiles } from "../src/data/leadership.js";
import { fetchPublicNews } from "../src/lib/publicNews.js";
import { BASE_PATH, publicWritings } from "../src/data/yousafChaudhry.js";

const SITE_URL = "https://www.jklf.org";

let news = [];

try {
  news = await fetchPublicNews({ env: process.env, maxItems: 200 });
} catch (error) {
  console.warn(`Sitemap: news skipped (${error.message})`);
}

// /verify-membership is left out on purpose: it is served with noindex.
const staticPages = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/about", priority: "0.9", changefreq: "monthly" },
  { path: "/position", priority: "0.9", changefreq: "monthly" },
  { path: "/history", priority: "0.8", changefreq: "monthly" },
  { path: "/leadership", priority: "0.8", changefreq: "monthly" },
  { path: "/news", priority: "0.8", changefreq: "weekly" },
  { path: "/contact", priority: "0.5", changefreq: "yearly" },
];

const detailPages = [
  ...positionTopics.map((item) => ({
    path: `/position/${item.id}`,
    priority: "0.7",
    changefreq: "monthly",
  })),
  ...allLeadershipProfiles.map((item) => ({
    path: `/leadership/${item.id}`,
    priority: "0.6",
    changefreq: "monthly",
  })),
  { path: BASE_PATH, priority: "0.7", changefreq: "monthly" },
  { path: `${BASE_PATH}/writings`, priority: "0.6", changefreq: "monthly" },
  // Articles held for editorial check are left out until approved.
  ...publicWritings.map((item) => ({
    path: `${BASE_PATH}/writings/${item.slug}`,
    priority: "0.6",
    changefreq: "yearly",
  })),
  ...news.map((item) => ({
    path: `/news/${item.slug}`,
    priority: "0.6",
    changefreq: "monthly",
  })),
];

const lastmod = new Date().toISOString().slice(0, 10);

const urls = [...staticPages, ...detailPages]
  .map(
    ({ path, priority, changefreq }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);

console.log(`sitemap.xml written with ${staticPages.length + detailPages.length} URLs`);
