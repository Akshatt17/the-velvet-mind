import type { Plugin } from "vite";
import { CONTACT_ENDPOINT } from "./src/lib/contact";

/**
 * Where the site may send data. Nowhere, until the contact form is switched on;
 * then only to its script, which answers through script.googleusercontent.com.
 */
const connectSources = CONTACT_ENDPOINT
  ? `${CONTACT_ENDPOINT} https://script.googleusercontent.com`
  : "'none'";

/**
 * Anything not listed is blocked by the browser. Inline scripts are blocked too.
 * Inline styles stay allowed because the toast, menu and motion libraries use them.
 */
const POLICY = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https://img.youtube.com",
  "media-src 'self'",
  "frame-src https://www.youtube-nocookie.com",
  `connect-src ${connectSources}`,
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

/**
 * Adds the policy to the built page. GitHub Pages cannot send headers, so it is
 * a meta tag. Dev is left out because hot reload needs inline scripts.
 */
export const securityPolicy = (): Plugin => ({
  name: "security-policy",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler: () => [
      {
        tag: "meta",
        attrs: { "http-equiv": "Content-Security-Policy", content: POLICY },
        injectTo: "head-prepend",
      },
    ],
  },
});
