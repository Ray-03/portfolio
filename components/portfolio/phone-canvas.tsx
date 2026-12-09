"use client";

import { Canvas } from "@react-three/fiber";
import { useTheme } from "next-themes";
import { Suspense, useEffect, useRef, useState } from "react";
import { PHONE_CAMERA_FOV, PHONE_MIN_CAMERA_DISTANCE, type PhoneViewport } from "./phone-framing";
import { PhoneLights, PhoneRig, type PhoneSequenceProps } from "./phone-rig";

export function PhoneCanvas(sequence: PhoneSequenceProps) {
  const { resolvedTheme } = useTheme();
  const anchor = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState<PhoneViewport>();

  useEffect(() => {
    const element = anchor.current;
    if (!element) return;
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
  }, []);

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
            frameloop="demand"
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
