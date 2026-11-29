"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { type MotionValue, useMotionValue, useMotionValueEvent } from "framer-motion";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { type Group, MathUtils, type Mesh, type Object3D, Vector3 } from "three";
import { KTX2Loader } from "three-stdlib";
import { PhoneCharacter } from "./phone-oob-character";
import { PhoneProofTrail } from "./phone-proof-trail";

const PHONE_URL = "/models/phone.glb";
const BASIS_PATH = "/basis/";
/** tevy model pivots at the bottom; lift so the body sits on origin. */
const PHONE_Y_CENTER = -0.075;
const BACK_YAW = 180;
const FRONT_YAW = 360;
const END_YAW = BACK_YAW + 225;
const MIN_CAMERA_DISTANCE = 0.4;
const HORIZONTAL_CAMERA_DISTANCE = 0.46;
const PHONE_TURN_END = 0.54;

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

type TrailValues = {
  endReached: MotionValue<boolean>;
  muzzleX: MotionValue<number>;
  muzzleY: MotionValue<number>;
};

type PhoneRigProps =
  | ({ progress: MotionValue<number> } & TrailValues)
  | { yaw: number };

export function PhoneRig(props: PhoneRigProps) {
  const spin = useRef<Group>(null);
  const { scene } = usePhoneLoader();
  const cloned = useMemo(() => scene.clone(true), [scene]);
  const screen = cloned.getObjectByName("screen") as Mesh | undefined;
  const progress = "progress" in props ? props.progress : undefined;
  const displayedTurn = useRef<number | null>(null);
  const muzzle = useRef<Object3D | null>(null);
  const projectedTip = useMemo(() => new Vector3(), []);
  const emergence = useRef(progress ? 0 : 1);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(
    () => progress?.on("change", () => invalidate()),
    [progress, invalidate],
  );

  useFrame(({ camera, size }, delta) => {
    const root = spin.current;
    if (!progress || !root) return;

    // The same damped scroll value controls both yaw and character depth.
    const target = MathUtils.clamp(progress.get() / PHONE_TURN_END, 0, 1);
    const previous = displayedTurn.current ?? target;
    const next = MathUtils.damp(previous, target, 18, Math.min(delta, 1 / 15));
    const p = Math.abs(next - target) < 0.0001 ? target : next;
    displayedTurn.current = p;
    if (p !== target) invalidate();

    // Make the first sweep brisk, then spend more of the scroll showing the screen.
    const sweep = MathUtils.smoothstep(p, 0, 0.4);
    const drift = MathUtils.smoothstep(p, 0.14, 1);
    const yaw = MathUtils.lerp(BACK_YAW, END_YAW, 0.8 * sweep + 0.2 * drift);
    emergence.current = MathUtils.smoothstep(yaw, FRONT_YAW, 395);

    // The diagonal tilt rolls past upright, then relaxes as the turn slows.
    const roll = -32 + 49 * MathUtils.smoothstep(p, 0, 0.43) - 9 * drift;
    const pitch = 24 - 34 * sweep + 15 * drift;

    // Keep the phone and the extended prop inside narrow portrait canvases.
    camera.position.z = Math.max(
      MIN_CAMERA_DISTANCE,
      (HORIZONTAL_CAMERA_DISTANCE * size.height) / size.width,
    );
    root.rotation.set(
      MathUtils.degToRad(pitch),
      MathUtils.degToRad(yaw),
      MathUtils.degToRad(roll),
      "ZXY",
    );
    root.position.y = -0.018 + 0.025 * sweep - 0.007 * drift;
    root.scale.setScalar(0.85 + 0.18 * sweep - 0.02 * drift);
  }, -1); // Apply scroll transforms before rendering the character and glass.

  useFrame(({ camera, size }) => {
    if (!("progress" in props)) return;
    const target = props.progress.get();
    // Rearm only after a clear reverse scroll so a tiny bounce cannot fire again.
    if (target < 0.96) props.endReached.set(false);
    if (target < 0.96 || displayedTurn.current !== 1) return;

    muzzle.current ??= spin.current?.getObjectByName("PhoneMuzzle") ?? null;
    if (!muzzle.current) return;
    camera.updateMatrixWorld();
    muzzle.current.getWorldPosition(projectedTip).project(camera);
    // Match the horizontally mirrored canvas in the unmirrored HTML overlay.
    props.muzzleX.set(((1 - projectedTip.x) * size.width) / 2);
    props.muzzleY.set(((1 - projectedTip.y) * size.height) / 2);
    if (target >= 1) props.endReached.set(true);
  });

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

export function PhoneCanvas({
  progress,
  achievements,
}: {
  progress: MotionValue<number>;
  achievements: string[];
}) {
  const endReached = useMotionValue(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const muzzleX = useMotionValue(0);
  const muzzleY = useMotionValue(0);
  useMotionValueEvent(endReached, "change", setShowAchievements);

  return (
    <div
      className="relative h-[28rem] max-h-full w-[20rem] max-w-full sm:h-[32rem] sm:w-[24rem]"
      role="img"
      aria-label="3D phone with a SAS agent emerging from its screen"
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
          <PhoneRig
            progress={progress}
            endReached={endReached}
            muzzleX={muzzleX}
            muzzleY={muzzleY}
          />
        </Suspense>
      </Canvas>
      {showAchievements && (
        <PhoneProofTrail achievements={achievements} muzzleX={muzzleX} muzzleY={muzzleY} />
      )}
    </div>
  );
}
