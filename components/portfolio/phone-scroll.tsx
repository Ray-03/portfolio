"use client";

import { type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { attachPhoneScene, hasPhoneScene, type PhoneSceneStatus } from "./phone-scene-host";
import type { HomeContent } from "@/lib/portfolio/types";

// Match Tailwind's md breakpoint so the hidden scene never mounts on mobile.
const DESKTOP_QUERY = "(min-width: 48rem)";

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
      className="absolute aspect-[9/19] h-[42%] rotate-[-32deg] rounded-2xl border border-primary/40 bg-muted"
    />
  );
}

export function PhoneScroll({
  children,
  intro,
  labels,
  selectedWork,
  techStack,
}: {
  selectedWork: ReactNode;
  children: ReactNode;
  intro: ReactNode;
  labels: HomeContent["phoneLabels"];
  techStack: ReactNode;
}) {
  const introRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const desktop = useSyncExternalStore(subscribeToDesktop, isDesktop, () => false);
  const [sceneStatus, setSceneStatus] = useState<PhoneSceneStatus>("idle");
  const showSceneTrack = sceneStatus !== "unavailable";

  useEffect(() => {
    if (!desktop) return;
    const scene = sceneRef.current;
    const slot = slotRef.current;
    if (!scene || !slot) return;

    let paintFrame = 0;
    let cancelIdle: (() => void) | undefined;
    let detach: (() => void) | undefined;
    const start = () => {
      detach = attachPhoneScene({ slot, intro: parallaxRef, track: trackRef, onStatus: setSceneStatus });
    };
    if (hasPhoneScene()) {
      start();
      return () => detach?.();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        // Let the opening text paint before importing the canvas and WebGL libraries.
        paintFrame = requestAnimationFrame(() => {
          paintFrame = requestAnimationFrame(() => {
            if (typeof window.requestIdleCallback === "function") {
              const idle = window.requestIdleCallback(start, { timeout: 1000 });
              cancelIdle = () => window.cancelIdleCallback(idle);
            } else {
              start();
            }
          });
        });
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(scene);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(paintFrame);
      cancelIdle?.();
      detach?.();
    };
  }, [desktop]);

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
        <div className="grid items-start gap-y-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-x-8 lg:gap-x-16 xl:grid-cols-[minmax(0,13fr)_minmax(0,7fr)]">
          <div ref={introRef} className="min-w-0">
            <div
              ref={parallaxRef}
              data-phone-parallax="intro"
              className="relative motion-reduce:transform-none!"
            >
              {intro}
              {selectedWork}
              <div>
                {techStack}
                <div ref={skillsRef} className="mt-8">
                  {children}
                </div>
              </div>
            </div>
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
                aria-label={desktop && sceneStatus === "ready" ? labels.animation : undefined}
                className="relative flex h-full items-center justify-center"
              >
                {sceneStatus !== "ready" && <PhonePlaceholder />}
                <div ref={slotRef} className="absolute inset-0" />
                <span role="status" hidden={!desktop} className="absolute bottom-0 text-center text-sm text-muted-foreground">
                  {sceneStatus === "loading" ? labels.loading : null}
                  {sceneStatus === "unavailable" ? labels.unavailable : null}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
