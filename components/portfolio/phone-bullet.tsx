"use client";

import { useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { type RefObject, useEffect, useMemo, useRef, useState } from "react";
import {
  Box3,
  Frustum,
  Group,
  Matrix4,
  type Mesh,
  type MeshStandardMaterial,
  type Object3D,
  Ray,
  Vector3,
} from "three";
import { GLTFLoader } from "three-stdlib";

const BULLET_URL = "/models/bullet.glb";
const BULLET_LENGTH = 0.028;
const FLIGHT_SECONDS = 0.36;
const MODEL_FORWARD = new Vector3(0, 1, 0);

let bulletRequest: Promise<Group | null> | undefined;

function loadBullet() {
  // This optional model must not prevent the phone or achievements from loading.
  bulletRequest ??= new GLTFLoader().loadAsync(BULLET_URL).then(
    ({ scene }) => scene,
    () => null,
  );
  return bulletRequest;
}

export function PhoneBullet({
  endReached,
  muzzle,
  reducedMotion,
  revealAchievements,
}: {
  endReached: MotionValue<boolean>;
  muzzle: RefObject<Object3D | null>;
  reducedMotion: boolean;
  revealAchievements: MotionValue<boolean>;
}) {
  const projectile = useRef<Group>(null);
  const [asset, setAsset] = useState<Group | null>();
  const invalidate = useThree((state) => state.invalidate);
  const flight = useRef({
    elapsed: null as number | null,
    distance: 0,
    ray: new Ray(),
    frustum: new Frustum(),
    viewProjection: new Matrix4(),
  });

  useEffect(() => {
    if (reducedMotion) return;
    let active = true;
    void loadBullet().then((model) => {
      if (active) setAsset(model);
    });
    return () => { active = false; };
  }, [reducedMotion]);

  useEffect(() => {
    if (asset === null) invalidate();
  }, [asset, invalidate]);

  const model = useMemo(() => {
    if (!asset) return null;
    const clone = asset.clone(true);
    const bounds = new Box3().setFromObject(clone);
    const tip = bounds.getCenter(new Vector3());
    tip.y = bounds.max.y;
    clone.position.sub(tip);
    const fitted = new Group();
    fitted.scale.setScalar(BULLET_LENGTH / (bounds.max.y - bounds.min.y));
    fitted.add(clone);

    const materials: MeshStandardMaterial[] = [];
    clone.traverse((object) => {
      const mesh = object as Mesh;
      if (!mesh.isMesh) return;
      const source = mesh.material as MeshStandardMaterial;
      if (!source.isMeshStandardMaterial) return;
      const material = source.clone();
      // Keep the GLB texture readable against the dark portfolio background.
      material.emissive.set("#ffcf8a");
      material.emissiveMap = material.map;
      material.emissiveIntensity = 0.55;
      mesh.material = material;
      materials.push(material);
    });
    return { fitted, materials };
  }, [asset]);

  useEffect(() => () => {
    for (const material of model?.materials ?? []) material.dispose();
  }, [model]);

  useFrame(({ camera }, delta) => {
    const bullet = projectile.current;
    const shot = flight.current;
    if (!bullet) return;
    if (!endReached.get()) {
      bullet.visible = false;
      shot.elapsed = null;
      revealAchievements.set(false);
      return;
    }
    if (reducedMotion || asset === null) {
      bullet.visible = false;
      revealAchievements.set(true);
      return;
    }
    if (!model || !muzzle.current || revealAchievements.get()) return;

    if (shot.elapsed === null) {
      const { ray, frustum, viewProjection } = shot;
      muzzle.current.getWorldPosition(ray.origin);
      muzzle.current.localToWorld(ray.direction.copy(MODEL_FORWARD));
      ray.direction.sub(ray.origin).normalize();
      bullet.quaternion.setFromUnitVectors(MODEL_FORWARD, ray.direction);
      camera.updateMatrixWorld();
      frustum.setFromProjectionMatrix(
        viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
      );
      // The right frustum plane is the visible left edge after the Canvas mirror.
      shot.distance = (ray.distanceToPlane(frustum.planes[0]) ?? 0.12) + BULLET_LENGTH;
      shot.elapsed = 0;
    } else {
      shot.elapsed += Math.min(delta, 1 / 15);
    }

    const phase = Math.min(shot.elapsed / FLIGHT_SECONDS, 1);
    shot.ray.at(shot.distance * phase, bullet.position);
    bullet.visible = phase < 1;
    if (bullet.visible) invalidate();
    else revealAchievements.set(true);
  });

  return (
    <group ref={projectile} name="PhoneBullet" visible={false}>
      {model && <primitive object={model.fitted} />}
    </group>
  );
}
