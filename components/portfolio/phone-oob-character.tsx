"use client";

import { useLoader } from "@react-three/fiber";
import { type LoadingManager, MathUtils, type Object3D, Quaternion, Vector3 } from "three";
import { GLTFLoader } from "three-stdlib";
import { PhoneOob, type PhoneDisplayProps, type PhoneOobFit } from "./phone-oob";

const SOURCE = "/models/cs2_model.glb";
const PROP_SOURCE = "/models/weapon_hand_r_32.glb";
const POSE = "tools_preview_characters/models/ctm_sas/ctm_sas_variantf.vm.001";

function plantBoots(character: Object3D) {
  // Corrections to the authored aiming pose, measured around the phone's X axis.
  const adjustments = [
    ["leg_lower_l_71", 28],
    ["ankle_l_70", -48],
    ["leg_upper_r_81", -19],
    ["leg_lower_r_77", -22],
    ["ankle_r_76", -36],
  ] as const;
  const axis = new Vector3();
  const rotation = new Quaternion();
  for (const [name, angle] of adjustments) {
    const bone = character.getObjectByName(name);
    if (!bone?.parent) throw new Error(`Character leg node "${name}" is missing.`);
    bone.parent.getWorldQuaternion(rotation).invert();
    axis.set(1, 0, 0).applyQuaternion(rotation);
    bone.quaternion.premultiply(rotation.setFromAxisAngle(axis, MathUtils.degToRad(angle)));
  }
}

const fit: PhoneOobFit = {
  waistBone: "pelvis_82",
  rotation: [MathUtils.degToRad(29), 0, 0],
  yaw: MathUtils.degToRad(-17),
  torsoToScreenHeight: 0.4,
  waistAtScreenHeight: 0.531,
  waistDepthToScreenWidth: 0.32,
  // Keep the long prop inside the display opening as it crosses the glass.
  retractedOffsetToScreenWidth: 0.22,
  footBones: ["ball_l_69", "ball_r_75"],
  adjustPose: plantBoots,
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
