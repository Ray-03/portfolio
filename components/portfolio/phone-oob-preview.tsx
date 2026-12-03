"use client";

import { useProgress } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import { MathUtils } from "three";
import { useI18n } from "@/components/i18n/i18n-provider";
import { PhoneCharacterCredit } from "./phone-character-credit";
import { PHONE_CAMERA_FOV } from "./phone-framing";
import { PhoneLights, PhoneRig } from "./phone-rig";

const angles = [0, 15, 30, 45, 60, 90, 180] as const;

export function PhoneOobPreview() {
  const { dict } = useI18n();
  const copy = dict.phonePreview;
  const [yaw, setYaw] = useState<number>(0);
  const loading = useProgress((state) => state.active);
  const directionLabels: Partial<Record<number, string>> = {
    0: copy.front,
    90: copy.side,
    180: copy.back,
  };

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-8">
      <h1 className="font-heading text-4xl font-medium">{copy.title}</h1>
      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium">{copy.viewingAngle}</legend>
        <div className="flex flex-wrap gap-2">
          {angles.map((angle) => (
            <button
              key={angle}
              type="button"
              aria-pressed={yaw === angle}
              onClick={() => setYaw(angle)}
              className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {directionLabels[angle] ?? `${angle}°`}
            </button>
          ))}
        </div>
      </fieldset>
      <div
        className="mt-4 h-[min(68svh,34rem,145vw)] min-h-48 overflow-hidden rounded-xl border border-border bg-muted/35"
        role="img"
        aria-label={copy.description.replace("{angle}", String(yaw))}
        aria-busy={loading}
      >
        <Canvas
          frameloop="demand"
          dpr={1.5}
          gl={{ antialias: false, alpha: true, localClippingEnabled: true }}
          camera={{ position: [0, 0.015, 0.55], fov: PHONE_CAMERA_FOV, near: 0.01, far: 4 }}
        >
          <Suspense fallback={null}>
            <PhoneLights />
            <directionalLight position={[-3, 2, -4]} intensity={1.5} />
            <PhoneRig yaw={MathUtils.degToRad(yaw)} />
          </Suspense>
        </Canvas>
      </div>
      <p role="status" className="mt-3 text-sm text-muted-foreground">
        {loading ? copy.loading : <PhoneCharacterCredit />}
      </p>
    </main>
  );
}
