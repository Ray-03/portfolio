"use client";

import { useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { type RefObject, useEffect, useRef, useState } from "react";
import {
  Box3,
  Group,
  MathUtils,
  type Mesh,
  type MeshStandardMaterial,
  type Object3D,
  type PerspectiveCamera,
  PMREMGenerator,
  Vector3,
  type WebGLRenderTarget,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import type { GLTFLoader } from "three-stdlib";
import { usePhoneModelLoader } from "./phone-model-loader";

const BULLET_URL = "/models/bullet-opt.glb";
const BULLET_LENGTH = 0.008;
const MODEL_FORWARD = new Vector3(0, 1, 0);
export const MUZZLE_CLEAR_PROGRESS = 0.09;

let bulletRequest: Promise<Group | null> | undefined;

function loadBullet(loader: GLTFLoader) {
  // Allow the phone to load independently of the cartridge.
  bulletRequest ??= loader.loadAsync(BULLET_URL).then(
    ({ scene }) => scene,
    () => null,
  );
  return bulletRequest;
}

export function PhoneBullet({
  endReached,
  flightProgress,
  muzzle,
}: {
  endReached: MotionValue<boolean>;
  flightProgress: MotionValue<number>;
  muzzle: RefObject<Object3D | null>;
}) {
  const projectile = useRef<Group>(null);
  const [model, setModel] = useState<Group | null>(null);
  const gl = useThree((state) => state.gl);
  const loader = usePhoneModelLoader();
  const flight = useRef({
    origin: new Vector3(),
    direction: new Vector3(),
    startInFrame: new Vector3(),
    trackedPosition: new Vector3(),
    point: new Vector3(),
  });

  useEffect(() => {
    let active = true;
    let reflections: WebGLRenderTarget | undefined;
    const materials: MeshStandardMaterial[] = [];

    void loadBullet(loader).then((asset) => {
      if (!active || !asset) return;

      const studio = new RoomEnvironment();
      const generator = new PMREMGenerator(gl);
      try {
        reflections = generator.fromScene(studio, 0.04, 0.1, 100, { size: 128 });
      } finally {
        generator.dispose();
        studio.dispose();
      }

      const clone = asset.clone(true);
      const bounds = new Box3().setFromObject(clone);
      clone.position.sub(bounds.getCenter(new Vector3()));
      const fitted = new Group();
      fitted.name = "PhoneBulletModel";
      fitted.scale.setScalar(BULLET_LENGTH / (bounds.max.y - bounds.min.y));
      fitted.add(clone);

      // Apply the studio reflections only to this instance of the original materials.
      const environment = reflections.texture;
      clone.traverse((object) => {
        const mesh = object as Mesh;
        if (!mesh.isMesh) return;
        const source = mesh.material as MeshStandardMaterial;
        if (!source.isMeshStandardMaterial) return;
        const material = source.clone();
        material.envMap = environment;
        mesh.material = material;
        materials.push(material);
      });
      setModel(fitted);
    });

    return () => {
      active = false;
      for (const material of materials) material.dispose();
      reflections?.dispose();
    };
  }, [gl, loader]);

  useFrame(({ camera, size }) => {
    const bullet = projectile.current;
    if (!bullet) return;
    const flightProgressValue = flightProgress.get();
    if (!model || !endReached.get() || flightProgressValue >= 2) {
      bullet.visible = false;
      return;
    }
    const source = muzzle.current;
    if (!source) return;

    const { origin, direction, startInFrame, trackedPosition, point } = flight.current;
    source.getWorldPosition(origin);
    source.localToWorld(direction.copy(MODEL_FORWARD));
    direction.sub(origin).normalize();
    // The fitted model is centered, so start with its tip at the prop opening.
    origin.addScaledVector(direction, -BULLET_LENGTH / 2);
    camera.updateMatrixWorld();

    const progress = Math.min(flightProgressValue, 1);
    const originDepth = -point.copy(origin).applyMatrix4(camera.matrixWorldInverse).z;
    const focalLength = camera.projectionMatrix.elements[0] * size.width / 2;
    const near = (camera as PerspectiveCamera).near;
    const closeUpWidth = Math.min(254, size.width * 0.46, size.height * 0.7);
    const endDepth = Math.max(near + BULLET_LENGTH, BULLET_LENGTH * focalLength / closeUpWidth);

    // Advance along the prop's axis. Perspective supplies all the growth at fixed scale.
    const approach = progress * (1 - 0.86 * (1 - progress) ** 2);
    const depth = originDepth * (endDepth / originDepth) ** approach;
    const viewDirection = point.copy(direction).transformDirection(camera.matrixWorldInverse);
    const distance = (originDepth - depth) / viewDirection.z;

    // Track the projectile laterally after departure at the same depth.
    // Positive clip X is left on the mirrored canvas.
    startInFrame.copy(origin).project(camera);
    const finishX = Math.min(0.055, 44 / size.width);
    const framing = 1 - (1 - progress) * (1 - 0.8 * progress);
    const trackBy = startInFrame.x < finishX ? 0.27 : 0.23;
    const tracking = MathUtils.smoothstep(progress, MUZZLE_CLEAR_PROGRESS, trackBy);

    // A large phone can put the muzzle close to the left edge on mobile.
    // Shorten the straight departure before tracking takes over.
    const projection = camera.projectionMatrix.elements;
    const leftEdge = 1 - 10 / size.width + projection[8];
    const towardEdge = projection[0] * viewDirection.x + leftEdge * viewDirection.z;
    let advance = distance;
    if (tracking < 1 && towardEdge > 0) {
      const tip = point.copy(origin).addScaledVector(direction, BULLET_LENGTH / 2).applyMatrix4(camera.matrixWorldInverse);
      const distanceToEdge = -(projection[0] * tip.x + leftEdge * tip.z) / towardEdge;
      advance = MathUtils.lerp(
        Math.min(distance, Math.max(0, distanceToEdge)),
        distance,
        MathUtils.smoothstep(tracking, 0.4, 1),
      );
    }
    bullet.position.copy(origin).addScaledVector(direction, advance);
    trackedPosition.set(
      MathUtils.lerp(startInFrame.x, finishX, framing),
      MathUtils.lerp(startInFrame.y, 0, framing),
      point.copy(bullet.position).project(camera).z,
    ).unproject(camera);
    bullet.position.lerp(trackedPosition, tracking);

    // Keep the cartridge oriented along the barrel as the view tracks it.
    bullet.quaternion.setFromUnitVectors(MODEL_FORWARD, direction);
    bullet.visible = true;

    // Release the close-up and pass just to the left of the lens. Extend
    // the existing view ray past the camera before applying the side offset.
    const exit = flightProgressValue - 1;
    if (exit > 0) {
      point.copy(bullet.position).applyMatrix4(camera.matrixWorldInverse);
      point.multiplyScalar(BULLET_LENGTH / point.z);
      point.x += Math.max(BULLET_LENGTH, 0.22 * size.width * endDepth / focalLength);
      bullet.position.lerp(point.applyMatrix4(camera.matrixWorld), exit ** 1.4);
    }
  });

  return (
    <group ref={projectile} name="PhoneBullet" visible={false}>
      {model && <primitive object={model} />}
    </group>
  );
}
