// Every file in assets/articles is resized and fingerprinted at build time.
// `articles.json` stores only the filename (the map key), mirroring the
// galleryImages.json -> imagePath convention.
import { drNiharika } from "@/lib/founder-image";
import { imagesByFilename } from "@/lib/responsive-image";
import type { ImagetoolsPicture, ResponsiveImage } from "@/lib/responsive-image";

const articleImages = imagesByFilename(
  import.meta.glob<ImagetoolsPicture>("@/assets/articles/*.{jpg,jpeg,png,webp}", {
    query: "?w=320;480;800;1200&withoutEnlargement&format=webp&quality=75&as=picture",
    import: "default",
    eager: true,
  }),
);

const authorAvatars: Record<string, ResponsiveImage> = {
  "dr-niharika-bhaskar.jpg": drNiharika,
};

const MISSING: ResponsiveImage = { src: "" };

/** Resolve a hero-image filename from articles.json to img props. */
export const resolveArticleImage = (filename: string): ResponsiveImage =>
  articleImages[filename] ?? MISSING;

/** Resolve an author-avatar filename from articles.json to img props. */
export const resolveAuthorAvatar = (filename: string): ResponsiveImage =>
  authorAvatars[filename] ?? MISSING;
