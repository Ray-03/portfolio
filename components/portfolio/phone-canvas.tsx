"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useFBO, useGLTF } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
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
import { PhoneBullet } from "./phone-bullet";
import { PhoneCharacter } from "./phone-oob-character";

const PHONE_URL = "/models/phone.glb";
const BASIS_PATH = "/basis/";
/** tevy model pivots at the bottom; lift so the body sits on origin. */
const PHONE_Y_CENTER = -0.075;
const BACK_YAW = 180;
const FRONT_YAW = 360;
const END_YAW = BACK_YAW + 220;
const MIN_CAMERA_DISTANCE = 0.4;
const HORIZONTAL_CAMERA_DISTANCE = 0.46;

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
  endReached: MotionValue<boolean>;
  phoneOpacity: MotionValue<number>;
  reducedMotion: boolean;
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
  const displayedTurn = useRef<number | null>(null);
  const muzzle = useRef<Object3D | null>(null);
  const emergence = useRef(progress ? 0 : 1);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(
    () => progress?.on("change", () => invalidate()),
    [progress, invalidate],
  );

  useFrame(({ camera, size }, delta) => {
    const root = spin.current;
    if (!("progress" in props) || !root) return;

    // The same damped scroll value controls both yaw and character depth.
    const target = MathUtils.clamp(props.progress.get(), 0, 1);
    const previous = displayedTurn.current ?? target;
    const next = MathUtils.damp(previous, target, 18, Math.min(delta, 1 / 15));
    const p = Math.abs(next - target) < 0.0001 ? target : next;
    displayedTurn.current = p;
    if (p !== target) invalidate();

    // Keep yaw proportional to scroll all the way to the end of Skills.
    const yaw = MathUtils.lerp(BACK_YAW, END_YAW, p);
    emergence.current = MathUtils.smoothstep(yaw, FRONT_YAW, END_YAW);

    // Preserve the eased tilt and scale throughout the turn.
    const sweep = MathUtils.smoothstep(p, 0, 0.4);
    const drift = MathUtils.smoothstep(p, 0.14, 1);

    // The diagonal tilt rolls past upright, then relaxes as the turn slows.
    const roll = -32 + 49 * MathUtils.smoothstep(p, 0, 0.43) - 9 * drift;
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
    root.position.y = -0.018 + 0.025 * sweep - 0.007 * drift;
    root.scale.setScalar(0.85 + 0.18 * sweep - 0.02 * drift);
    root.visible = props.phoneOpacity.get() > 0;
  }, -1); // Apply scroll transforms before rendering the character and glass.

  useFrame(() => {
    if (!("progress" in props)) return;
    if (!muzzle.current) {
      muzzle.current = spin.current?.getObjectByName("PhoneMuzzle") ?? null;
      if (muzzle.current) props.onSceneReady();
    }
    props.endReached.set(
      props.progress.get() >= 1 &&
        muzzle.current !== null &&
        displayedTurn.current === 1,
    );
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
          flightProgress={props.flightProgress}
          muzzle={muzzle}
          reducedMotion={props.reducedMotion}
        />
      )}
    </group>
  );
}

export function PhoneLights() {
  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[2.5, 3.5, 2.2]} intensity={1.7} />
      <directionalLight
        position={[-2.2, 1.2, -1.4]}
        intensity={0.55}
        color="#d4af37"
      />
      <directionalLight position={[0, -1.5, 2]} intensity={0.35} />
    </>
  );
}

function PhoneFadePass({ opacity }: { opacity: MotionValue<number> }) {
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
    if (alpha <= 0 || alpha >= 1) {
      gl.render(scene, camera);
      return;
    }
    const phone = scene.getObjectByName("PhoneSpin");
    const bullet = scene.getObjectByName("PhoneBullet");
    if (!phone || !bullet) {
      gl.render(scene, camera);
      return;
    }

    // Fade the composed phone image, then draw the projectile at full opacity.
    const previousTarget = gl.getRenderTarget();
    const previousAutoClear = gl.autoClear;
    const phoneVisible = phone.visible;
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
      role="img"
      aria-label="3D phone with a SAS agent emerging from its screen"
    >
      {viewport && (
        <div
          className="absolute inset-y-0"
          style={{ left: -viewport.left, width: viewport.width }}
        >
          <Canvas
            frameloop="demand"
            dpr={[1, 1.5]}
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
            style={{ background: "transparent", transform: "scaleX(-1)" }}
          >
            <Suspense fallback={null}>
              <PhoneLights />
              <PhoneRig {...props} viewport={viewport} />
              <PhoneFadePass opacity={props.phoneOpacity} />
            </Suspense>
          </Canvas>
        </div>
      )}
    </div>
  );
}
