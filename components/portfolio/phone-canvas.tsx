"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useFBO, useGLTF } from "@react-three/drei";
import { motion, type MotionValue } from "framer-motion";
import { useTheme } from "next-themes";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  type Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  type Object3D,
  OrthographicCamera,
  type PerspectiveCamera,
  PlaneGeometry,
  Scene,
} from "three";
import { KTX2Loader } from "three-stdlib";
import { PhoneBullet, MUZZLE_CLEAR_PROGRESS } from "./phone-bullet";
import { PhoneCharacter } from "./phone-oob-character";

const PHONE_URL = "/models/phone.glb";
const BASIS_PATH = "/basis/";
/** tevy model pivots at the bottom; lift so the body sits on origin. */
const PHONE_Y_CENTER = -0.075;
const BACK_YAW = 180;
const FRONT_YAW = 360;
const END_YAW = BACK_YAW + 228;
const MIN_CAMERA_DISTANCE = 0.4;
const HORIZONTAL_CAMERA_DISTANCE = 0.36;
const PHONE_SHOWCASE_SCALE = 1.12;

function usePhoneLoader() {
  const { gl } = useThree();
  const ktx2 = useMemo(() => {
    const loader = new KTX2Loader();
    loader.setTranscoderPath(BASIS_PATH);
    loader.detectSupport(gl);
    return loader;
  }, [gl]);

  return useGLTF(PHONE_URL, true, true, (loader) => {
    loader.setKTX2Loader(ktx2);
  });
}

type PhoneViewport = { left: number; anchorWidth: number; width: number };

type PhoneSequenceProps = {
  progress: MotionValue<number>;
  flightProgress: MotionValue<number>;
  activeFlight: MotionValue<number>;
  endReached: MotionValue<boolean>;
  phoneOpacity: MotionValue<number>;
  onSceneReady: () => void;
};

type PhoneRigProps =
  | (PhoneSequenceProps & { viewport: PhoneViewport })
  | { yaw: number };

export function PhoneRig(props: PhoneRigProps) {
  const spin = useRef<Group>(null);
  const { scene } = usePhoneLoader();
  const cloned = useMemo(() => scene.clone(true), [scene]);
  const screen = cloned.getObjectByName("screen") as Mesh | undefined;
  const progress = "progress" in props ? props.progress : undefined;
  const flightProgress = "flightProgress" in props ? props.flightProgress : undefined;
  const muzzle = useRef<Object3D | null>(null);
  const sceneReady = useRef(false);
  const emergence = useRef(progress ? 0 : 1);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const stopTurn = progress?.on("change", () => invalidate());
    const stopFlight = flightProgress?.on("change", () => invalidate());
    return () => {
      stopTurn?.();
      stopFlight?.();
    };
  }, [flightProgress, progress, invalidate]);

  useFrame(({ camera, size }) => {
    const root = spin.current;
    if (!("progress" in props) || !root) return;

    const p = MathUtils.clamp(props.progress.get(), 0, 1);
    const yaw = MathUtils.lerp(BACK_YAW, END_YAW, p);
    emergence.current = MathUtils.smoothstep(yaw, FRONT_YAW, END_YAW);

    // Preserve the eased tilt and scale throughout the turn.
    const sweep = MathUtils.smoothstep(p, 0, 0.4);
    const drift = MathUtils.smoothstep(p, 0.14, 1);

    // Lean the top of the phone left on the mirrored canvas as the prop emerges.
    const roll = -32 + 49 * MathUtils.smoothstep(p, 0, 0.43) - 9 * drift - 15 * emergence.current;
    const pitch = 24 - 34 * sweep + 15 * drift;

    // The wide canvas follows the viewport. Keep the optical center on the
    // phone's layout slot after the horizontal mirror.
    const perspective = camera as PerspectiveCamera;
    const { left, anchorWidth } = props.viewport;
    const offsetX = left + anchorWidth / 2 - size.width / 2;
    const view = perspective.view;
    if (
      !view ||
      view.offsetX !== offsetX ||
      view.width !== size.width ||
      view.height !== size.height
    ) {
      perspective.setViewOffset(
        size.width,
        size.height,
        offsetX,
        0,
        size.width,
        size.height,
      );
    }
    camera.position.z = Math.max(
      MIN_CAMERA_DISTANCE,
      (HORIZONTAL_CAMERA_DISTANCE * size.height) / anchorWidth,
    );
    root.rotation.set(
      MathUtils.degToRad(pitch),
      MathUtils.degToRad(yaw),
      MathUtils.degToRad(roll),
      "ZXY",
    );
    root.scale.setScalar(PHONE_SHOWCASE_SCALE * (0.85 + 0.18 * sweep - 0.02 * drift));
  }, -1); // Apply scroll transforms before rendering the character and glass.

  useFrame(() => {
    const phone = spin.current;
    if (!("progress" in props) || !phone) return;
    // The posed subject can be replaced while this rig stays mounted.
    let ancestor = muzzle.current;
    while (ancestor && ancestor !== phone) ancestor = ancestor.parent;
    if (ancestor !== phone) {
      muzzle.current = phone.getObjectByName("PhoneMuzzle") ?? null;
    }
    if (!sceneReady.current && muzzle.current && phone.parent?.getObjectByName("PhoneBulletModel")) {
      sceneReady.current = true;
      props.onSceneReady();
    }
    const flightProgress = MathUtils.clamp(props.flightProgress.get(), 0, 2);
    const ready = sceneReady.current && muzzle.current !== null && props.progress.get() >= 1 && flightProgress > 0;
    // Reserve more scroll for the departure, with no playback at a fixed scroll position.
    const departure = MathUtils.smoothstep(flightProgress, MUZZLE_CLEAR_PROGRESS, 0.28);
    props.endReached.set(ready);
    props.activeFlight.set(ready ? MathUtils.lerp(flightProgress * 0.5, flightProgress, departure) : 0);
  }, -0.25);

  return (
    <group rotation={[0, 0, 0]}>
      <group
        ref={spin}
        name="PhoneSpin"
        rotation-y={"yaw" in props ? props.yaw : MathUtils.degToRad(BACK_YAW)}
      >
        <group position={[0, PHONE_Y_CENTER, 0]}>
          <primitive object={cloned} />
          {screen?.isMesh && (
            <Suspense fallback={null}>
              <PhoneCharacter
                phone={cloned}
                screen={screen}
                emergence={emergence}
              />
            </Suspense>
          )}
        </group>
      </group>
      {"progress" in props && (
        <PhoneBullet
          endReached={props.endReached}
          flightProgress={props.activeFlight}
          muzzle={muzzle}
        />
      )}
    </group>
  );
}

export function PhoneLights({ dark = false }: { dark?: boolean }) {
  return (
    <>
      <ambientLight intensity={dark ? 0.92 : 0.75} />
      <directionalLight position={[2.5, 3.5, 2.2]} intensity={1.7} />
      <directionalLight
        position={[-2.2, 1.2, -1.4]}
        intensity={dark ? 1.05 : 0.55}
        color="#d4af37"
      />
      <directionalLight position={[0, -1.5, 2]} intensity={0.35} />
      {dark && (
        <directionalLight
          name="PhoneDarkFill"
          position={[-2.4, 0.7, 2.6]}
          intensity={0.85}
          color="#dbe8ff"
        />
      )}
    </>
  );
}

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

export function PhoneCanvas(props: PhoneSequenceProps) {
  const { resolvedTheme } = useTheme();
  const anchor = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState<PhoneViewport>();

  useEffect(() => {
    const element = anchor.current;
    if (!element) return;
    const resize = new ResizeObserver(() => {
      const rect = element.getBoundingClientRect();
      const width = document.documentElement.clientWidth;
      if (!rect.width || !width) return;
      setViewport((previous) =>
        previous?.left === rect.left &&
        previous.anchorWidth === rect.width &&
        previous.width === width
          ? previous
          : { left: rect.left, anchorWidth: rect.width, width },
      );
    });
    resize.observe(element);
    resize.observe(document.documentElement);
    return () => resize.disconnect();
  }, []);

  return (
    <div
      ref={anchor}
      className="relative h-[28rem] max-h-full w-[20rem] max-w-full sm:h-[32rem] sm:w-[24rem]"
    >
      <motion.div
        aria-hidden
        className="phone-ambient-glow pointer-events-none absolute inset-0 xl:-inset-x-[12%]"
        style={{ opacity: props.phoneOpacity }}
      />
      {viewport && (
        <div
          className="absolute inset-y-0"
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
              position: [0, 0, MIN_CAMERA_DISTANCE],
              fov: 32,
              near: 0.01,
              far: 4,
            }}
            style={{ background: "transparent", transform: "scaleX(-1)", pointerEvents: "none" }}
          >
            <Suspense fallback={null}>
              <PhoneLights dark={resolvedTheme === "dark"} />
              <PhoneRig {...props} viewport={viewport} />
              <PhoneFadePass opacity={props.phoneOpacity} flightProgress={props.activeFlight} />
            </Suspense>
          </Canvas>
        </div>
      )}
    </div>
  );
}
