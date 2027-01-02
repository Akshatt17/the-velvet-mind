import { defineConfig } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { securityPolicy } from "./security-policy";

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

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: Number(process.env.PORT) || 8080,
  },
  plugins: [react(), preloadScene(), securityPolicy()],
  // Project-site path on GitHub Pages; must match the repo name.
  // On a custom domain this becomes "/" — see "Deployment" in README.md.
  base: mode === "production" ? "/the-velvet-mind/" : "/",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
