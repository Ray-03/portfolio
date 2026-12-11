"use client";

import { Canvas } from "@react-three/fiber";
import { useMotionValue, useScroll, type MotionValue } from "framer-motion";
import { useTheme } from "next-themes";
import { Suspense, useLayoutEffect, useRef, useState } from "react";
import { PHONE_CAMERA_FOV, PHONE_MIN_CAMERA_DISTANCE, type PhoneViewport } from "./phone-framing";
import { PhoneLights, PhoneRig, type PhoneSequenceProps } from "./phone-rig";
import type { PhoneSceneTargets } from "./phone-scene-host";

const TURN_START = 96;
const TURN_END = 32;

export function PhoneSequence({ targets, onSceneReady }: {
  targets?: PhoneSceneTargets;
  onSceneReady: () => void;
}) {
  const progress = useMotionValue(0);

  return (
    <>
      {targets && <PhoneScrollProgress {...targets} progress={progress} />}
      <PhoneCanvas progress={progress} targets={targets} onSceneReady={onSceneReady} />
    </>
  );
}

function PhoneScrollProgress({ intro, track, progress }: PhoneSceneTargets & { progress: MotionValue<number> }) {
  const { scrollYProgress } = useScroll({
    target: track,
    offset: [`start ${TURN_START}px`, `end ${TURN_END}px`],
  });

  useLayoutEffect(() => {
    const element = intro.current;
    const bounds = track.current?.getBoundingClientRect();
    if (!element || !bounds) return;
    const update = (value: number) => {
      progress.set(value);
      element.style.setProperty("transform", `translateY(${-38 * value}px)`);
    };
    update(Math.max(0, Math.min(1, (TURN_START - bounds.top) / (bounds.height + TURN_START - TURN_END))));
    const unsubscribe = scrollYProgress.on("change", update);
    return () => {
      unsubscribe();
      element.style.removeProperty("transform");
    };
  }, [intro, track, progress, scrollYProgress]);

  return null;
}

function PhoneCanvas({ targets, ...sequence }: PhoneSequenceProps & { targets?: PhoneSceneTargets }) {
  const { resolvedTheme } = useTheme();
  const anchor = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState<PhoneViewport>();

  useLayoutEffect(() => {
    const element = anchor.current;
    if (!element || !targets) return;
    const measure = () => {
      const rect = element.getBoundingClientRect();
      const width = document.documentElement.clientWidth;
      const height = window.innerHeight;
      if (!rect.width || !rect.height || !width) return;
      setViewport((previous) =>
        previous?.left === rect.left &&
        previous.anchorWidth === rect.width &&
        previous.anchorHeight === rect.height &&
        previous.width === width &&
        previous.height === height
          ? previous
          : { left: rect.left, anchorWidth: rect.width, anchorHeight: rect.height, width, height },
      );
    };
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    resize.observe(document.documentElement);
    window.addEventListener("resize", measure);
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [targets]);

  return (
    <div
      ref={anchor}
      className="relative h-[28rem] max-h-full w-[20rem] max-w-full sm:h-[32rem] sm:w-[24rem]"
    >
      <div
        aria-hidden
        className="phone-ambient-glow pointer-events-none absolute inset-0 xl:-inset-x-[12%]"
      />
      {viewport && (
        <div
          className="absolute top-1/2 h-[max(100%,86dvh)] -translate-y-1/2"
          style={{ left: -viewport.left, width: viewport.width }}
        >
          <Canvas
            frameloop={targets ? "demand" : "never"}
            resize={{ scroll: false }}
            dpr={[1, 1.25]}
            gl={{
              antialias: true,
              alpha: true,
              localClippingEnabled: true,
              powerPreference: "high-performance",
            }}
            camera={{
              position: [0, 0, PHONE_MIN_CAMERA_DISTANCE],
              fov: PHONE_CAMERA_FOV,
              near: 0.01,
              far: 4,
            }}
            style={{ background: "transparent", transform: "scaleX(-1)", pointerEvents: "none" }}
          >
            <Suspense fallback={null}>
              <PhoneLights dark={resolvedTheme === "dark"} />
              <PhoneRig {...sequence} viewport={viewport} />
            </Suspense>
          </Canvas>
        </div>
      )}
    </div>
  );
}
