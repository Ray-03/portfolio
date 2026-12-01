"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { type MotionValue, useMotionValueEvent } from "framer-motion";
import { type RefObject, useEffect, useMemo, useRef, useState } from "react";
import {
  Box3,
  CapsuleGeometry,
  CylinderGeometry,
  Group,
  Matrix4,
  MathUtils,
  type Mesh,
  MeshBasicMaterial,
  type MeshStandardMaterial,
  type Object3D,
  Plane,
  Ray,
  ShaderMaterial,
  Vector3,
} from "three";
import { GLTFLoader } from "three-stdlib";

const BULLET_URL = "/models/bullet.glb";
const BULLET_LENGTH = 0.028;
const BULLET_MAX_SCREEN_WIDTH = 212;
const BULLET_ZOOM = 1.85;
const STILL_DISTANCE = 0.056;
const TRAIL_LENGTH = 0.064;
const MODEL_FORWARD = new Vector3(0, 1, 0);

const FALLBACK_GEOMETRY = new CapsuleGeometry(0.003, BULLET_LENGTH - 0.006, 4, 8)
  .translate(0, -BULLET_LENGTH / 2, 0);
const FALLBACK_MATERIAL = new MeshBasicMaterial({ color: "#fbc677", toneMapped: false });
const TRAIL_GEOMETRY = new CylinderGeometry(0.0028, 0, 1, 8, 1, true).translate(0, -0.5, 0);
const TRAIL_MATERIAL = new ShaderMaterial({
  transparent: true,
  depthWrite: false,
  vertexShader: `
    varying float alongTrail;
    void main() {
      alongTrail = uv.y;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying float alongTrail;
    void main() {
      gl_FragColor = vec4(1.0, 0.66, 0.25, 0.88 * smoothstep(0.0, 0.8, alongTrail));
    }
  `,
});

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
  flightProgress,
  muzzle,
  reducedMotion,
}: {
  endReached: MotionValue<boolean>;
  flightProgress: MotionValue<number>;
  muzzle: RefObject<Object3D | null>;
  reducedMotion: boolean;
}) {
  const projectile = useRef<Group>(null);
  const trailRef = useRef<Mesh>(null);
  const [asset, setAsset] = useState<Group | null>(null);
  const invalidate = useThree((state) => state.invalidate);
  const flight = useRef({
    ray: new Ray(),
    stopPlane: new Plane(),
    point: new Vector3(),
    viewProjection: new Matrix4(),
  });
  useMotionValueEvent(flightProgress, "change", () => invalidate());

  useEffect(() => {
    let active = true;
    void loadBullet().then((model) => {
      if (active) setAsset(model);
    });
    return () => { active = false; };
  }, []);

  const model = useMemo(() => {
    if (!asset) return null;
    const clone = asset.clone(true);
    const bounds = new Box3().setFromObject(clone);
    const tip = bounds.getCenter(new Vector3());
    tip.y = bounds.max.y;
    clone.position.sub(tip);
    const fitted = new Group();
    fitted.name = "PhoneBulletModel";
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
      material.emissiveIntensity = 0.86;
      mesh.material = material;
      materials.push(material);
    });
    return { fitted, materials };
  }, [asset]);

  useEffect(() => () => {
    for (const material of model?.materials ?? []) material.dispose();
  }, [model]);

  useFrame(({ camera, size }) => {
    const bullet = projectile.current;
    const trail = trailRef.current;
    if (!bullet || !trail) return;
    if (!endReached.get() || (!reducedMotion && flightProgress.get() >= 1)) {
      bullet.visible = false;
      return;
    }
    const source = muzzle.current;
    if (!source) return;

    const { ray, stopPlane, point, viewProjection } = flight.current;
    source.getWorldPosition(ray.origin);
    source.localToWorld(ray.direction.copy(MODEL_FORWARD));
    ray.direction.sub(ray.origin).normalize();
    bullet.quaternion.setFromUnitVectors(MODEL_FORWARD, ray.direction);

    // Clip-space right maps to the visible left. Leave room for the full model to exit.
    const maxWidth = Math.min(BULLET_MAX_SCREEN_WIDTH, size.width * 0.34);
    const exitX = 1 + (2 * (maxWidth + 16)) / size.width;
    camera.updateMatrixWorld();
    const { elements: m } = viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    stopPlane.setComponents(
      m[3] * exitX - m[0], m[7] * exitX - m[4],
      m[11] * exitX - m[8], m[15] * exitX - m[12],
    );
    const distance = ray.distanceToPlane(stopPlane) ?? 0.12;

    const progress = reducedMotion ? 1 : flightProgress.get();
    // Keep travel proportional to scroll in screen space along the same 3D ray.
    const startDepth = -point.copy(ray.origin).applyMatrix4(camera.matrixWorldInverse).z;
    const endDepth = -ray.at(distance, point).applyMatrix4(camera.matrixWorldInverse).z;
    const travel = reducedMotion
      ? Math.min(STILL_DISTANCE, distance)
      : distance * (progress * startDepth) / MathUtils.lerp(endDepth, startDepth, progress);
    ray.at(travel, bullet.position);
    // Grow the screen-space size limit with the flight so a wide viewport
    // retains the zoom through the end of the scroll.
    const originX = point.copy(ray.origin).project(camera).x;
    const originTailX = point.copy(ray.origin).addScaledVector(ray.direction, -BULLET_LENGTH).project(camera).x;
    const startWidth = Math.abs(originX - originTailX) * size.width / 2;
    const widthLimit = MathUtils.lerp(startWidth, Math.max(startWidth, maxWidth), progress);
    const zoom = MathUtils.lerp(1, BULLET_ZOOM, progress);

    const tipDepth = -point.copy(bullet.position).applyMatrix4(camera.matrixWorldInverse).z;
    const tipX = point.applyMatrix4(camera.projectionMatrix).x;
    const tailDepth = -point.copy(bullet.position).addScaledVector(ray.direction, -BULLET_LENGTH * zoom)
      .applyMatrix4(camera.matrixWorldInverse).z;
    const tailX = point.applyMatrix4(camera.projectionMatrix).x;
    const projectedWidth = Math.abs(tipX - tailX) * size.width / 2;
    const visibleFraction = projectedWidth > widthLimit ? widthLimit / projectedWidth : 1;
    // Scale around the tip using the perspective-correct length fraction.
    const scale = zoom * (visibleFraction * tipDepth) / MathUtils.lerp(tailDepth, tipDepth, visibleFraction);
    bullet.scale.setScalar(scale);
    const trailLength = Math.min(TRAIL_LENGTH, Math.max(0, travel - BULLET_LENGTH * scale))
      * (1 - MathUtils.smoothstep(progress, 0.72, 1));
    trail.visible = trailLength > 0;
    trail.position.y = -BULLET_LENGTH;
    trail.scale.y = trailLength / scale;
    bullet.visible = true;
  });

  return (
    <group ref={projectile} name="PhoneBullet" visible={false}>
      {model ? <primitive object={model.fitted} /> : (
        <mesh name="PhoneBulletFallback" geometry={FALLBACK_GEOMETRY} material={FALLBACK_MATERIAL} />
      )}
      <mesh ref={trailRef} name="PhoneBulletTrail" geometry={TRAIL_GEOMETRY} material={TRAIL_MATERIAL} />
    </group>
  );
}
