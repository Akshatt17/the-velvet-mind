import { defineConfig } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import { imagetools } from "vite-imagetools";
import path from "path";
import { staticPages } from "./build/static-pages";
import { securityPolicy } from "./security-policy";
import { SITE_BASE } from "./site.config";

/**
 * Starts the 3D scene download alongside the main bundle instead of after it.
 * It stays a separate lazy chunk, at low priority, and visitors who prefer
 * reduced motion (who never see the scene) do not fetch it.
 */
const preloadScene = (): Plugin => {
  let base = "/";

  return {
    name: "preload-scene",
    apply: "build",
    configResolved: (config) => {
      base = config.base;
    },
    transformIndexHtml: {
      order: "post",
      handler: (_html, { bundle }) =>
        Object.values(bundle ?? {})
          .filter((file) => file.type === "chunk" && file.name === "SceneCanvas")
          .map((file) => ({
            tag: "link",
            attrs: {
              rel: "modulepreload",
              crossorigin: true,
              fetchpriority: "low",
              media: "(prefers-reduced-motion: no-preference)",
              href: `${base}${file.fileName}`,
            },
            injectTo: "head" as const,
          })),
    },
  };
};

/** Fetches the two site fonts with the page instead of after the stylesheet. */
const preloadFonts = (): Plugin => {
  let base = "/";

  return {
    name: "preload-fonts",
    apply: "build",
    configResolved: (config) => {
      base = config.base;
    },
    transformIndexHtml: {
      order: "post",
      handler: (_html, { bundle }) =>
        Object.keys(bundle ?? {})
          .filter((fileName) => fileName.endsWith(".woff2"))
          .map((fileName) => ({
            tag: "link",
            attrs: {
              rel: "preload",
              as: "font",
              type: "font/woff2",
              crossorigin: true,
              href: `${base}${fileName}`,
            },
            injectTo: "head" as const,
          })),
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: Number(process.env.PORT) || 8080,
  },
  plugins: [
    react(),
    imagetools(),
    preloadFonts(),
    preloadScene(),
    securityPolicy(),
    // Last, so each page's file carries everything the others add to index.html.
    staticPages(),
  ],
  // Follows the site address in site.config.ts.
  base: mode === "production" ? SITE_BASE : "/",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
