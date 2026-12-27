import insomniaImg from "@/assets/gallery/insomnia-disorder.jpg";
import bddImg from "@/assets/gallery/body-dysmorphic-disorder.jpg";
import bipolarImg from "@/assets/gallery/bipolar-disorder.jpg";
import ptsdImg from "@/assets/gallery/ptsd.jpg";
import anxietyImg from "@/assets/gallery/anxiety-disorders.jpg";
import ocdImg from "@/assets/gallery/ocd.jpg";

const galleryImageMap: Record<string, string> = {
  "insomnia-disorder.jpg": insomniaImg,
  "body-dysmorphic-disorder.jpg": bddImg,
  "bipolar-disorder.jpg": bipolarImg,
  "ptsd.jpg": ptsdImg,
  "anxiety-disorders.jpg": anxietyImg,
  "ocd.jpg": ocdImg,
};

/** Resolve an imagePath from galleryImages.json to a bundled asset URL. */
export const resolveGalleryImage = (filename: string): string =>
  galleryImageMap[filename] ?? "";
