"use client";

import { useEffect, useState, useSyncExternalStore, type ComponentType } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(notify: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION).matches;
}

export function AnimusBackdrop() {
  const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, () => true);
  const [Network, setNetwork] = useState<ComponentType<{ reducedMotion: boolean }>>();

  useEffect(() => {
    if (Network) return;

    let cancelled = false;
    let cancelIdle: (() => void) | undefined;
    const loadNetwork = () => {
      void import("./archive-network").then(({ ArchiveNetworkProvider }) => {
        if (!cancelled) setNetwork(() => ArchiveNetworkProvider);
      }, () => {
        // The static backdrop is already visible if the animation cannot load.
      });
    };
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        const idle = window.requestIdleCallback(loadNetwork, { timeout: 1500 });
        cancelIdle = () => window.cancelIdleCallback(idle);
      } else {
        const timer = window.setTimeout(loadNetwork);
        cancelIdle = () => window.clearTimeout(timer);
      }
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      cancelIdle?.();
      window.removeEventListener("load", schedule);
    };
  }, [Network]);

  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="animus-vignette absolute inset-0" />
        {Network && <Network reducedMotion={reducedMotion} />}
      </div>
      <div aria-hidden className="animus-texture pointer-events-none fixed inset-0 z-30">
        <div className="animus-grain absolute inset-0" />
        <div className="animus-scanlines absolute inset-0" />
      </div>
    </>
  );
}
