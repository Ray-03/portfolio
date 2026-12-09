"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useRef } from "react";
import type { WorkMedia } from "@/lib/portfolio/types";

const stackEntryStarts = [0, 0.16, 0.34, 0.52];
const stackEntryDuration = 0.08;

function getCardMotion(index: number, progress: number) {
  let activeIndex = 0;
  for (let i = 1; i < stackEntryStarts.length; i++) {
    if (progress >= stackEntryStarts[i]) activeIndex = i;
  }

  if (index > activeIndex) return { y: 320, scale: 0.94, opacity: 0 };
  if (index < activeIndex) {
    const depth = activeIndex - index;
    return {
      y: -8 * depth,
      scale: Math.max(0.84, 1 - 0.04 * depth),
      opacity: 1,
    };
  }
  if (index === 0) return { y: 0, scale: 1, opacity: 1 };

  const entrance = Math.min(
    1,
    Math.max(0, (progress - stackEntryStarts[index]) / stackEntryDuration),
  );
  return {
    y: 320 * (1 - entrance),
    scale: 0.94 + 0.06 * entrance,
    opacity: entrance,
  };
}

function WorkArticleScrollStackCard({
  media,
  index,
  scrollYProgress,
}: {
  media: WorkMedia;
  index: number;
  scrollYProgress: MotionValue<number>;
}) {
  const y = useTransform(scrollYProgress, (progress) => getCardMotion(index, progress).y);
  const scale = useTransform(scrollYProgress, (progress) => getCardMotion(index, progress).scale);
  const opacity = useTransform(scrollYProgress, (progress) => getCardMotion(index, progress).opacity);

  return (
    <motion.figure
      style={{ y, scale, opacity, rotate: index % 2 === 0 ? -1 : 1, zIndex: index + 10 }}
      className="absolute left-0 top-0 w-full rounded-lg border border-border bg-card p-3 shadow-lg"
    >
      <Image
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        sizes="(min-width: 1280px) 42vw, (min-width: 1024px) 46vw, 100vw"
        unoptimized
        className="block h-auto w-full rounded-md"
      />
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
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const media = [before, after, calendar, agenda];

  return (
    <div ref={trackRef} className="relative h-[280vh]">
      <div className="sticky top-28 pt-8">
        <div className="relative min-h-[32rem] w-full">
          {media.map((image, index) => (
            <WorkArticleScrollStackCard
              key={image.src}
              media={image}
              index={index}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
