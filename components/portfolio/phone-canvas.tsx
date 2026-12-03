"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useFBO } from "@react-three/drei";
import { motion, type MotionValue } from "framer-motion";
import { useTheme } from "next-themes";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  type PerspectiveCamera,
  PlaneGeometry,
  Scene,
} from "three";
import { PHONE_CAMERA_FOV, PHONE_MIN_CAMERA_DISTANCE, type PhoneViewport } from "./phone-framing";
import { PhoneLights, PhoneRig, type PhoneSequenceProps } from "./phone-rig";

function PhoneFadePass({ opacity, flightProgress }: {
  opacity: MotionValue<number>;
  flightProgress: MotionValue<number>;
}) {
  const target = useFBO();
  const invalidate = useThree((state) => state.invalidate);
  const composite = useMemo(() => {
    const geometry = new PlaneGeometry(2, 2);
    const material = new MeshBasicMaterial({
      map: target.texture,
      transparent: true,
      depthWrite: false,
    });
    const scene = new Scene();
    scene.add(new Mesh(geometry, material));
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 2);
    camera.position.z = 1;
    return { geometry, material, scene, camera };
  }, [target]);

  useEffect(() => () => {
    composite.geometry.dispose();
    composite.material.dispose();
  }, [composite]);
  useEffect(() => opacity.on("change", () => invalidate()), [opacity, invalidate]);

  useFrame(({ gl, scene, camera }) => {
    const alpha = opacity.get();
    const phone = alpha < 1 ? scene.getObjectByName("PhoneSpin") : undefined;
    if (!phone) {
      gl.render(scene, camera);
      return;
    }

    const phoneVisible = phone.visible;
    if (alpha <= 0) {
      // Keep the phone subtree available to the offscreen display pass.
      const perspective = camera as PerspectiveCamera;
      const near = perspective.near;
      const progress = flightProgress.get();
      const flyThrough = progress > 1 && progress < 2;
      try {
        phone.visible = false;
        if (flyThrough) {
          perspective.near = 0.001;
          perspective.updateProjectionMatrix();
        }
        gl.render(scene, camera);
      } finally {
        if (flyThrough) {
          perspective.near = near;
          perspective.updateProjectionMatrix();
        }
        phone.visible = phoneVisible;
      }
      return;
    }

    const bullet = scene.getObjectByName("PhoneBullet");
    if (!bullet) {
      gl.render(scene, camera);
      return;
    }

    // Fade the composed phone image, then draw the projectile at full opacity.
    const previousTarget = gl.getRenderTarget();
    const previousAutoClear = gl.autoClear;
    const bulletVisible = bullet.visible;
    try {
      bullet.visible = false;
      gl.autoClear = true;
      gl.setRenderTarget(target);
      gl.render(scene, camera);

      gl.setRenderTarget(previousTarget);
      composite.material.opacity = alpha;
      gl.render(composite.scene, composite.camera);

      phone.visible = false;
      bullet.visible = bulletVisible;
      gl.autoClear = false;
      gl.render(scene, camera);
    } finally {
      gl.setRenderTarget(previousTarget);
      gl.autoClear = previousAutoClear;
      phone.visible = phoneVisible;
      bullet.visible = bulletVisible;
    }
  }, 1);

  return null;
}

export function PhoneCanvas({
  phoneOpacity,
  ...sequence
}: PhoneSequenceProps & { phoneOpacity: MotionValue<number> }) {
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
      <motion.div
        aria-hidden
        className="phone-ambient-glow pointer-events-none absolute inset-0 xl:-inset-x-[12%]"
        style={{ opacity: phoneOpacity }}
      />
      {viewport && (
        <div
          className="absolute top-1/2 h-[max(100%,86dvh)] -translate-y-1/2"
          style={{ left: -viewport.left, width: viewport.width }}
        >
          <Canvas
            frameloop="demand"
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
              <PhoneFadePass opacity={phoneOpacity} flightProgress={sequence.activeFlight} />
            </Suspense>
          </Canvas>
        </div>
      )}
    </div>
  );
}
