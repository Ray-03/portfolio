"use client";

import { useFrame, useLoader, useThree } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { type Group, MathUtils, type Mesh, type Object3D, type PerspectiveCamera } from "three";
import { PhoneBullet, MUZZLE_CLEAR_PROGRESS } from "./phone-bullet";
import {
  createPhoneFraming,
  getPhoneCameraDistance,
  PHONE_BACK_YAW,
  PHONE_Y_CENTER,
  setPhonePose,
  type PhoneViewport,
} from "./phone-framing";
import { usePhoneModelLoader } from "./phone-model-loader";
import { PhoneCharacter } from "./phone-oob-character";

const PHONE_URL = "/models/phone.glb";

export type PhoneSequenceProps = {
  progress: MotionValue<number>;
  flightProgress: MotionValue<number>;
  activeFlight: MotionValue<number>;
  endReached: MotionValue<boolean>;
  onSceneReady: () => void;
};

type PhoneRigProps =
  | (PhoneSequenceProps & { viewport: PhoneViewport })
  | { yaw: number };

export function PhoneRig(props: PhoneRigProps) {
  const spin = useRef<Group>(null);
  const loader = usePhoneModelLoader();
  const { scene } = useLoader(loader, PHONE_URL);
  const cloned = useMemo(() => scene.clone(true), [scene]);
  const screen = cloned.getObjectByName("screen") as Mesh | undefined;
  const progress = "progress" in props ? props.progress : undefined;
  const flightProgress = "flightProgress" in props ? props.flightProgress : undefined;
  const muzzle = useRef<Object3D | null>(null);
  const sceneReady = useRef(false);
  const emergence = useRef(progress ? 0 : 1);
  const invalidate = useThree((state) => state.invalidate);
  const frameCamera = useMemo(() => progress ? createPhoneFraming(cloned, screen) : null, [cloned, progress, screen]);

  useEffect(() => {
    const stopTurn = progress?.on("change", () => invalidate());
    const stopFlight = flightProgress?.on("change", () => invalidate());
    return () => {
      stopTurn?.();
      stopFlight?.();
    };
  }, [flightProgress, progress, invalidate]);

  useFrame(({ camera }) => {
    const root = spin.current;
    if (!("progress" in props) || !root) return;
    emergence.current = setPhonePose(root, MathUtils.clamp(props.progress.get(), 0, 1));
    camera.position.z = getPhoneCameraDistance(props.viewport);
  }, -1); // Update the rig before placing the character and rendering the glass.

  useFrame(({ camera, size }) => {
    const root = spin.current;
    if (!("progress" in props) || !root || !frameCamera || !size.height) return;
    frameCamera(
      camera as PerspectiveCamera,
      size,
      props.viewport,
      root,
      MathUtils.clamp(props.progress.get(), 0, 1),
      muzzle.current,
      emergence.current > 0,
    );
  }, -0.375); // Use the settled display pose before projecting the cartridge.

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
        rotation-y={"yaw" in props ? props.yaw : MathUtils.degToRad(PHONE_BACK_YAW)}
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
