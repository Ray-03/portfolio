"use client";

import { useProgress } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import { MathUtils } from "three";
import { PhoneLights, PhoneRig } from "./phone-canvas";
import { PhoneCharacterCredit } from "./phone-character-credit";

const views = [
  { yaw: 0, label: "Front" },
  { yaw: 15, label: "15°" },
  { yaw: 30, label: "30°" },
  { yaw: 45, label: "45°" },
  { yaw: 60, label: "60°" },
  { yaw: 90, label: "Side" },
  { yaw: 180, label: "Back" },
] as const;

export function PhoneOobPreview() {
  const [yaw, setYaw] = useState<number>(0);
  const loading = useProgress((state) => state.active);

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-8">
      <h1 className="font-heading text-4xl font-medium">3D phone preview</h1>
      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium">Viewing angle</legend>
        <div className="flex flex-wrap gap-2">
          {views.map((view) => (
            <button
              key={view.yaw}
              type="button"
              aria-pressed={yaw === view.yaw}
              onClick={() => setYaw(view.yaw)}
              className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {view.label}
            </button>
          ))}
        </div>
      </fieldset>
      <div
        className="mt-4 h-[min(68svh,34rem,145vw)] min-h-48 overflow-hidden rounded-xl border border-border bg-muted/35"
        role="img"
        aria-label={`Phone and character at ${yaw} degrees`}
        aria-busy={loading}
      >
        <Canvas
          frameloop="demand"
          dpr={1.5}
          gl={{ antialias: false, alpha: true, localClippingEnabled: true }}
          camera={{ position: [0, 0.015, 0.55], fov: 32, near: 0.01, far: 4 }}
        >
          <Suspense fallback={null}>
            <PhoneLights />
            <directionalLight position={[-3, 2, -4]} intensity={1.5} />
            <PhoneRig yaw={MathUtils.degToRad(yaw)} />
          </Suspense>
        </Canvas>
      </div>
      <p role="status" className="mt-3 text-sm text-muted-foreground">
        {loading ? "Loading character…" : <PhoneCharacterCredit />}
      </p>
    </main>
  );
}
