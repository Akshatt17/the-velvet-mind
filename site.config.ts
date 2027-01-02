/**
 * The public address of the site, with a trailing slash. This is the only place
 * to change it: the asset paths, page links, sitemap, robots.txt and sharing
 * previews all follow. See "Moving to a custom domain" in README.md.
 */
export const SITE_URL = "https://akshatt17.github.io/the-velvet-mind/";

/** Path the site is served under: "/" on a domain of its own. */
export const SITE_BASE = new URL(SITE_URL).pathname;
