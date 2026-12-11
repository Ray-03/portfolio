"use client";

import { useEffect, useState } from "react";

type ContributionLink = { id: string; label: string };

export function WorkArticleContents({
  label,
  items,
}: {
  label: string;
  items: ContributionLink[];
}) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const first = sections[0];
    const end = document.getElementById("work-contributions-end");
    let readingId = first?.id;
    let reachedEnd = false;
    let readingObserver: IntersectionObserver;

    const updateActive = () => {
      setActive(reachedEnd ? sections.at(-1)?.id : readingId);
    };
    const observeReadingLine = () => {
      readingObserver?.disconnect();
      const height = window.innerHeight;
      const line = Math.floor(height / 4);
      readingObserver = new IntersectionObserver((entries) => {
        const section = entries.find((entry) => entry.isIntersecting)?.target;
        if (first && first.getBoundingClientRect().top > line) {
          readingId = first.id;
        } else if (section) {
          readingId = section.id;
        }
        updateActive();
      }, { rootMargin: `-${line}px 0px -${height - line - 1}px 0px` });
      sections.forEach((section) => readingObserver.observe(section));
    };

    const endObserver = new IntersectionObserver(([entry]) => {
      reachedEnd = entry.isIntersecting;
      updateActive();
    });
    if (end) endObserver.observe(end);

    observeReadingLine();
    window.addEventListener("resize", observeReadingLine);
    return () => {
      readingObserver.disconnect();
      endObserver.disconnect();
      window.removeEventListener("resize", observeReadingLine);
    };
  }, [items]);

  return (
    <nav
      aria-labelledby="work-contents-heading"
      className="self-start xl:sticky xl:top-6 xl:max-h-[calc(100dvh-3rem)] xl:overflow-y-auto"
    >
      <h2 id="work-contents-heading" className="font-heading text-2xl font-medium text-foreground">
        {label}
      </h2>
      <ol className="mt-3 grid gap-x-5 sm:grid-cols-2 xl:grid-cols-1">
        {items.map(({ id, label }, index) => (
          <li key={id} className="min-w-0">
            <a
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setActive(id)}
              className="grid grid-cols-[2ch_minmax(0,1fr)] gap-3 border-s-2 border-transparent py-2 ps-3 text-sm leading-snug wrap-anywhere text-muted-foreground hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary aria-[current=location]:border-primary aria-[current=location]:font-semibold aria-[current=location]:text-primary"
            >
              <span aria-hidden="true" className="font-mono tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
