"use client";

import dynamic from "next/dynamic";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Component, type CSSProperties, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/i18n/i18n-provider";
import { HeroDecree, type HeroProfile } from "./hero-decree";
import { HomeWheelScroll } from "./home-wheel-scroll";

const PhoneCanvas = dynamic(
  () =>
    import("@/components/portfolio/phone-canvas").then((m) => m.PhoneCanvas),
  { ssr: false },
);
const TURN_START_OFFSET = 96;
const TURN_END_OFFSET = 32;
const SHOWCASE_SCROLL_SHARE = 0.75;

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
  selectedWork,
  techStack,
}: {
  after?: ReactNode;
  selectedWork: ReactNode;
  children: ReactNode;
  intro: HeroProfile;
  techStack: ReactNode;
}) {
  const { dict } = useI18n();
  const introRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const sceneTrackRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const flightTrackRef = useRef<HTMLDivElement>(null);
  const [mountCanvas, setMountCanvas] = useState(false);
  const [sceneUnavailable, setSceneUnavailable] = useState(false);
  const [sequenceReady, setSequenceReady] = useState(false);
  // Apply the browser preference after hydration so both initial renders match.
  const reducedMotionPref = useReducedMotion() ?? false;
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReducedMotion(reducedMotionPref);
  }, [reducedMotionPref]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: [`start ${TURN_START_OFFSET}px`, `end ${TURN_END_OFFSET}px`],
  });
  const { scrollYProgress: flightTrackProgress } = useScroll({
    target: flightTrackRef,
    offset: ["start 32px", "end 32px"],
  });
  const flightProgress = useTransform(flightTrackProgress, [0, SHOWCASE_SCROLL_SHARE, 1], [0, 1, 2]);
  const endReached = useMotionValue(false);
  const activeFlight = useMotionValue(0);
  const introOffset = useTransform(scrollYProgress, [0, 1], [0, -38]);
  const profileOpacity = useTransform(activeFlight, [0.22, 0.66], [1, 0]);
  const enableSequence = useCallback(() => setSequenceReady(true), []);
  const handleSceneUnavailable = useCallback(() => setSceneUnavailable(true), []);
  const canPlaySequence = sequenceReady && !sceneUnavailable;
  const introOpacity = sceneUnavailable ? 1 : profileOpacity;

  useEffect(() => {
    const column = introRef.current;
    const skills = skillsRef.current;
    const grid = column?.parentElement;
    if (!column || !grid || !skills) return;
    const measure = () => {
      grid.style.setProperty("--intro-height", `${column.offsetHeight}px`);
      grid.style.setProperty("--skills-start", `${skills.offsetTop}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(column);
    if (skills.parentElement) observer.observe(skills.parentElement);
    if (skills.previousElementSibling) observer.observe(skills.previousElementSibling);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = sceneTrackRef.current;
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
      style={{ "--showcase-scroll-share": SHOWCASE_SCROLL_SHARE } as CSSProperties}
      className="[--phone-height:min(20rem,calc(100svh-4rem))] sm:[--phone-height:min(32rem,calc(100svh-4rem))]
        [--showcase-height:clamp(32rem,104svh,64rem)] md:[--showcase-height:clamp(32rem,90svh,62rem)]
        [--flight-height:calc(var(--showcase-height)/var(--showcase-scroll-share))]"
    >
      <HomeWheelScroll turnTrack={trackRef} turnStartOffset={TURN_START_OFFSET} turnEndOffset={TURN_END_OFFSET} />
      <div className="relative">
        <div className="grid items-start gap-y-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-x-8 lg:gap-x-16">
          <div ref={introRef} className="min-w-0">
            <motion.div data-phone-parallax="intro" className="relative" style={{ y: reducedMotion ? 0 : introOffset }}>
              <HeroDecree {...intro} profileOpacity={introOpacity} />
              {selectedWork}
              <motion.div style={{ opacity: introOpacity }}>
                {techStack}
                <div ref={skillsRef} className="mt-8">
                  {children}
                </div>
              </motion.div>
            </motion.div>
          </div>
          <div
            ref={sceneTrackRef}
            className="relative min-w-0 min-h-[calc(var(--phone-height)+var(--flight-height)+clamp(8rem,27svh,18rem))]
              md:[--turn-lead:max(10rem,calc(var(--skills-start,20rem)+6.5rem-min(30svh,16rem)))]
              md:[--flight-lead:max(var(--turn-lead),calc(var(--intro-height,0px)-100svh+8rem))]
              md:min-h-[calc(var(--phone-height)+var(--flight-height)+var(--flight-lead))] md:self-stretch"
          >
            <div
              ref={trackRef}
              data-phone-track
              aria-hidden
              className="pointer-events-none absolute inset-x-0 -top-[min(28svh,11rem)] bottom-[calc(var(--phone-height)+4.5rem+var(--flight-height))] md:top-0
                md:bottom-[calc(var(--phone-height)+4.5rem+var(--flight-height)+var(--flight-lead)-var(--turn-lead))]"
            />
            <div
              ref={flightTrackRef}
              data-phone-flight-track
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-[calc(var(--phone-height)+4.5rem)] h-[var(--flight-height)]"
            />
            {/* Offset the visual stage within the sticky slot so the scroll ranges stay aligned. */}
            <div className="pointer-events-none sticky top-8 z-20 h-[var(--phone-height)] md:-mt-24">
              <div
                data-phone-parallax="stage"
                role="img"
                aria-label={dict.a11y.phoneAnimation}
                className="relative top-[calc((100dvh-var(--phone-height))/2-2rem)] flex h-full items-center justify-center"
              >
                {mountCanvas ? (
                  <PhoneSceneBoundary onUnavailable={handleSceneUnavailable}>
                    <PhoneCanvas
                      progress={scrollYProgress}
                      flightProgress={flightProgress}
                      activeFlight={activeFlight}
                      endReached={endReached}
                      phoneOpacity={profileOpacity}
                      onSceneReady={enableSequence}
                    />
                  </PhoneSceneBoundary>
                ) : (
                  <PhonePlaceholder />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Keep the entire flight range reachable even when the terminal is absent. */}
      <div className={canPlaySequence ? "min-h-[max(0px,calc(100dvh-var(--phone-height)-6.5rem))]" : undefined}>
        {after && (
          <div className={canPlaySequence ? "pt-[max(4rem,calc(65dvh-var(--phone-height)+9rem))]" : "mt-16 sm:mt-20"}>
            {after}
          </div>
        )}
      </div>
    </div>
  );
}
