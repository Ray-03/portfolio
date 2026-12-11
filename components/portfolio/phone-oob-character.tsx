"use client";

import { useEffect, useState } from "react";
import { MathUtils, type Group } from "three";
import type { GLTFLoader } from "three-stdlib";
import { usePhoneModelLoader } from "./phone-model-loader";
import type { PhoneOobFit } from "./phone-display-fit";
import { PhoneOob, type PhoneDisplayProps } from "./phone-oob";
import type { PhoneSceneBackdrop } from "./phone-screen-pass";

const SOURCE = "/models/spiderman-opt-low.glb?v=92c39150c2e3";
let characterRequest: Promise<Group> | undefined;

function loadCharacter(loader: GLTFLoader) {
  characterRequest ??= loader.loadAsync(SOURCE).then(({ scene }) => scene).catch((error: unknown) => {
    characterRequest = undefined;
    throw error;
  });
  return characterRequest;
}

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

export default function PhoneCharacter(props: PhoneDisplayProps) {
  const loader = usePhoneModelLoader();
  const [subject, setSubject] = useState<Group>();
  const [fitBackdrop, setFitBackdrop] = useState<PhoneSceneBackdrop>();

  useEffect(() => {
    let active = true;
    void loadCharacter(loader).then((scene) => {
      if (active) setSubject(scene);
    }, () => {
      // The phone model remains visible if the character fails to load.
    });
    void import("./phone-empire-backdrop").then(({ loadEmpireBackdrop }) => loadEmpireBackdrop(loader)).then((fitModel) => {
      if (active) setFitBackdrop(() => fitModel);
    }, () => {
      // The screen pass uses its sky gradient if the building fails to load.
    });
    return () => {
      active = false;
    };
  }, [loader]);

  if (!subject) return null;

  return (
    <PhoneOob
      {...props}
      subject={subject}
      fit={fit}
      fitBackdrop={fitBackdrop}
      baseColorGain={1.85}
    />
  );
}
