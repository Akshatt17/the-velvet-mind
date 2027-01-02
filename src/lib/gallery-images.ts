import { imagesByFilename } from "@/lib/responsive-image";
import type { ImagetoolsPicture, ResponsiveImage } from "@/lib/responsive-image";

// Every file in assets/gallery is resized and fingerprinted at build time.
const galleryImages = imagesByFilename(
  import.meta.glob<ImagetoolsPicture>("@/assets/gallery/*.{jpg,jpeg,png,webp}", {
    query: "?w=320;480;800;1200&withoutEnlargement&format=webp&quality=75&as=picture",
    import: "default",
    eager: true,
  }),
);

/** Resolve an imagePath from galleryImages.json to img props. */
export const resolveGalleryImage = (filename: string): ResponsiveImage =>
  galleryImages[filename] ?? { src: "" };
