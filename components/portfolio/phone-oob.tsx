"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useFBO } from "@react-three/drei";
import { type RefObject, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import {
  type AnimationClip,
  AnimationMixer,
  Box3,
  Color,
  Float32BufferAttribute,
  Group,
  type Light,
  type Material,
  Matrix4,
  type Mesh,
  MeshBasicMaterial,
  type Object3D,
  PerspectiveCamera,
  Plane,
  type SkinnedMesh,
  type Skeleton,
  SRGBColorSpace,
  type Texture,
  TextureLoader,
  Vector3,
} from "three";
import { SkeletonUtils } from "three-stdlib";
import { loadPhoneScreenMap, MAP_SKY } from "./phone-screen-map";

const SCREEN_LAYER = 1;
const SCREEN_TEXTURE_WIDTH = 320;
const SCREEN_BACKGROUND = new Color("#272126");
const SCREEN_WALLPAPER_URL = "/phone-corridor.webp";

function mountScreenTexture(
  screen: Mesh,
  screenToParent: Matrix4,
  bounds: Box3,
  size: Vector3,
  texture: Texture,
) {
  const { geometry: originalGeometry, material: originalMaterial } = screen;
  const geometry = originalGeometry.clone();
  const positions = geometry.getAttribute("position");
  const uv = new Float32BufferAttribute(new Float32Array(positions.count * 2), 2);
  const point = new Vector3();
  for (let i = 0; i < positions.count; i++) {
    point.fromBufferAttribute(positions, i).applyMatrix4(screenToParent);
    uv.setXY(i, (point.x - bounds.min.x) / size.x, (point.y - bounds.min.y) / size.y);
  }
  geometry.setAttribute("uv", uv);

  const material = new MeshBasicMaterial({ map: texture });
  screen.geometry = geometry;
  screen.material = material;
  return () => {
    screen.geometry = originalGeometry;
    screen.material = originalMaterial;
    geometry.dispose();
    material.dispose();
  };
}

export type PhoneDisplayProps = {
  phone: Group;
  screen: Mesh;
  emergence: RefObject<number>;
};

export type PhoneOobFit = {
  waistBone: string;
  rotation: [number, number, number];
  torsoToScreenHeight: number;
  waistAtScreenHeight: number;
  waistDepthToScreenWidth: number;
  footBones: readonly [string, string];
  adjustPose: (character: Object3D) => void;
};

function attachProp(character: Object3D, source: Object3D) {
  const prop = SkeletonUtils.clone(source);
  const hand = character.getObjectByName("weapon_hand_r_32");
  const grip = prop.getObjectByName("weapon_hand_r_4");
  if (!hand || !grip) throw new Error("Missing right-hand prop attachment node.");

  // Put the prop's authored grip at the origin of the character's hand socket.
  grip.updateWorldMatrix(true, false);
  const mount = new Group();
  mount.name = "PhoneWeaponProp";
  const toGrip = grip.matrixWorld.clone().invert();
  const right = new Vector3(1, 0, 0).transformDirection(toGrip);
  // Match the prop's upright and forward axes to the posed hand socket.
  mount.applyMatrix4(new Matrix4().makeRotationAxis(right, Math.PI).multiply(toGrip));

  // Centre of the barrel opening, measured in this asset's grip space.
  const muzzle = new Group();
  muzzle.name = "PhoneMuzzle";
  muzzle.position.set(4.54, 40.765, 0);
  grip.add(muzzle);
  mount.add(prop);
  hand.add(mount);
}

export function PhoneOob({
  phone,
  screen,
  emergence,
  subject,
  prop,
  pose,
  fit,
}: PhoneDisplayProps & { subject: Object3D; prop: Object3D; pose: AnimationClip; fit: PhoneOobFit }) {
  const roomRef = useRef<Group>(null);
  const { model, groundContacts, retraction, screenToParent, screenBounds, screenSize, localPlane, worldPlane } = useMemo(() => {
    // Measure the flat display in the coordinate system shared by both models.
    screen.updateWorldMatrix(true, false);
    const screenToParent = phone.matrixWorld.clone().invert();
    screenToParent.multiply(screen.matrixWorld).premultiply(phone.matrix);
    const screenBounds = new Box3();
    const vertex = new Vector3();
    const positions = screen.geometry.getAttribute("position");
    for (let i = 0; i < positions.count; i++) {
      vertex.fromBufferAttribute(positions, i).applyMatrix4(screenToParent);
      screenBounds.expandByPoint(vertex);
    }
    const screenSize = screenBounds.getSize(new Vector3());

    const character = SkeletonUtils.clone(subject);
    const mixer = new AnimationMixer(character);
    mixer.clipAction(pose).play();
    mixer.update(0);

    const fitted = new Group();
    fitted.rotation.set(...fit.rotation);
    fitted.add(character);
    fitted.updateMatrixWorld(true);
    fit.adjustPose(character);
    fitted.updateMatrixWorld(true);

    const waist = character.getObjectByName(fit.waistBone);
    if (!waist) {
      throw new Error(`Character waist node "${fit.waistBone}" is missing.`);
    }
    const anchor = waist.getWorldPosition(new Vector3());
    const characterBounds = new Box3().setFromObject(fitted, true);
    const torsoHeight = characterBounds.max.y - anchor.y;
    anchor.x = (characterBounds.min.x + characterBounds.max.x) / 2;
    const scale = (screenSize.y * fit.torsoToScreenHeight) / torsoHeight;
    fitted.scale.setScalar(scale);
    fitted.position.set(
      (screenBounds.min.x + screenBounds.max.x) / 2,
      screenBounds.min.y + screenSize.y * fit.waistAtScreenHeight,
      -screenSize.x * fit.waistDepthToScreenWidth,
    );
    fitted.position.addScaledVector(anchor, -scale);
    fitted.updateMatrixWorld(true);

    const [leftFoot, rightFoot] = fit.footBones.map((name) => character.getObjectByName(name));
    if (!leftFoot || !rightFoot) throw new Error("Character foot anchors are missing.");
    const floorY = characterBounds.min.y * scale + fitted.position.y;
    const groundContacts = [
      leftFoot.getWorldPosition(new Vector3()).setY(floorY),
      rightFoot.getWorldPosition(new Vector3()).setY(floorY),
    ] as const;

    attachProp(character, prop);
    const model = new Group();
    model.name = "PhoneOobSubject";
    model.add(fitted);
    model.updateMatrixWorld(true);
    const retraction = Math.max(0, new Box3().setFromObject(model, true).max.z) + 0.0005;

    // The physical screen faces +Z. Clipping at its surface and keeping depth
    // testing lets the opaque display and case hide the volume from behind.
    const localPlane = new Plane(new Vector3(0, 0, 1), -screenBounds.max.z);
    return { model, groundContacts, retraction, screenToParent, screenBounds, screenSize, localPlane, worldPlane: localPlane.clone() };
  }, [fit, phone, pose, prop, screen, subject]);

  const screenTexture = useFBO(
    SCREEN_TEXTURE_WIDTH,
    Math.round((SCREEN_TEXTURE_WIDTH * screenSize.y) / screenSize.x),
  );
  const screenCameraRef = useRef<PerspectiveCamera>(null);
  const mapRef = useRef<Group>(null);
  const wallpaperRef = useRef<Texture>(null);
  const invalidate = useThree((state) => state.invalidate);
  const { localEye, parentPosition, parentScale } = useMemo(() => ({
    localEye: new Vector3(),
    parentPosition: new Vector3(),
    parentScale: new Vector3(),
  }), []);

  useEffect(() => {
    let active = true;
    const wallpaper = new TextureLoader().load(SCREEN_WALLPAPER_URL, (texture) => {
      if (!active) return;
      texture.colorSpace = SRGBColorSpace;
      wallpaperRef.current = texture;
      invalidate();
    });

    return () => {
      active = false;
      wallpaperRef.current = null;
      wallpaper.dispose();
    };
  }, [invalidate]);

  useEffect(() => {
    const room = roomRef.current;
    if (!room) return;
    let active = true;
    void loadPhoneScreenMap(groundContacts, screenSize.x, SCREEN_LAYER).then((map) => {
      if (!active || !map) return;
      room.add(map);
      mapRef.current = map;
      invalidate();
    });

    return () => {
      active = false;
      mapRef.current?.removeFromParent();
      mapRef.current = null;
    };
  }, [groundContacts, invalidate, screenSize.x]);

  useLayoutEffect(() => {
    const screenCamera = new PerspectiveCamera();
    screenCamera.layers.set(SCREEN_LAYER);
    screenCameraRef.current = screenCamera;
    const restoreScreen = mountScreenTexture(
      screen, screenToParent, screenBounds, screenSize, screenTexture.texture,
    );
    return () => {
      screenCameraRef.current = null;
      restoreScreen();
    };
  }, [screen, screenBounds, screenSize, screenTexture, screenToParent]);

  useLayoutEffect(() => {
    const originals = new Map<Mesh, Mesh["material"]>();
    const replacements = new Map<Material, Material>();
    const skeletons = new Set<Skeleton>();

    function withClipping(source: Material) {
      const existing = replacements.get(source);
      if (existing) return existing;
      const material = source.clone();
      material.clippingPlanes = [worldPlane];
      replacements.set(source, material);
      return material;
    }

    model.traverse((object) => {
      const mesh = object as Mesh;
      if (!mesh.isMesh) return;
      mesh.layers.enable(SCREEN_LAYER);
      const { material } = mesh;
      originals.set(mesh, material);
      mesh.material = Array.isArray(material)
        ? material.map(withClipping)
        : withClipping(material);
      const skinned = mesh as SkinnedMesh;
      if (skinned.isSkinnedMesh) skeletons.add(skinned.skeleton);
    });

    return () => {
      for (const [mesh, material] of originals) {
        mesh.layers.disable(SCREEN_LAYER);
        mesh.material = material;
      }
      for (const material of replacements.values()) material.dispose();
      for (const skeleton of skeletons) skeleton.dispose();
    };
  }, [model, worldPlane]);

  useFrame(({ camera, gl, scene }) => {
    const room = roomRef.current;
    const parent = room?.parent;
    const screenCamera = screenCameraRef.current;
    if (!room || !parent || !screenCamera) return;

    // Move the courtyard and the posed character together through the glass.
    room.position.z = screenBounds.max.z - (1 - emergence.current) * retraction;

    parent.updateWorldMatrix(true, false);
    worldPlane.copy(localPlane).applyMatrix4(parent.matrixWorld);

    // Project the view behind the glass onto the screen. Its four edges form
    // an off-axis frustum so the 2D image meets the 3D geometry at the glass.
    camera.getWorldPosition(screenCamera.position);
    parent.worldToLocal(localEye.copy(screenCamera.position));
    parent.matrixWorld.decompose(parentPosition, screenCamera.quaternion, parentScale);
    const near = (localEye.z - screenBounds.max.z) * parentScale.z;
    if (near <= 0.0001) return;
    screenCamera.near = near;
    screenCamera.far = near + 4;
    screenCamera.projectionMatrix.makePerspective(
      (screenBounds.min.x - localEye.x) * parentScale.x,
      (screenBounds.max.x - localEye.x) * parentScale.x,
      (screenBounds.max.y - localEye.y) * parentScale.y,
      (screenBounds.min.y - localEye.y) * parentScale.y,
      near,
      screenCamera.far,
    );
    screenCamera.projectionMatrixInverse.copy(screenCamera.projectionMatrix).invert();

    const lights: Light[] = [];
    scene.traverseVisible((object) => {
      const light = object as Light;
      if (light.isLight && !light.layers.isEnabled(SCREEN_LAYER)) {
        light.layers.enable(SCREEN_LAYER);
        lights.push(light);
      }
    });
    const target = gl.getRenderTarget();
    const background = scene.background;
    try {
      scene.background = mapRef.current ? MAP_SKY : wallpaperRef.current ?? SCREEN_BACKGROUND;
      worldPlane.negate();
      gl.setRenderTarget(screenTexture);
      gl.render(scene, screenCamera);
    } finally {
      gl.setRenderTarget(target);
      worldPlane.negate();
      scene.background = background;
      for (const light of lights) light.layers.disable(SCREEN_LAYER);
    }
  }, -0.5);

  return (
    <group ref={roomRef} name="PhoneScreenRoom">
      <primitive object={model} />
    </group>
  );
}
