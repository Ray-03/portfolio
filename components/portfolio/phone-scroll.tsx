"use client";

import dynamic from "next/dynamic";
import { useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";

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

export function PhoneScroll({ achievements }: { achievements: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [mountCanvas, setMountCanvas] = useState(false);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 96px", "end 32px"],
  });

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
    <div className="relative min-w-0 min-h-[calc(var(--phone-height)+clamp(16rem,62svh,34rem))] [--phone-height:min(20rem,calc(100svh-4rem))] sm:[--phone-height:min(32rem,calc(100svh-4rem))] md:col-start-2 md:row-span-2 md:row-start-1 md:self-stretch">
      {/* Leave a short sticky hold after the scroll timeline ends for the reveal. */}
      <div
        ref={trackRef}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-[min(28svh,11rem)] bottom-[calc(var(--phone-height)+3rem)] md:top-0"
      />
      <div className="sticky top-[32px] flex h-[var(--phone-height)] items-center justify-center">
        {mountCanvas ? (
          <PhoneCanvas progress={scrollYProgress} achievements={achievements} />
        ) : (
          <PhonePlaceholder />
        )}
      </div>
    </div>
  );
}
