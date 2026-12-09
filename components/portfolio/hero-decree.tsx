"use client";

import { useLayoutEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { isSwitchingLocale } from "@/components/i18n/locale-transition";
import type { HomeContent } from "@/lib/portfolio/types";
import { siteConfig } from "@/lib/site";

const contactIcons = {
  linkedin: <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5"><path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3.5 6A1.5 1.5 0 1 0 7.5 6a1.5 1.5 0 0 0 0 3ZM6 10.5V18h3v-7.5H6Zm5 0V18h3v-4a1.5 1.5 0 0 1 3 0v4h2.5v-4.5a3.25 3.25 0 0 0-5.5-2.35v-.65h-3Z" /></svg>,
  github: <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.29-5.12-1.25-5.12-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.31 3.1 1.16a10.77 10.77 0 0 1 5.64 0c2.15-1.47 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.33-2.63 5.28-5.14 5.56.4.35.77 1.03.77 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" /></svg>,
  cv: <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5"><path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm1 16h4v-4H8Zm0-6h4V9H8Z" /></svg>,
};

const rise = {
  hidden: { opacity: 0.72, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const decree = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

export type HeroProfile = Pick<
  HomeContent,
  | "name"
  | "role"
  | "lead"
  | "links"
>;

export function HeroDecree({
  name,
  role,
  lead,
  links,
}: HeroProfile) {
  const controls = useAnimation();

  useLayoutEffect(() => {
    if (
      isSwitchingLocale() ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;
    controls.set("hidden");
    void controls.start("show");
  }, [controls]);

  return (
    <header className="relative min-w-0">
      <motion.div
        variants={decree}
        initial="show"
        animate={controls}
        className="relative z-10"
      >
        <div>
          <motion.h1
            variants={rise}
            className="font-heading text-6xl leading-[0.9] font-medium tracking-[0.03em] text-foreground sm:text-7xl lg:text-8xl"
          >
            {name}
          </motion.h1>
          <motion.p variants={rise} className="mt-5 max-w-xl text-sm text-foreground/90">
            {role}
          </motion.p>
          <motion.p
            id="about-heading"
            variants={rise}
            className="mt-4 max-w-xl scroll-mt-8 text-sm leading-relaxed text-foreground/85"
          >
            {lead}
          </motion.p>
        </div>
        <motion.div
          variants={rise}
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {links.map((link) => (
            <a
              key={link.key}
              href={link.href}
              download={link.download}
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-border px-3 text-sm font-medium text-primary hover:border-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary"
            >
              {contactIcons[link.icon]}
              <span>{link.label}</span>
            </a>
          ))}
        </motion.div>
        <motion.p variants={rise} className="mt-2 text-sm">
          <a
            href={`mailto:${siteConfig.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="select-all text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
          >
            {siteConfig.email}
          </a>
        </motion.p>
      </motion.div>
    </header>
  );
}
