import { GalleryImage } from "@/types/galleryImage";
import { cn } from "@/lib/utils";
import { resolveGalleryImage } from "@/lib/gallery-images";

interface ImageCardProps {
  image: GalleryImage;
  onClick: () => void;
  /** Load straight away; for cards visible when the page opens. */
  eager?: boolean;
  className?: string;
}

const ImageCard = ({
  image,
  onClick,
  eager = false,
  className,
}: ImageCardProps) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        "glass-panel glass-panel-hover group cursor-pointer overflow-hidden",
        className
      )}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          {...resolveGalleryImage(image.imagePath)}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          loading={eager ? "eager" : "lazy"}
          alt={image.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <span className="inline-block px-2 py-1 text-xs font-medium bg-card/90 text-primary rounded-full">
            {image.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h4 className="font-serif font-semibold text-foreground mb-2 line-clamp-1">
          {image.title}
        </h4>
        <p className="text-sm text-foreground/75 line-clamp-2">
          {image.description}
        </p>
      </div>
    </div>
  );
};

export default ImageCard;
