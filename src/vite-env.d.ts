/// <reference types="vite/client" />

/** Route path to tab title, built from build/page-meta.ts. */
declare module "virtual:page-titles" {
  const titles: Record<string, string | undefined>;
  export default titles;
}

// Images resized at build time by vite-imagetools.
declare module "*&as=picture" {
  const picture: import("@/lib/responsive-image").ImagetoolsPicture;
  export default picture;
}
