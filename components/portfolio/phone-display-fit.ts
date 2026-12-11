import { Box3, Group, MathUtils, type Mesh, type Object3D, Plane, Vector3 } from "three";

const APERTURE_WIDTH_FILL = 0.76;
const APERTURE_HEIGHT_FILL = 0.86;
const GLASS_CLEARANCE = 0.0015;
const DEPTH_TRAVEL_END = 0.64;

export type PhoneOobFit = {
  waistPosition: [number, number, number];
  pitch: number;
  yaw: number;
  torsoToScreenHeight: number;
  waistAtScreenHeight: number;
  emergedDepthToScreenWidth: number;
  emergedOffsetToScreenWidth: number;
};

export function fitPhoneDisplay(phone: Object3D, screen: Mesh, subject: Object3D, fit: PhoneOobFit) {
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
}

export type PhoneDisplayFit = ReturnType<typeof fitPhoneDisplay>;

export function placePhoneDisplayRoom(room: Group, display: PhoneDisplayFit, progress: number) {
  const { entryScale, endDepth, endOffsetX, screenBounds, screenCenter, startDepth } = display;
  // Grow linearly through the reveal while easing the approach to the glass.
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
}
