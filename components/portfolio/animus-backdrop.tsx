"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Container, ISourceOptions } from "@tsparticles/engine";

const compactNetwork = "(max-width: 767px)";
const reducedMotion = "(prefers-reduced-motion: reduce)";
const SCROLL_IDLE_MS = 220;

function subscribeToWidth(notify: () => void) {
  const query = window.matchMedia(compactNetwork);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function subscribeToMotion(notify: () => void) {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function networkOptions(light: boolean, compact: boolean): ISourceOptions {
  const ink = light ? "#243D58" : "#D3E9FF";
  const line = light ? "#537A9F" : "#8ABFED";

  return {
    fullScreen: { enable: false },
    fpsLimit: 30,
    detectRetina: false,
    pauseOnBlur: true,
    motion: {
      disable: false,
      reduce: { factor: 1, value: false },
    },
    interactivity: {
      detectsOn: "window",
      events: {
        onHover: { enable: true, mode: "grab" },
      },
      modes: {
        grab: {
          distance: 200,
          links: { opacity: 0.34, color: line },
        },
      },
    },
    particles: {
      number: {
        value: compact ? 50 : 150,
      },
      color: { value: ink },
      opacity: { value: light ? 0.2 : 0.18 },
      size: { value: { min: 1, max: 1.6 } },
      links: {
        enable: true,
        distance: 190,
        color: line,
        opacity: light ? 0.26 : 0.22,
        width: 1,
      },
      move: {
        enable: true,
        speed: 0.15,
        direction: "none",
        outModes: { default: "bounce" },
      },
    },
  };
}

function ArchiveNetwork() {
  const { resolvedTheme } = useTheme();
  const light = resolvedTheme === "light";
  const compact = useSyncExternalStore(
    subscribeToWidth,
    () => window.matchMedia(compactNetwork).matches,
    () => false,
  );
  const options = useMemo(() => networkOptions(light, compact), [light, compact]);
  const [network, setNetwork] = useState<Container>();
  const onNetworkLoaded = useCallback((container?: Container) => {
    setNetwork(container);
  }, []);

  useEffect(() => {
    if (!network) return;

    let resumeTimer: number | undefined;
    const onScroll = () => {
      network.pause();
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        if (document.visibilityState === "visible") network.play();
      }, SCROLL_IDLE_MS);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(resumeTimer);
    };
  }, [network]);

  return (
    <Particles
      id="archive-network"
      className="fixed inset-0"
      options={options}
      particlesLoaded={onNetworkLoaded}
    />
  );
}

export function AnimusBackdrop() {
  const canAnimate = useSyncExternalStore(
    subscribeToMotion,
    () => !window.matchMedia(reducedMotion).matches,
    () => false,
  );

  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="animus-vignette absolute inset-0" />
        {canAnimate && (
          <ParticlesProvider init={loadSlim}>
            <ArchiveNetwork />
          </ParticlesProvider>
        )}
      </div>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-30">
        <div className="animus-grain absolute inset-0" />
        <div className="animus-scanlines absolute inset-0" />
      </div>
    </>
  );
}
