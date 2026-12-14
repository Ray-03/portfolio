"use client";

import { Pause, Play, Quote } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./infinite-moving-cards.module.css";

const ADVANCE_INTERVAL_MS = 16_000;

export function InfiniteMovingCards({
  items,
  labelledBy,
  pauseLabel,
  playLabel,
}: {
  items: { quote: string; name: string; title: string }[];
  labelledBy: string;
  pauseLabel: string;
  playLabel: string;
}) {
  const viewportId = useId();
  const viewport = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;
  const columns = [items.slice(0, 1)];
  for (let index = 1; index < items.length; index += 2) {
    columns.push(items.slice(index, index + 2));
  }

  useEffect(() => {
    const element = viewport.current;
    if (paused || !element || items.length < 2) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let interval: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(interval);
      if (!entry.isIntersecting) return;

      interval = window.setInterval(() => {
        if (motion.matches || element.matches(":focus-within, :hover")) return;
        const atEnd = element.scrollLeft + element.clientWidth >= element.scrollWidth - 1;
        element.scrollTo({ left: atEnd ? 0 : element.scrollLeft + element.clientWidth });
      }, ADVANCE_INTERVAL_MS);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearInterval(interval);
    };
  }, [items.length, paused]);

  return (
    <>
      {items.length > 1 && (
        <div className="mb-3 hidden justify-end motion-safe:flex">
          <button
            type="button"
            aria-controls={viewportId}
            onClick={() => setPaused((current) => !current)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border px-3 text-xs font-medium text-foreground hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Icon aria-hidden="true" className="size-3.5" />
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
        className={`${styles.viewport} rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
      >
        <div className={styles.cards}>
          {columns.map((column) => (
            <ul key={column[0]?.name} className={styles.column}>
              {column.map(({ name, quote, title }) => (
                <li key={name} className="flex min-w-0">
                  <figure className="flex w-full min-w-0 flex-col rounded-lg border border-border bg-card p-5 text-card-foreground sm:p-6">
                    <Quote aria-hidden="true" className="mb-3 size-5 text-primary" />
                    <blockquote className="mb-5 wrap-anywhere text-sm leading-relaxed sm:text-base">
                      <p>“{quote}”</p>
                    </blockquote>
                    <figcaption className="mt-auto flex items-start gap-3 border-t border-border pt-4">
                      <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {name.split(" ").slice(0, 2).map((part) => part[0]).join("")}
                      </span>
                      <div className="min-w-0 wrap-anywhere">
                        <p className="text-sm font-semibold">{name}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{title}</p>
                      </div>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
