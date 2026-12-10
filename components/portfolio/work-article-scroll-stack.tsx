"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { WorkScreenshotPreview } from "@/components/portfolio/work-screenshot-preview";
import type { WorkMedia } from "@/lib/portfolio/types";

const articleSectionIds = ["venue-booking", "room-calendar"] as const;

function WorkArticleScrollStackCard({
  media,
  index,
  visible,
}: {
  media: WorkMedia;
  index: number;
  visible: boolean;
}) {
  return (
    <motion.figure
      initial={false}
      aria-hidden={!visible}
      inert={!visible}
      animate={{
        y: visible ? 0 : 320,
        scale: visible ? 1 : 0.94,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{ rotate: index % 2 === 0 ? -1 : 1, zIndex: index + 10 }}
      className="absolute left-0 top-0 w-full rounded-lg border border-border bg-card p-3 shadow-lg"
    >
      <WorkScreenshotPreview media={media}>
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes="(min-width: 1280px) 42vw, (min-width: 1024px) 46vw, 100vw"
          unoptimized
          className="block h-auto w-full rounded-md"
        />
      </WorkScreenshotPreview>
      <figcaption className="mt-3">
        {media.label && (
          <p className="text-sm font-semibold text-foreground">{media.label}</p>
        )}
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {media.caption}
        </p>
      </figcaption>
    </motion.figure>
  );
}

export function WorkArticleScrollStack({
  before,
  after,
  calendar,
  agenda,
}: {
  before: WorkMedia;
  after: WorkMedia;
  calendar: WorkMedia;
  agenda: WorkMedia;
}) {
  const [activeMediaIndex, setActiveMediaIndex] = useState<number | null>(null);
  const media = [before, after, calendar, agenda];

  useEffect(() => {
    const sections = articleSectionIds.flatMap((id) => {
      const element = document.getElementById(id);
      return element ? [{ id, element }] : [];
    });
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.35;
      const positionedSections = sections.map(({ id, element }) => ({
        id,
        element,
        bounds: element.getBoundingClientRect(),
      }));
      const visibleSections = positionedSections.filter(
        ({ bounds }) => bounds.bottom > 0 && bounds.top < window.innerHeight,
      );
      const activeSection = positionedSections.find(
        ({ bounds }) => bounds.top <= marker && bounds.bottom > marker,
      ) ?? visibleSections.sort((first, second) => {
        const distanceToMarker = (bounds: DOMRect) =>
          marker < bounds.top
            ? bounds.top - marker
            : marker > bounds.bottom
              ? marker - bounds.bottom
              : 0;
        return distanceToMarker(first.bounds) - distanceToMarker(second.bounds);
      })[0];

      if (!activeSection) {
        setActiveMediaIndex(null);
        return;
      }

      const bounds = activeSection.element.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (marker - bounds.top) / bounds.height));
      const mediaIndex = activeSection.id === "venue-booking"
        ? progress < 0.5 ? 0 : 1
        : progress < 0.7 ? 2 : 3;
      setActiveMediaIndex(mediaIndex);
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <div className="relative h-[280vh]">
      <div className="sticky top-28 pt-8">
        <div className="relative min-h-[32rem] w-full">
          {media.map((image, index) => (
            <WorkArticleScrollStackCard
              key={image.src}
              media={image}
              index={index}
              visible={index === activeMediaIndex}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
