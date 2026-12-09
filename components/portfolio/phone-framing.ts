import {
  Box2,
  type Box3,
  Group,
  MathUtils,
  type Matrix4,
  type Object3D,
  type PerspectiveCamera,
  type Plane,
  Vector2,
  Vector3,
} from "three";
import { ConvexHull } from "three-stdlib";

/** tevy model pivots at the bottom; lift so the body sits on origin. */
export const PHONE_Y_CENTER = -0.075;
export const PHONE_BACK_YAW = 180;
const FRONT_YAW = 360;
const END_YAW = PHONE_BACK_YAW + 238;
const SHOWCASE_PROGRESS = 0.8;
const TURN_EASE_OUT = 0.1;
export const PHONE_MIN_CAMERA_DISTANCE = 0.4;
const HORIZONTAL_CAMERA_DISTANCE = 0.36;
const PHONE_SHOWCASE_SCALE = 1.12;
export const PHONE_CAMERA_FOV = 32;
const START_PITCH = 24;
const START_ROLL = -32;
const PEAK_HEIGHT = 0.5;
const EDGE_MARGIN = 12;
const BOX_EDGE_AXES = [1, 2, 4];

export function getPhoneTurnProgress(scrollProgress: number) {
  const progress = MathUtils.clamp(scrollProgress / SHOWCASE_PROGRESS, 0, 1);
  const slowing = Math.max(0, progress - (1 - TURN_EASE_OUT));
  // Taper the turn's speed to zero as it reaches the showcase pose.
  const turn = progress - slowing ** 2 / (2 * TURN_EASE_OUT);
  return Math.min(1, turn / (1 - TURN_EASE_OUT / 2));
}

export function setPhonePose(root: Group, progress: number) {
  const yaw = MathUtils.lerp(PHONE_BACK_YAW, END_YAW, progress);
  const rollProgress = MathUtils.smoothstep(yaw, FRONT_YAW, END_YAW);
  const sweep = MathUtils.smoothstep(progress, 0, 0.4);
  const drift = MathUtils.smoothstep(progress, 0.14, 1);
  const roll = START_ROLL + 49 * MathUtils.smoothstep(progress, 0, 0.43) - 9 * drift - 15 * rollProgress;
  const pitch = START_PITCH - 34 * sweep + 15 * drift;
  root.rotation.set(
    MathUtils.degToRad(pitch),
    MathUtils.degToRad(yaw),
    MathUtils.degToRad(roll),
    "ZXY",
  );
  root.scale.setScalar(PHONE_SHOWCASE_SCALE * (0.85 + 0.18 * sweep - 0.02 * drift));
  root.updateMatrix();
  return MathUtils.clamp(MathUtils.inverseLerp(FRONT_YAW, END_YAW, yaw), 0, 1);
}

const startPose = new Group();
setPhonePose(startPose, 0);
const START_POSE = startPose.matrix;

export type PhoneViewport = {
  left: number;
  anchorWidth: number;
  anchorHeight: number;
  width: number;
  height: number;
};

export type PhoneSubjectFrame = {
  room: Group;
  bounds: Box3;
  clipPlane: Plane;
};

export function getPhoneCameraDistance({ anchorWidth, anchorHeight }: PhoneViewport) {
  return Math.max(PHONE_MIN_CAMERA_DISTANCE, (HORIZONTAL_CAMERA_DISTANCE * anchorHeight) / anchorWidth);
}

export function createPhoneFraming(phone: Object3D) {
  const outline = new Set<Vector3>();
  for (const { edge } of new ConvexHull().setFromObject(phone).faces) {
    outline.add(edge.head().point);
    outline.add(edge.next.head().point);
    outline.add(edge.prev.head().point);
  }
  const vertices = [...outline].map((point) => point.clone().setY(point.y + PHONE_Y_CENTER));
  const bounds = new Box2();
  const point = new Vector3();
  const projected = new Vector2();
  const corners = Array.from({ length: 8 }, () => new Vector3());
  const distances = new Float64Array(8);
  const focalDivisor = 2 * Math.tan(MathUtils.degToRad(PHONE_CAMERA_FOV / 2));
  let measuredDistance: number | undefined;
  let startOutlineHeight = 0;

  function include(vertex: Vector3, distance: number) {
    const depth = distance - vertex.z;
    // Canvas X is mirrored. Measure relative to its optical center.
    bounds.expandByPoint(projected.set(-vertex.x / depth, vertex.y / depth));
  }

  function measure(transform: Matrix4, distance: number) {
    bounds.makeEmpty();
    for (const vertex of vertices) include(point.copy(vertex).applyMatrix4(transform), distance);
    return bounds.max.y - bounds.min.y;
  }

  return function frameCamera(
    camera: PerspectiveCamera,
    size: { width: number; height: number },
    viewport: PhoneViewport,
    root: Group,
    progress: number,
    subjects: readonly PhoneSubjectFrame[],
  ) {
    const distance = camera.position.z;
    if (distance !== measuredDistance) {
      // The starting outline stays fixed until the camera distance changes.
      startOutlineHeight = measure(START_POSE, distance);
      measuredDistance = distance;
    }
    const focalLength = size.height / focalDivisor;
    const startHeight = startOutlineHeight * focalLength * viewport.anchorHeight / size.height;
    const availableWidth = size.width - 2 * EDGE_MARGIN;
    const peakHeight = viewport.height * PEAK_HEIGHT;

    const currentHeight = measure(root.matrix, distance) * focalLength;
    for (const { room, bounds: { min, max }, clipPlane } of subjects) {
      if (!room.visible) continue;
      room.updateWorldMatrix(true, false);
      for (let i = 0; i < corners.length; i++) {
        const corner = corners[i].set(i & 1 ? max.x : min.x, i & 2 ? max.y : min.y, i & 4 ? max.z : min.z);
        corner.applyMatrix4(room.matrixWorld);
        distances[i] = clipPlane.distanceToPoint(corner);
        if (distances[i] >= 0) include(corner, distance);
      }
      // Project the new corners where the exterior plane cuts the box edges.
      for (let i = 0; i < corners.length; i++) {
        for (const axis of BOX_EDGE_AXES) {
          if (i & axis) continue;
          const j = i | axis;
          if (distances[i] * distances[j] >= 0) continue;
          include(point.lerpVectors(corners[i], corners[j], distances[i] / (distances[i] - distances[j])), distance);
        }
      }
    }
    const { min, max } = bounds;
    const targetHeight = MathUtils.lerp(
      Math.min(startHeight, peakHeight),
      peakHeight,
      MathUtils.smoothstep(progress, 0, 1),
    );
    const zoom = Math.min(
      targetHeight / currentHeight,
      availableWidth / (focalLength * (max.x - min.x)),
      (size.height / 2 - EDGE_MARGIN) / (focalLength * Math.max(-min.y, max.y)),
    );
    const center = MathUtils.clamp(
      viewport.left + viewport.anchorWidth / 2,
      EDGE_MARGIN - min.x * focalLength * zoom,
      size.width - EDGE_MARGIN - max.x * focalLength * zoom,
    );
    const offsetX = center - size.width / 2;
    const view = camera.view;
    if (
      !view ||
      view.offsetX !== offsetX ||
      view.width !== size.width ||
      view.height !== size.height ||
      camera.zoom !== zoom
    ) {
      camera.zoom = zoom;
      camera.setViewOffset(size.width, size.height, offsetX, 0, size.width, size.height);
    }
  };
}
