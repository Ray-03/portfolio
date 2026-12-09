"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { Component, type ReactNode, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useI18n } from "@/components/i18n/i18n-provider";
import { HeroDecree, type HeroProfile } from "./hero-decree";

const PhoneCanvas = dynamic(
  () =>
    import("@/components/portfolio/phone-canvas").then((m) => m.PhoneCanvas),
  { ssr: false, loading: PhonePlaceholder },
);
const TURN_START_OFFSET = 96;
const TURN_END_OFFSET = 32;
// Match Tailwind's md breakpoint so the hidden scene never mounts on mobile.
const DESKTOP_QUERY = "(min-width: 48rem)";
type SceneStatus = "idle" | "loading" | "ready" | "unavailable";

function subscribeToDesktop(notify: () => void) {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function isDesktop() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function PhonePlaceholder() {
  return (
    <div
      aria-hidden
      className="aspect-[9/19] h-[42%] rotate-[-32deg] rounded-2xl border border-primary/40 bg-muted"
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
  const sceneRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const desktop = useSyncExternalStore(subscribeToDesktop, isDesktop, () => false);
  const [sceneStatus, setSceneStatus] = useState<SceneStatus>("idle");
  const sceneActive = desktop && (sceneStatus === "loading" || sceneStatus === "ready");
  const showSceneTrack = sceneStatus !== "unavailable";

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: [`start ${TURN_START_OFFSET}px`, `end ${TURN_END_OFFSET}px`],
  });
  const introOffset = useTransform(scrollYProgress, [0, 1], [0, -38]);
  const enableSequence = useCallback(() => setSceneStatus("ready"), []);
  const handleSceneUnavailable = useCallback(() => setSceneStatus("unavailable"), []);

  useEffect(() => {
    if (!desktop || sceneStatus !== "idle") return;
    const scene = sceneRef.current;
    if (!scene) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setSceneStatus("loading");
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(scene);
    return () => observer.disconnect();
  }, [desktop, sceneStatus]);

  useEffect(() => {
    if (!desktop || !showSceneTrack) return;
    const column = introRef.current;
    const skills = skillsRef.current;
    const grid = column?.parentElement;
    if (!column || !grid || !skills) return;
    const measure = () => {
      grid.style.setProperty("--skills-start", `${skills.offsetTop}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(column);
    if (skills.parentElement) observer.observe(skills.parentElement);
    if (skills.previousElementSibling) observer.observe(skills.previousElementSibling);
    return () => observer.disconnect();
  }, [desktop, showSceneTrack]);

  return (
    <div
      className="[--phone-height:min(32rem,calc(100svh-4rem))]
        [--phone-top:max(2rem,calc((100dvh-var(--phone-height))/2))]"
    >
      <div className="relative">
        <div className="grid items-start gap-y-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-x-8 lg:gap-x-16">
          <div ref={introRef} className="min-w-0">
            <motion.div
              data-phone-parallax="intro"
              className="relative motion-reduce:transform-none!"
              style={{ y: sceneActive ? introOffset : 0 }}
            >
              <HeroDecree {...intro} />
              {selectedWork}
              <div>
                {techStack}
                <div ref={skillsRef} className="mt-8">
                  {children}
                </div>
              </div>
            </motion.div>
          </div>
          <div
            ref={sceneRef}
            className="relative hidden min-h-[var(--phone-height)] min-w-0 self-stretch md:block
              [--turn-lead:max(10rem,calc(var(--skills-start,20rem)+6.5rem-min(30svh,16rem)))]
              [--turn-length:calc(var(--turn-lead)-0.5rem)]
              [--turn-extra:calc(var(--turn-length)*0.4)]"
          >
            <div
              ref={trackRef}
              data-phone-track
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-[min(calc(var(--turn-lead)-4.5rem+var(--turn-extra)),calc(100%-var(--phone-top)))]"
            />
            <div className="pointer-events-none sticky top-[var(--phone-top)] z-20 -mt-24 h-[var(--phone-height)]">
              <div
                data-phone-parallax="stage"
                data-scene-status={sceneStatus}
                role="group"
                aria-label={desktop && sceneStatus === "ready" ? dict.a11y.phoneAnimation : undefined}
                className="relative flex h-full items-center justify-center"
              >
                {sceneActive ? (
                  <PhoneSceneBoundary onUnavailable={handleSceneUnavailable}>
                    <PhoneCanvas progress={scrollYProgress} onSceneReady={enableSequence} />
                  </PhoneSceneBoundary>
                ) : (
                  <PhonePlaceholder />
                )}
                <span role="status" hidden={!desktop} className="absolute bottom-0 text-center text-sm text-muted-foreground">
                  {sceneStatus === "loading" ? dict.phonePreview.loadingScene : null}
                  {sceneStatus === "unavailable" ? dict.phonePreview.unavailable : null}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {after && <div className="mt-16 sm:mt-20">{after}</div>}
    </div>
  );
}
