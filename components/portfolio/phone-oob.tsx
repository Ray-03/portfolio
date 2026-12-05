"use client";

import { useFrame } from "@react-three/fiber";
import { useFBO } from "@react-three/drei";
import { type RefObject, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  Box3,
  DataTexture,
  Float32BufferAttribute,
  Group,
  LinearFilter,
  type Light,
  type Material,
  MathUtils,
  Matrix4,
  type Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  type Object3D,
  PerspectiveCamera,
  Plane,
  SRGBColorSpace,
  type Texture,
  Vector3,
} from "three";
import type { PhoneSubjectFrame } from "./phone-framing";

const MAIN_LAYER = 0;
const SCREEN_LAYER = 1;
const SCREEN_TEXTURE_WIDTH = 256;
const APERTURE_WIDTH_FILL = 0.76;
const APERTURE_HEIGHT_FILL = 0.86;
const GLASS_CLEARANCE = 0.0015;
const DEPTH_TRAVEL_END = 0.64;
// Sky gradient stops from the bottom to the top of the display.
const SCREEN_SKY = new DataTexture(new Uint8Array([
  231, 245, 255, 255,
  185, 220, 250, 255,
  122, 181, 233, 255,
]), 1, 3);
SCREEN_SKY.colorSpace = SRGBColorSpace;
SCREEN_SKY.minFilter = LinearFilter;
SCREEN_SKY.magFilter = LinearFilter;
SCREEN_SKY.needsUpdate = true;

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

function mountScreenModel(model: Object3D, clippingPlanes: Plane[], baseColorGain = 1) {
  const originals = new Map<Mesh, { material: Mesh["material"]; layers: number }>();
  const replacements = new Map<Material, Material>();
  const exterior: Mesh[] = [];

  function displayMaterial(source: Material) {
    const existing = replacements.get(source);
    if (existing) return existing;
    const material = source.clone();
    material.clippingPlanes = clippingPlanes;
    if (material instanceof MeshStandardMaterial) {
      material.color.multiplyScalar(baseColorGain);
    }
    replacements.set(source, material);
    return material;
  }

  model.traverse((object) => {
    const mesh = object as Mesh;
    if (!mesh.isMesh) return;
    const { material, layers } = mesh;
    originals.set(mesh, { material, layers: layers.mask });
    if (layers.isEnabled(MAIN_LAYER)) exterior.push(mesh);
    layers.enable(SCREEN_LAYER);
    mesh.material = Array.isArray(material)
      ? material.map(displayMaterial)
      : displayMaterial(material);
  });

  return {
    exterior,
    restore() {
      for (const [mesh, { material, layers }] of originals) {
        mesh.layers.mask = layers;
        mesh.material = material;
      }
      for (const material of replacements.values()) material.dispose();
    },
  };
}

export type PhoneDisplayProps = {
  phone: Group;
  screen: Mesh;
  emergence: RefObject<number>;
  subjectFrameRef: RefObject<PhoneSubjectFrame[]>;
};

export type PhoneOobFit = {
  waistPosition: [number, number, number];
  pitch: number;
  yaw: number;
  torsoToScreenHeight: number;
  waistAtScreenHeight: number;
  emergedDepthToScreenWidth: number;
  emergedOffsetToScreenWidth: number;
};

export type PhoneSceneBackdrop = (display: Box3) => PhoneSubjectFrame & {
  clippingPlanes: Plane[];
  setScreenPass: (active: boolean) => void;
  place: (phoneTransform: Matrix4, eye: Vector3, screenFacing: boolean) => void;
};

export function PhoneOob({
  phone,
  screen,
  emergence,
  subjectFrameRef,
  subject,
  fit,
  loadSceneBackdrop,
  baseColorGain = 1,
}: PhoneDisplayProps & {
  subject: Object3D;
  fit: PhoneOobFit;
  loadSceneBackdrop?: () => Promise<PhoneSceneBackdrop>;
  baseColorGain?: number;
}) {
  const roomRef = useRef<Group>(null);
  const [fitBackdrop, setFitBackdrop] = useState<PhoneSceneBackdrop | null>(null);
  const {
    model, subjectBounds, entryScale, startDepth, endDepth, endOffsetX, screenCenter,
    screenToParent, screenBounds, screenSize, localPlane, worldPlane,
  } = useMemo(() => {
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
    const screenCenter = screenBounds.getCenter(new Vector3());

    const fitted = new Group();
    fitted.name = "PhoneOobSubject";
    fitted.rotation.set(fit.pitch, fit.yaw, 0, "YXZ");
    fitted.add(subject.clone(true));
    fitted.updateMatrixWorld(true);
    const anchor = fitted.localToWorld(new Vector3(...fit.waistPosition));
    const characterBounds = new Box3().setFromObject(fitted, true);
    const torsoHeight = characterBounds.max.y - anchor.y;
    anchor.x = (characterBounds.min.x + characterBounds.max.x) / 2;
    const scale = (screenSize.y * fit.torsoToScreenHeight) / torsoHeight;
    fitted.scale.setScalar(scale);
    fitted.position.set(
      screenCenter.x,
      screenBounds.min.y + screenSize.y * fit.waistAtScreenHeight,
      0,
    );
    fitted.position.addScaledVector(anchor, -scale);
    fitted.updateMatrixWorld(true);

    const subjectBounds = characterBounds;
    subjectBounds.min.multiplyScalar(scale);
    subjectBounds.max.multiplyScalar(scale);
    subjectBounds.translate(fitted.position);
    const subjectSize = subjectBounds.getSize(new Vector3());
    const entryScale = Math.min(
      1,
      (screenSize.x * APERTURE_WIDTH_FILL) / subjectSize.x,
      (screenSize.y * APERTURE_HEIGHT_FILL) / subjectSize.y,
    );
    const startDepth = -subjectBounds.max.z - GLASS_CLEARANCE;
    const endDepth = screenSize.x * fit.emergedDepthToScreenWidth;
    const endOffsetX = screenSize.x * fit.emergedOffsetToScreenWidth;

    // The physical screen faces +Z. Clipping at its surface and keeping depth
    // testing lets the opaque display and case hide the volume from behind.
    const localPlane = new Plane(new Vector3(0, 0, 1), -screenBounds.max.z);
    return {
      model: fitted, subjectBounds, entryScale, startDepth, endDepth, endOffsetX, screenCenter,
      screenToParent, screenBounds, screenSize, localPlane, worldPlane: localPlane.clone(),
    };
  }, [fit, phone, screen, subject]);
  const backdrop = useMemo(() => fitBackdrop?.(screenBounds), [fitBackdrop, screenBounds]);

  useLayoutEffect(() => {
    const room = roomRef.current;
    if (!room) return;
    const subjects = [{ room, bounds: subjectBounds, clipPlane: worldPlane }];
    if (backdrop) subjects.push(backdrop);
    subjectFrameRef.current = subjects;
    return () => {
      subjectFrameRef.current = [];
    };
  }, [backdrop, subjectBounds, subjectFrameRef, worldPlane]);

  const screenTexture = useFBO(
    SCREEN_TEXTURE_WIDTH,
    Math.round((SCREEN_TEXTURE_WIDTH * screenSize.y) / screenSize.x),
  );
  const screenCameraRef = useRef<PerspectiveCamera>(null);
  const exteriorMeshes = useRef<Mesh[]>([]);
  const { localEye, parentPosition, parentScale } = useMemo(() => ({
    localEye: new Vector3(),
    parentPosition: new Vector3(),
    parentScale: new Vector3(),
  }), []);
  const screenFrame = useRef({
    transform: new Matrix4(),
    eye: new Vector3(),
    roomTransform: new Matrix4(),
    valid: false,
  });

  useLayoutEffect(() => {
    screenFrame.current.valid = false;
  });

  useEffect(() => {
    if (!loadSceneBackdrop) return;

    let active = true;
    void loadSceneBackdrop().then((fitModel) => {
      if (active) setFitBackdrop(() => fitModel);
    }, () => {
      // A missing or unreadable backdrop leaves the sky gradient visible.
    });

    return () => {
      active = false;
    };
  }, [loadSceneBackdrop]);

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
    const character = mountScreenModel(model, [worldPlane], baseColorGain);
    exteriorMeshes.current = character.exterior;
    return () => {
      exteriorMeshes.current = [];
      character.restore();
    };
  }, [baseColorGain, model, worldPlane]);

  useLayoutEffect(() => {
    if (!backdrop) return;
    const building = mountScreenModel(backdrop.room, backdrop.clippingPlanes);
    return building.restore;
  }, [backdrop]);

  useFrame(({ camera, gl, scene }) => {
    const room = roomRef.current;
    const parent = room?.parent;
    const screenCamera = screenCameraRef.current;
    if (!room || !parent || !screenCamera) return;

    // Grow linearly through the reveal while easing the approach to the glass.
    const progress = emergence.current;
    const easedProgress = MathUtils.smoothstep(progress, 0, 1);
    const depthProgress = Math.min(1, easedProgress / DEPTH_TRAVEL_END);
    const travel = 1 - (1 - depthProgress) ** 2;
    const scale = MathUtils.lerp(entryScale, 1, progress);
    const depth = MathUtils.lerp(startDepth, endDepth, travel);
    room.scale.setScalar(scale);
    room.position.set(
      screenCenter.x * (1 - scale) + endOffsetX * easedProgress,
      screenCenter.y * (1 - scale),
      screenBounds.max.z + depth * scale,
    );
    room.updateMatrix();
    // A fully retracted subject can appear on the display without a second draw in the main view.
    for (const mesh of exteriorMeshes.current) {
      if (progress > 0) mesh.layers.enable(MAIN_LAYER);
      else mesh.layers.disable(MAIN_LAYER);
    }
    parent.updateWorldMatrix(true, false);
    worldPlane.copy(localPlane).applyMatrix4(parent.matrixWorld);

    // Project the view behind the glass onto the screen. Its four edges form
    // an off-axis frustum so the 2D image meets the 3D geometry at the glass.
    camera.getWorldPosition(screenCamera.position);
    parent.worldToLocal(localEye.copy(screenCamera.position));
    const glassDistance = localEye.z - screenBounds.max.z;
    backdrop?.place(parent.matrixWorld, screenCamera.position, glassDistance > 0);
    const previousFrame = screenFrame.current;
    if (
      previousFrame.valid && previousFrame.roomTransform.equals(room.matrix) &&
      previousFrame.eye.equals(localEye) && previousFrame.transform.equals(parent.matrixWorld)
    ) return;

    parent.matrixWorld.decompose(parentPosition, screenCamera.quaternion, parentScale);
    const near = glassDistance * parentScale.z;
    if (near <= 0.0001) return;
    screenCamera.near = near;
    screenCamera.far = near + 4;
    screenCamera.projectionMatrix.makePerspective(
      (screenBounds.min.x - localEye.x) * parentScale.x,
      (screenBounds.max.x - localEye.x) * parentScale.x,
      (screenBounds.max.y - localEye.y) * parentScale.y,
      (screenBounds.min.y - localEye.y) * parentScale.y,
      screenCamera.near,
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
    worldPlane.negate();
    backdrop?.setScreenPass(true);
    try {
      gl.setRenderTarget(screenTexture);
      scene.background = SCREEN_SKY;
      gl.render(scene, screenCamera);
      previousFrame.transform.copy(parent.matrixWorld);
      previousFrame.eye.copy(localEye);
      previousFrame.roomTransform.copy(room.matrix);
      previousFrame.valid = true;
    } finally {
      gl.setRenderTarget(target);
      worldPlane.negate();
      backdrop?.setScreenPass(false);
      scene.background = background;
      for (const light of lights) light.layers.disable(SCREEN_LAYER);
    }
  }, -0.5);

  return (
    <>
      <group ref={roomRef} name="PhoneScreenRoom">
        <primitive object={model} />
      </group>
      {backdrop && <primitive object={backdrop.room} />}
    </>
  );
}
