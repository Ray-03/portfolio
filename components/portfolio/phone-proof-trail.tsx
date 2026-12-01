import { motion, type MotionValue, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { WorkSummary } from "@/lib/portfolio/types";

export function PhoneProofTrail({
  title,
  works,
  progress,
  animateReveal,
}: {
  title: string;
  works: WorkSummary[];
  progress: MotionValue<number>;
  animateReveal: boolean;
}) {
  const [revealed, setRevealed] = useState(0);
  useMotionValueEvent(progress, "change", (value) => {
    const count = Math.floor((value - 0.64) / 0.13) + 1;
    setRevealed(Math.min(works.length, Math.max(0, count)));
  });
  const visibleCount = animateReveal ? revealed : works.length;
  const hidden = visibleCount === 0;

  return (
    <motion.section
      id="proof-heading"
      aria-labelledby="work-heading"
      inert={hidden}
      data-proof-revealed={visibleCount === works.length}
      initial={false}
      animate={{ opacity: hidden ? 0 : 1 }}
      transition={{ duration: !hidden && animateReveal ? 0.2 : 0 }}
      className="scroll-mt-8 border-t border-border pt-7 sm:pt-9"
    >
      <h2
        id="work-heading"
        className="font-heading text-4xl font-medium tracking-[0.035em] text-foreground sm:text-5xl"
      >
        {title}
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {works.map((work, index) => (
          <motion.li
            key={work.href}
            inert={index >= visibleCount}
            initial={false}
            animate={{ opacity: index < visibleCount ? 1 : 0, y: index < visibleCount ? 0 : 16 }}
            transition={{ duration: animateReveal && index < visibleCount ? 0.3 : 0, ease: "easeOut" }}
          >
            <Link
              href={work.href}
              className="group flex h-full flex-col rounded-lg border border-border bg-muted/25 px-4 py-4 transition-colors hover:border-primary/60 hover:bg-muted/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5 sm:py-5"
            >
              <p className="font-mono text-xs text-muted-foreground">{work.company}</p>
              <h3 className="mt-2 flex items-start justify-between gap-2 font-heading text-2xl leading-tight font-medium text-foreground group-hover:text-primary">
                {work.name}
                <ArrowUpRight aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
              </h3>
              <p className="mt-auto pt-3 text-sm leading-relaxed font-medium text-primary">
                {work.achievement}
              </p>
            </Link>
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}
