// Serves Yousaf Chaudhry's biography and writings (see vercel.json) with the
// title, description, photo and schema.org data written into the page head,
// so links shared on Facebook, WhatsApp and X show his photo and name.
// Same approach as api/news-page.js.

import { publicWritings } from "../src/data/yousafChaudhry.js";
import {
  SITE_URL,
  biographyMeta,
  writingMeta,
  writingsMeta,
} from "../src/lib/memorialMeta.js";

let template = null;

const escape = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

async function loadTemplate(host) {
  if (!template) {
    const response = await fetch(`https://${host}/index.html`);

    if (!response.ok) {
      throw new Error(`index.html returned ${response.status}`);
    }

    template = await response.text();
  }

  return template;
}

function headTags({ title, description, path, image, type, schema }) {
  const tags = [
    `<title>${escape(`${title} | JKLF`)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${SITE_URL}${path}" />`,
    `<meta property="og:site_name" content="Jammu Kashmir Liberation Front" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${SITE_URL}${path}" />`,
    `<meta property="og:image" content="${escape(image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(title)}" />`,
    `<meta name="twitter:description" content="${escape(description)}" />`,
    `<meta name="twitter:image" content="${escape(image)}" />`,
  ];

  if (type === "article") {
    tags.push(`<meta property="og:locale" content="ur_PK" />`);
  }

  if (schema) {
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`
    );
  }

  return tags.join("\n    ");
}

export default async function handler(req, res) {
  const page = typeof req.query.page === "string" ? req.query.page : "";
  const slug = typeof req.query.slug === "string" ? req.query.slug : "";

  let meta = biographyMeta();

  if (page === "writings") {
    const item = slug && publicWritings.find((w) => w.slug === slug);
    meta = item ? writingMeta(item) : writingsMeta();
  }

  try {
    const html = await loadTemplate(req.headers.host);

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).send(html.replace(/<title>[\s\S]*?<\/title>/, headTags(meta)));
  } catch {
    try {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "no-store");
      res.status(200).send(await loadTemplate(req.headers.host));
    } catch {
      res.status(502).send("The page could not be loaded. Please refresh.");
    }
  }
}
