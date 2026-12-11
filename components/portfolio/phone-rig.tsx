"use client";

import { useFrame, useLoader, useThree } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { type Group, MathUtils, type Mesh, type PerspectiveCamera } from "three";
import {
  createPhoneFraming,
  getPhoneCameraDistance,
  getPhoneTurnProgress,
  PHONE_BACK_YAW,
  PHONE_Y_CENTER,
  setPhonePose,
  type PhoneSubjectFrame,
  type PhoneViewport,
} from "./phone-framing";
import { usePhoneModelLoader } from "./phone-model-loader";
import { PhoneCharacter } from "./phone-oob-character";
import { PHONE_LIGHT_LAYERS } from "./phone-screen-materials";

const PHONE_URL = "/models/phone.glb?v=b28669a71576";

export type PhoneSequenceProps = {
  progress: MotionValue<number>;
  onSceneReady: () => void;
};

type PhoneRigProps =
  | (PhoneSequenceProps & { viewport: PhoneViewport })
  | { yaw: number };

export function PhoneRig(props: PhoneRigProps) {
  const spin = useRef<Group>(null);
  const loader = usePhoneModelLoader();
  const { scene } = useLoader(loader, PHONE_URL);
  const { cloned, screen } = useMemo(() => {
    const cloned = scene.clone(true);
    const screen = cloned.getObjectByName("screen") as Mesh | undefined;
    return { cloned, screen };
  }, [scene]);
  const progress = "progress" in props ? props.progress : undefined;
  const sceneReady = useRef(false);
  const subjectFrameRef = useRef<PhoneSubjectFrame[]>([]);
  const emergence = useRef(progress ? 0 : 1);
  const invalidate = useThree((state) => state.invalidate);
  const frameCamera = useMemo(() => progress ? createPhoneFraming(cloned) : null, [cloned, progress]);

  useEffect(() => {
    if (!progress) return;

    let previousTurn = getPhoneTurnProgress(progress.get());
    return progress.on("change", (value) => {
      const turn = getPhoneTurnProgress(value);
      if (turn === previousTurn) return;
      previousTurn = turn;
      invalidate();
    });
  }, [progress, invalidate]);

  useFrame(({ camera }) => {
    const root = spin.current;
    if (!("progress" in props) || !root) return;
    emergence.current = setPhonePose(root, getPhoneTurnProgress(props.progress.get()));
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
      getPhoneTurnProgress(props.progress.get()),
      subjectFrameRef.current,
    );
    if (!sceneReady.current && subjectFrameRef.current.length > 0) {
      sceneReady.current = true;
      props.onSceneReady();
    }
  }, -0.375);

  return (
    <group
      ref={spin}
      name="PhoneSpin"
      rotation-y={"yaw" in props ? props.yaw : MathUtils.degToRad(PHONE_BACK_YAW)}
    >
      <group position={[0, PHONE_Y_CENTER, 0]}>
        <primitive object={cloned} />
        {screen?.isMesh && (
          <Suspense fallback={null}>
            <PhoneCharacter phone={cloned} screen={screen} emergence={emergence} subjectFrameRef={subjectFrameRef} />
          </Suspense>
        )}
      </group>
    </group>
  );
}

const lightLayers = { "layers-mask": PHONE_LIGHT_LAYERS };

export function PhoneLights({ dark = false, preview = false }: { dark?: boolean; preview?: boolean }) {
  return (
    <>
      <ambientLight {...lightLayers} intensity={dark ? 0.92 : 0.75} />
      <directionalLight {...lightLayers} position={[2.5, 3.5, 2.2]} intensity={1.7} />
      <directionalLight
        {...lightLayers}
        position={[-2.2, 1.2, -1.4]}
        intensity={dark ? 1.05 : 0.55}
        color="#a4d3ff"
      />
      <directionalLight {...lightLayers} position={[1.4, -1.7, 2.8]} intensity={dark ? 1.45 : 1.8} />
      {dark && (
        <directionalLight
          {...lightLayers}
          name="PhoneDarkFill"
          position={[-2.4, 0.7, 2.6]}
          intensity={0.85}
          color="#dbe8ff"
        />
      )}
      {preview && <directionalLight {...lightLayers} position={[-3, 2, -4]} intensity={1.5} />}
    </>
  );
}
