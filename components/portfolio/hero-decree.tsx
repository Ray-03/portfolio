"use client";

import { useLayoutEffect } from "react";
import { Mail } from "lucide-react";
import { motion, useAnimation } from "framer-motion";
import { PhoneCharacterCredit } from "@/components/portfolio/phone-character-credit";
import type { HomeContent } from "@/lib/portfolio/types";

const contactIcons = {
  email: <Mail aria-hidden="true" className="size-5" />,
  linkedin: <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5"><path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3.5 6A1.5 1.5 0 1 0 7.5 6a1.5 1.5 0 0 0 0 3ZM6 10.5V18h3v-7.5H6Zm5 0V18h3v-4a1.5 1.5 0 0 1 3 0v4h2.5v-4.5a3.25 3.25 0 0 0-5.5-2.35v-.65h-3Z" /></svg>,
  github: <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.29-5.12-1.25-5.12-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.31 3.1 1.16a10.77 10.77 0 0 1 5.64 0c2.15-1.47 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.33-2.63 5.28-5.14 5.56.4.35.77 1.03.77 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" /></svg>,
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

type HeroDecreeProps = Pick<
  HomeContent,
  | "name"
  | "role"
  | "hireKicker"
  | "lead"
  | "links"
>;

export function HeroDecree({
  name,
  role,
  hireKicker,
  lead,
  links,
}: HeroDecreeProps) {
  const controls = useAnimation();

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
          <motion.p
            variants={rise}
            className="font-mono text-[11px] tracking-[0.18em] text-primary uppercase"
          >
            {hireKicker}
          </motion.p>
          <motion.h1
            variants={rise}
            className="mt-4 font-heading text-6xl leading-[0.9] font-medium tracking-[0.03em] text-foreground sm:text-7xl lg:text-8xl"
          >
            {name}
          </motion.h1>
          <motion.p variants={rise} className="mt-5 max-w-xl text-sm text-foreground/90">
            {role}
          </motion.p>
          <motion.p
            id="about-heading"
            variants={rise}
            className="mt-4 max-w-md scroll-mt-8 text-sm leading-relaxed text-foreground/85"
          >
            {lead}
          </motion.p>
          <motion.p variants={rise} className="mt-3 text-xs text-muted-foreground">
            <PhoneCharacterCredit showBullet />
          </motion.p>
          <motion.div
            variants={rise}
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-label={link.label}
                title={link.label}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="grid size-11 place-items-center rounded-full border border-border text-primary hover:border-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary"
              >
                {contactIcons[link.icon]}
              </a>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </header>
  );
}
