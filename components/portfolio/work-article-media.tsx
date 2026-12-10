import Image from "next/image";
import { WorkScreenshotPreview } from "@/components/portfolio/work-screenshot-preview";
import type { WorkMedia } from "@/lib/portfolio/types";

export function WorkArticleMedia({
  images,
  className = "mt-7",
}: {
  images: WorkMedia[];
  className?: string;
}) {
  if (images.length === 0) return null;
  return (
    <div className={`grid w-full min-w-0 gap-5 ${className}`}>
      {images.map((image) => (
        <figure
          key={image.src}
          className="w-full min-w-0 max-w-full"
        >
          {image.label && <p className="mb-2 text-sm font-semibold text-foreground">{image.label}</p>}
          <WorkScreenshotPreview media={image} className="w-fit max-w-full">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              unoptimized
              className="h-auto max-w-full rounded-lg border border-border"
            />
          </WorkScreenshotPreview>
          <figcaption className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {image.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
