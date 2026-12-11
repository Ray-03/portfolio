"use client";

import { Pause, Play, Quote } from "lucide-react";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import styles from "./infinite-moving-cards.module.css";

const durations = { fast: "20s", normal: "40s", slow: "80s" };

export function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
  labelledBy,
  pauseLabel = "Pause",
  playLabel = "Resume",
}: {
  items: {
    quote: string;
    name: string;
    title: string;
    date?: string;
  }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
  labelledBy?: string;
  pauseLabel?: string;
  playLabel?: string;
}) {
  const viewportId = useId();
  const viewport = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;
  const canLoop = items.length > 1;

  useEffect(() => {
    const element = viewport.current;
    if (!canLoop || !element) return;

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, [canLoop]);

  const cards = items.map((item) => (
    <li key={item.name} className="flex w-[min(19rem,calc(100vw-4rem))] shrink-0 sm:w-[22rem]">
      <figure className="flex w-full flex-col rounded-lg border border-border bg-card p-5 text-card-foreground sm:p-6">
        <Quote aria-hidden="true" className="mb-3 size-5 text-primary" />
        <blockquote className="mb-5 text-sm leading-relaxed sm:text-base">
          <p>“{item.quote}”</p>
        </blockquote>
        <figcaption className="mt-auto flex items-start gap-3 border-t border-border pt-4">
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary"
          >
            {item.name.split(" ").slice(0, 2).map((part) => part[0]).join("")}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold">{item.name}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{item.title}</p>
            {item.date && <p className="mt-1 text-xs text-muted-foreground">{item.date}</p>}
          </div>
        </figcaption>
      </figure>
    </li>
  ));

  return (
    <div className={className}>
      {canLoop && (
        <div className="mb-3 hidden justify-end motion-safe:flex">
          <button
            type="button"
            aria-controls={viewportId}
            onClick={() => setPaused((current) => !current)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border px-3 text-xs font-medium text-foreground hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Icon aria-hidden="true" className="size-3.5 text-primary" />
            {paused ? playLabel : pauseLabel}
          </button>
        </div>
      )}
      <div
        id={viewportId}
        ref={viewport}
        role="group"
        aria-labelledby={labelledBy}
        tabIndex={0}
        data-loop={canLoop}
        data-playing={inView && !paused}
        data-pause-on-hover={pauseOnHover}
        style={{
          "--animation-duration": durations[speed],
          "--animation-direction": direction === "right" ? "reverse" : "normal",
        } as CSSProperties}
        className={`${styles.viewport} rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
      >
        <div className={styles.track}>
          <ul className={styles.cards}>{cards}</ul>
          {canLoop && <ul className={styles.duplicate} aria-hidden="true" inert>{cards}</ul>}
        </div>
      </div>
    </div>
  );
}
