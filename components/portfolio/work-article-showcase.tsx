"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { WorkScreenshotPreview } from "@/components/portfolio/work-screenshot-preview";
import type { WorkMedia, WorkShowcaseSection } from "@/lib/portfolio/types";

export function WorkArticleShowcase({
  fallback,
  sectionShowcases,
}: {
  fallback: WorkMedia;
  sectionShowcases: Partial<Record<WorkShowcaseSection, WorkMedia>>;
}) {
  const [activeSection, setActiveSection] = useState<WorkShowcaseSection | null>(null);
  const media = (activeSection && sectionShowcases[activeSection]) || fallback;
  const isPortrait = media.width / media.height < 0.8;

  useEffect(() => {
    const sections = (Object.keys(sectionShowcases) as WorkShowcaseSection[])
      .map((id) => ({ id, element: document.getElementById(id) }))
      .filter((section) => section.element !== null);
    let frame = 0;

    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const focusY = window.innerHeight * 0.42;
        const nearest = sections
          .map(({ id, element }) => {
            const bounds = element!.getBoundingClientRect();
            const distance = bounds.top <= focusY && bounds.bottom >= focusY
              ? 0
              : Math.min(Math.abs(bounds.top - focusY), Math.abs(bounds.bottom - focusY));
            return { id, distance };
          })
          .sort((left, right) => left.distance - right.distance)[0];

        setActiveSection((current) => current === nearest?.id ? current : nearest?.id ?? null);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [sectionShowcases]);

  return (
    <figure className="grid min-w-0 gap-3">
      <WorkScreenshotPreview
        media={media}
        className={`w-full min-w-0 ${isPortrait ? "mx-auto aspect-3/4 max-w-sm" : "aspect-4/3"}`}
      >
        <Image
          key={media.src}
          src={media.src}
          alt={media.alt}
          fill
          sizes="(min-width: 1280px) 42vw, (min-width: 1024px) 46vw, 100vw"
          loading="eager"
          unoptimized
          className="rounded-lg border border-border object-contain"
        />
      </WorkScreenshotPreview>
      <figcaption className="text-sm leading-relaxed text-muted-foreground">
        {media.caption}
      </figcaption>
    </figure>
  );
}
