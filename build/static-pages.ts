import { existsSync } from "node:fs";
import type { Plugin } from "vite";
import { SITE_LINKS } from "../src/data/site-links";
import { SITE_URL } from "../site.config";
import { NOT_FOUND, PAGES } from "./page-meta";
import type { PageMeta } from "./page-meta";

/** Where the per-page tags go in index.html. */
const MARKER = "<!--page-meta-->";
const TITLES_ID = "virtual:page-titles";

const escapeHtml = (text: string): string =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const absolute = (path: string): string => new URL(path.replace(/^\//, ""), SITE_URL).href;

/** Articles can have their own 1200x630 image in public/share, named by slug. */
const shareImage = ({ article }: PageMeta): string => {
  const own = article && `share/${article.slug}.jpg`;
  const hasOwn = own && existsSync(new URL(`../public/${own}`, import.meta.url));
  return absolute(hasOwn ? own : "share/default.jpg");
};

const structuredData = (meta: PageMeta): object | null => {
  if (meta.article) {
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: meta.article.headline,
      description: meta.description,
      image: shareImage(meta),
      datePublished: meta.article.publishedDate,
      author: { "@type": "Person", name: meta.article.author, url: absolute("/about") },
      mainEntityOfPage: absolute(meta.path),
    };
  }
  if (meta.path !== "/") return null;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: "The Velvet Mind", url: SITE_URL },
      {
        "@type": "Person",
        name: "Dr. Niharika Bhaskar",
        jobTitle: "Psychiatrist",
        url: absolute("/about"),
        sameAs: [SITE_LINKS.instagram, SITE_LINKS.youtube, SITE_LINKS.x].filter(Boolean),
      },
    ],
  };
};

const headTags = (meta: PageMeta): string => {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const url = escapeHtml(absolute(meta.path));
  const data = structuredData(meta);

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    ...(meta === NOT_FOUND ? [] : [`<link rel="canonical" href="${url}" />`]),
    ...(meta.indexed ? [] : [`<meta name="robots" content="noindex" />`]),
    `<meta property="og:site_name" content="The Velvet Mind" />`,
    `<meta property="og:type" content="${meta.article ? "article" : "website"}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${escapeHtml(shareImage(meta))}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    // "<" is escaped so that text can never close the script element early.
    ...(data
      ? [`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`]
      : []),
  ].join("\n    ");
};

const sitemap = (): string => {
  const urls = PAGES.filter((meta) => meta.indexed).map((meta) => {
    const modified = meta.article ? `<lastmod>${meta.article.publishedDate}</lastmod>` : "";
    return `  <url><loc>${escapeHtml(absolute(meta.path))}</loc>${modified}</url>`;
  });
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
    "",
  ].join("\n");
};

const robots = (): string => `User-agent: *\nAllow: /\n\nSitemap: ${absolute("/sitemap.xml")}\n`;

/**
 * Writes one HTML file per page, so GitHub Pages answers every address directly
 * and link previews and search engines, which mostly do not run the app, see
 * that page's own title, text and image. Also writes 404.html, sitemap.xml and
 * robots.txt, and gives the app its page titles as `virtual:page-titles`.
 */
export const staticPages = (): Plugin => {
  let building = false;

  return {
    name: "static-pages",
    enforce: "post",
    configResolved: (config) => {
      building = config.command === "build";
    },
    resolveId: (id) => (id === TITLES_ID ? `\0${TITLES_ID}` : null),
    load: (id) =>
      id === `\0${TITLES_ID}`
        ? `export default ${JSON.stringify(
            Object.fromEntries(PAGES.map((meta) => [meta.path, meta.title])),
          )}`
        : null,
    transformIndexHtml: (html) =>
      building ? html : html.replace(MARKER, () => headTags(PAGES[0])),
    generateBundle(_options, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset") this.error("index.html is missing from the build");
      const template = String(index.source);
      if (!template.includes(MARKER)) this.error(`index.html has no ${MARKER} marker`);
      const render = (meta: PageMeta): string => template.replace(MARKER, () => headTags(meta));

      PAGES.forEach((meta) => {
        const source = render(meta);
        if (meta.path === "/") {
          index.source = source;
          return;
        }
        // "/about" is served from the first file and "/about/" from the second,
        // which would otherwise answer with a 404 status.
        const name = meta.path.slice(1);
        [`${name}.html`, `${name}/index.html`].forEach((fileName) =>
          this.emitFile({ type: "asset", fileName, source }),
        );
      });
      this.emitFile({ type: "asset", fileName: "404.html", source: render(NOT_FOUND) });
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap() });
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots() });
    },
  };
};
