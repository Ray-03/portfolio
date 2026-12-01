"use client";

import dynamic from "next/dynamic";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Component, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/i18n/i18n-provider";
import type { HomeContent } from "@/lib/portfolio/types";
import { HeroDecree, type HeroProfile } from "./hero-decree";
import { PhoneProofTrail } from "./phone-proof-trail";

const PhoneCanvas = dynamic(
  () =>
    import("@/components/portfolio/phone-canvas").then((m) => m.PhoneCanvas),
  { ssr: false },
);

function PhonePlaceholder() {
  return (
    <div
      aria-hidden
      className="aspect-[9/19] h-[42%] rotate-[-32deg] rounded-2xl border border-[color:var(--gold)]/40 bg-[var(--espresso)]"
    />
  );
}

class PhoneSceneBoundary extends Component<
  { children: ReactNode; onUnavailable: () => void },
  { unavailable: boolean }
> {
  state = { unavailable: false };

  static getDerivedStateFromError() {
    return { unavailable: true };
  }

  componentDidCatch() {
    this.props.onUnavailable();
  }

  render() {
    return this.state.unavailable ? <PhonePlaceholder /> : this.props.children;
  }
}

export function PhoneScroll({
  after,
  children,
  intro,
  workTitle,
  works,
}: Pick<HomeContent, "workTitle" | "works"> & { after?: ReactNode; children: ReactNode; intro: HeroProfile }) {
  const { dict } = useI18n();
  const introRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const flightTrackRef = useRef<HTMLDivElement>(null);
  const [mountCanvas, setMountCanvas] = useState(false);
  const [sceneUnavailable, setSceneUnavailable] = useState(false);
  const [sequenceReady, setSequenceReady] = useState(false);
  // `prefers-reduced-motion` is only measurable on the client, so initialise it
  // to the server value (`false`) and hydrate consistently. The real preference
  // is applied after mount so server HTML and the first client render match.
  const reducedMotionPref = useReducedMotion() ?? false;
  const [reducedMotion, setReducedMotion] = useState(false);
  // Synchronise the client-only `prefers-reduced-motion` preference after mount.
  // Rendering the server value (`false`) during hydration avoids the mismatch
  // between server HTML (`translateY(8px)`) and a reduced-motion client (`none`).
  // This one-time setState is intentional: updating after mount is required to
  // keep the first client render identical to the server HTML.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReducedMotion(reducedMotionPref);
  }, [reducedMotionPref]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 96px", "end 32px"],
  });
  const { scrollYProgress: flightProgress } = useScroll({
    target: flightTrackRef,
    offset: ["start 32px", "end 32px"],
  });
  const endReached = useMotionValue(false);
  const introOffset = useTransform(scrollYProgress, [0, 1], [0, -38]);
  const activeFlight = useTransform(() => {
    const progress = flightProgress.get();
    return endReached.get() ? progress : 0;
  });
  const profileOpacity = useTransform(activeFlight, [0.22, 0.66], [1, 0]);
  const phoneOffset = useTransform(scrollYProgress, [0, 1], [8, -12]);
  const enableSequence = useCallback(() => {
    // Leave the links visible if the reader reached them before the scene loaded.
    if (scrollYProgress.get() < 0.96) setSequenceReady(true);
  }, [scrollYProgress]);
  const handleSceneUnavailable = useCallback(() => setSceneUnavailable(true), []);
  const animateReveal = sequenceReady && !sceneUnavailable && !reducedMotion;
  const introOpacity = sceneUnavailable ? 1 : profileOpacity;

  useEffect(() => {
    const column = introRef.current;
    const grid = column?.parentElement;
    if (!column || !grid) return;
    // Give a tall intro room to scroll its last row into view before the shot.
    const observer = new ResizeObserver(() => {
      grid.style.setProperty("--intro-height", `${column.offsetHeight}px`);
    });
    observer.observe(column);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = trackRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setMountCanvas(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="[--phone-height:min(20rem,calc(100svh-4rem))] sm:[--phone-height:min(32rem,calc(100svh-4rem))]
        [--flight-height:clamp(28rem,100svh,42rem)] md:[--flight-height:clamp(20rem,54svh,38rem)] motion-reduce:[--flight-height:5rem] md:motion-reduce:[--flight-height:5rem]
        [--proof-margin:2rem] sm:[--proof-margin:2.5rem]
        motion-safe:[--proof-margin:calc(2rem-var(--flight-height)*.68)]
        sm:motion-safe:[--proof-margin:calc(2.5rem-var(--flight-height)*.68-clamp(0px,calc(48rem-100svh),13rem))]"
    >
      <div className="grid items-start gap-y-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-x-8 lg:gap-x-16">
        <div ref={introRef} className="min-w-0">
          <motion.div data-phone-parallax="intro" style={{ y: reducedMotion ? 0 : introOffset }}>
            <HeroDecree {...intro} profileOpacity={introOpacity} />
            <motion.div className="mt-8" style={{ opacity: introOpacity }}>
              {children}
            </motion.div>
          </motion.div>
        </div>
        <div className="relative min-w-0 min-h-[calc(var(--phone-height)+var(--flight-height)+clamp(12rem,38svh,24rem))] md:min-h-[calc(var(--phone-height)+var(--flight-height)+max(clamp(16rem,62svh,34rem),calc(var(--intro-height,0px)-100svh+8rem)))] md:self-stretch">
          <div
            ref={trackRef}
            data-phone-track
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-[min(28svh,11rem)] bottom-[calc(var(--phone-height)+4.5rem+var(--flight-height))] md:top-0"
          />
          <div
            ref={flightTrackRef}
            data-phone-flight-track
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-[calc(var(--phone-height)+4.5rem)] h-[var(--flight-height)]"
          />
          <div className="pointer-events-none sticky top-8 z-20 h-[var(--phone-height)]">
            <motion.div
              data-phone-parallax="stage"
              role="img"
              aria-label={dict.a11y.phoneAnimation}
              style={{ y: reducedMotion ? 0 : phoneOffset }}
              className="flex h-full items-center justify-center"
            >
              {mountCanvas ? (
                <PhoneSceneBoundary onUnavailable={handleSceneUnavailable}>
                  <PhoneCanvas
                    progress={scrollYProgress}
                    flightProgress={flightProgress}
                    endReached={endReached}
                    phoneOpacity={profileOpacity}
                    reducedMotion={reducedMotion}
                    onSceneReady={enableSequence}
                  />
                </PhoneSceneBoundary>
              ) : (
                <PhonePlaceholder />
              )}
            </motion.div>
          </div>
        </div>
      </div>
      {/* Keep the entire flight range reachable even when the terminal is absent. */}
      <div className="relative z-10 mt-[var(--proof-margin)] motion-safe:min-h-[calc(100svh-var(--phone-height)-6.5rem-var(--proof-margin))]">
        <PhoneProofTrail
          title={workTitle}
          works={works}
          progress={activeFlight}
          animateReveal={animateReveal}
        />
        {after && <div className="mt-16 sm:mt-20">{after}</div>}
      </div>
    </div>
  );
}
