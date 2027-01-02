import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import GlassPanel from "@/components/landing/GlassPanel";
import { fadeInUp } from "@/lib/motion-variants";
import { resolveGalleryImage } from "@/lib/gallery-images";
import galleryImagesData from "@/data/galleryImages.json";

// Audio pieces are temporarily removed from the site (kept for later):
// const audioClips = [
//   { title: "Morning Gratitude", description: "Start your day with intentional thankfulness", duration: "5:32" },
//   { title: "Midday Reset", description: "A quick pause to recenter your focus", duration: "3:45" },
//   { title: "Evening Wind Down", description: "Release the day's tensions peacefully", duration: "8:12" },
//   { title: "Body Scan Meditation", description: "Tune into each part of your body", duration: "6:20" },
//   { title: "Loving Kindness", description: "Cultivate compassion for yourself and others", duration: "7:05" },
// ];

const previewImages = galleryImagesData.images.slice(0, 3);

/** One compact right-aligned media pane; the full gallery lives at /gallery. */
const GalleryPreview = () => {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-16 lg:py-24">
      <GlassPanel className="max-w-xl p-8 sm:p-10 md:ml-auto md:mr-[4%]">
        <motion.div variants={fadeInUp}>
          <h2 className="font-serif text-3xl font-bold text-primary sm:text-4xl">
            Gallery
          </h2>
          <p className="mt-3 text-base leading-relaxed text-foreground/80">
            Brief moments of mindfulness to fold into your day.
          </p>
        </motion.div>

        <motion.div variants={fadeInUp} className="mt-8 grid grid-cols-3 gap-3">
          {previewImages.map((image) => (
            <Link
              key={image.slug}
              to="/gallery"
              className="group block overflow-hidden rounded-xl"
            >
              <div className="aspect-square overflow-hidden rounded-xl">
                <img
                  {...resolveGalleryImage(image.imagePath)}
                  sizes="200px"
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-2 text-xs leading-snug text-foreground/80">
                {image.title}
              </p>
            </Link>
          ))}
        </motion.div>

        <motion.div variants={fadeInUp} className="mt-8">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-primary transition-colors hover:text-berry"
          >
            Explore the full library <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </GlassPanel>
    </div>
  );
};

export default GalleryPreview;
