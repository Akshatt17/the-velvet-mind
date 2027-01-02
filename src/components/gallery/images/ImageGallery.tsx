import { useState, useCallback, useRef } from "react";
import ImageCard from "./ImageCard";
import ImageViewer from "./ImageViewer";
import { GalleryImage } from "@/types/galleryImage";
import galleryImagesData from "@/data/galleryImages.json";

interface ImageGalleryProps {
  /** Limit number of items shown (for homepage preview) */
  limit?: number;
  /** Grid columns: 2, 3, or 4 */
  columns?: 2 | 3 | 4;
}

const ImageGallery = ({
  limit,
  columns = 3,
}: ImageGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const images: GalleryImage[] = galleryImagesData.images;
  const displayedImages = limit ? images.slice(0, limit) : images;

  const selectedImage =
    selectedIndex !== null ? images[selectedIndex] : null;

  // The dialog has no trigger of its own, so remember what to return focus to.
  const opener = useRef<Element | null>(null);

  const handleOpen = useCallback((index: number) => {
    opener.current = document.activeElement;
    setSelectedIndex(index);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handleClosed = useCallback(() => {
    if (opener.current instanceof HTMLElement) opener.current.focus();
  }, []);

  const handlePrevious = useCallback(() => {
    if (selectedIndex !== null && selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  }, [selectedIndex]);

  const handleNext = useCallback(() => {
    if (selectedIndex !== null && selectedIndex < images.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  }, [selectedIndex, images.length]);

  const gridCols = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  };

  return (
    <>
      <div className={`grid ${gridCols[columns]} gap-6`}>
        {displayedImages.map((image, index) => (
          <ImageCard
            key={image.id}
            image={image}
            onClick={() => handleOpen(index)}
            eager={index < columns}
          />
        ))}
      </div>

      <ImageViewer
        image={selectedImage}
        isOpen={selectedIndex !== null}
        onClose={handleClose}
        onClosed={handleClosed}
        onPrevious={handlePrevious}
        onNext={handleNext}
        hasPrevious={selectedIndex !== null && selectedIndex > 0}
        hasNext={
          selectedIndex !== null && selectedIndex < images.length - 1
        }
      />
    </>
  );
};

export default ImageGallery;
