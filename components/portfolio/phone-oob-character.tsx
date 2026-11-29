"use client";

import { useLoader } from "@react-three/fiber";
import { MathUtils, type LoadingManager } from "three";
import { GLTFLoader } from "three-stdlib";
import { PhoneOob, type PhoneDisplayProps, type PhoneOobFit } from "./phone-oob";

const SOURCE = "/models/cs2_model.glb";
const PROP_SOURCE = "/models/weapon_hand_r_32.glb";
const POSE = "tools_preview_characters/models/ctm_sas/ctm_sas_variantf.vm.001";

const fit: PhoneOobFit = {
  waistBone: "pelvis_82",
  rotation: [MathUtils.degToRad(29), 0, 0],
  torsoToScreenHeight: 0.4,
  waistAtScreenHeight: 0.565,
  waistDepthToScreenWidth: 0.32,
};

class StaticCharacterLoader extends GLTFLoader {
  constructor(manager?: LoadingManager) {
    super(manager);
    this.register(({ json }) => ({
      name: "phone-static-character",
      beforeRoot() {
        const pose = (json.animations as { name?: string }[]).find(
          ({ name }) => name === POSE,
        );
        if (!pose) throw new Error(`Character pose "${POSE}" is missing.`);
        json.animations = [pose];
        return null;
      },
    }));
  }
}

export function PhoneCharacter(props: PhoneDisplayProps) {
  const { scene, animations } = useLoader(StaticCharacterLoader, SOURCE);
  const { scene: prop } = useLoader(GLTFLoader, PROP_SOURCE);
  return <PhoneOob {...props} subject={scene} prop={prop} pose={animations[0]} fit={fit} />;
}
