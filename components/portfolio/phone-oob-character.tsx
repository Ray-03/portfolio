"use client";

import { useLoader } from "@react-three/fiber";
import { useCallback } from "react";
import { MathUtils } from "three";
import { usePhoneModelLoader } from "./phone-model-loader";
import type { PhoneOobFit } from "./phone-display-fit";
import { PhoneOob, type PhoneDisplayProps } from "./phone-oob";

const SOURCE = "/models/spiderman-opt-low.glb?v=92c39150c2e3";

const fit: PhoneOobFit = {
  // The pose is baked into the meshes. The waist position is in GLB scene space.
  waistPosition: [0, -3, -4.3],
  pitch: 0,
  yaw: MathUtils.degToRad(-19),
  torsoToScreenHeight: 0.41,
  waistAtScreenHeight: 0.43,
  // Break 4th wall: shift further left.
  emergedDepthToScreenWidth: 0.10,
  emergedOffsetToScreenWidth: 0.25,
};

export function PhoneCharacter(props: PhoneDisplayProps) {
  const loader = usePhoneModelLoader();
  const { scene } = useLoader(loader, SOURCE);
  const loadBackdrop = useCallback(
    () => import("./phone-empire-backdrop").then(({ loadEmpireBackdrop }) => loadEmpireBackdrop(loader)),
    [loader],
  );
  return (
    <PhoneOob
      {...props}
      subject={scene}
      fit={fit}
      loadSceneBackdrop={loadBackdrop}
      baseColorGain={1.85}
    />
  );
}
