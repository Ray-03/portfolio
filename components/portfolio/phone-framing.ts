import {
  Box2,
  Box3,
  Group,
  MathUtils,
  type Matrix4,
  type Mesh,
  type Object3D,
  type PerspectiveCamera,
  Vector2,
  Vector3,
} from "three";
import { ConvexHull } from "three-stdlib";

/** tevy model pivots at the bottom; lift so the body sits on origin. */
export const PHONE_Y_CENTER = -0.075;
export const PHONE_BACK_YAW = 180;
const FRONT_YAW = 360;
const END_YAW = PHONE_BACK_YAW + 238;
export const PHONE_MIN_CAMERA_DISTANCE = 0.4;
const HORIZONTAL_CAMERA_DISTANCE = 0.36;
const PHONE_SHOWCASE_SCALE = 1.12;
export const PHONE_CAMERA_FOV = 32;
const START_PITCH = 24;
const START_ROLL = -32;
const PEAK_HEIGHT = 0.5;
const EDGE_MARGIN = 12;

export function setPhonePose(root: Group, progress: number) {
  const yaw = MathUtils.lerp(PHONE_BACK_YAW, END_YAW, progress);
  const emergence = MathUtils.smoothstep(yaw, FRONT_YAW, END_YAW);
  const sweep = MathUtils.smoothstep(progress, 0, 0.4);
  const drift = MathUtils.smoothstep(progress, 0.14, 1);
  const roll = START_ROLL + 49 * MathUtils.smoothstep(progress, 0, 0.43) - 9 * drift - 15 * emergence;
  const pitch = START_PITCH - 34 * sweep + 15 * drift;
  root.rotation.set(
    MathUtils.degToRad(pitch),
    MathUtils.degToRad(yaw),
    MathUtils.degToRad(roll),
    "ZXY",
  );
  root.scale.setScalar(PHONE_SHOWCASE_SCALE * (0.85 + 0.18 * sweep - 0.02 * drift));
  root.updateMatrix();
  return emergence;
}

const [START_POSE, END_POSE] = [0, 1].map((progress) => {
  const pose = new Group();
  setPhonePose(pose, progress);
  return pose.matrix;
});

export type PhoneViewport = {
  left: number;
  anchorWidth: number;
  anchorHeight: number;
  width: number;
  height: number;
};

export function getPhoneCameraDistance({ anchorWidth, anchorHeight }: PhoneViewport) {
  return Math.max(PHONE_MIN_CAMERA_DISTANCE, (HORIZONTAL_CAMERA_DISTANCE * anchorHeight) / anchorWidth);
}

export function createPhoneFraming(phone: Object3D, screen?: Mesh) {
  const outline = new Set<Vector3>();
  for (const { edge } of new ConvexHull().setFromObject(phone).faces) {
    outline.add(edge.head().point);
    outline.add(edge.next.head().point);
    outline.add(edge.prev.head().point);
  }
  const vertices = [...outline].map((point) => point.clone().setY(point.y + PHONE_Y_CENTER));
  const glassFront = screen ? new Box3().setFromObject(screen, true).max.z : 0;
  const bounds = new Box2();
  const point = new Vector3();
  const projected = new Vector2();
  const focalDivisor = 2 * Math.tan(MathUtils.degToRad(PHONE_CAMERA_FOV / 2));
  let measuredDistance: number | undefined;
  let startOutlineHeight = 0;
  let endOutlineHeight = 0;
  let endLeft = 0;
  let endRight = 0;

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
    barrel: Object3D | null,
    emerged: boolean,
  ) {
    const distance = camera.position.z;
    if (distance !== measuredDistance) {
      // The endpoint silhouettes stay fixed until the camera distance changes.
      startOutlineHeight = measure(START_POSE, distance);
      endOutlineHeight = measure(END_POSE, distance);
      endLeft = bounds.min.x;
      endRight = bounds.max.x;
      measuredDistance = distance;
    }
    const focalLength = size.height / focalDivisor;
    const startHeight = startOutlineHeight * focalLength * viewport.anchorHeight / size.height;
    const availableWidth = size.width - 2 * EDGE_MARGIN;
    let peakHeight = viewport.height * PEAK_HEIGHT;
    const room = barrel && root.getObjectByName("PhoneScreenRoom");
    if (barrel && room) {
      // Include the fully emerged muzzle when choosing the peak on narrow screens.
      const tip = room.worldToLocal(barrel.getWorldPosition(point));
      tip.y += PHONE_Y_CENTER;
      tip.z += glassFront;
      tip.applyMatrix4(END_POSE);
      const projectedTip = -tip.x / (distance - tip.z);
      const endWidth = Math.max(endRight, projectedTip) - Math.min(endLeft, projectedTip);
      peakHeight = Math.min(peakHeight, endOutlineHeight * availableWidth / endWidth);
    }

    const currentHeight = measure(root.matrix, distance) * focalLength;
    if (barrel && emerged) include(barrel.getWorldPosition(point), distance);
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
