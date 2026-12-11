import {
  Box3,
  Group,
  MathUtils,
  Matrix4,
  Plane,
  Quaternion,
  Vector3,
} from "three";
import type { GLTFLoader } from "three-stdlib";
import type { PhoneSceneBackdrop } from "./phone-screen-pass";

const BACKDROP_URL = "/models/empire_state_building-opt-balanced.glb?v=6ddfa39e717e";
const JOIN_OVERLAP = 0.035;
const TOP_CORNER_INSET = 0.12;
const BEZEL_DEPTH_CLEARANCE = 0.1;
const WORLD_UP = new Vector3(0, 1, 0);

let request: Promise<PhoneSceneBackdrop> | undefined;

export function loadEmpireBackdrop(loader: GLTFLoader) {
  request ??= createBackdrop(loader).catch((error: unknown) => {
    request = undefined;
    throw error;
  });
  return request;
}

async function createBackdrop(loader: GLTFLoader): Promise<PhoneSceneBackdrop> {
  const { scene } = await loader.loadAsync(BACKDROP_URL);

  return (display) => {
    const room = new Group();
    room.name = "PhoneEmpireStateBuilding";
    room.matrixAutoUpdate = false;
    const tower = new Group();
    tower.add(scene.clone(true));

    const bounds = new Box3().setFromObject(tower, true);
    const center = bounds.getCenter(new Vector3());
    const size = display.getSize(new Vector3());
    const height = size.y * 1.50;
    const scale = height / (bounds.max.y - bounds.min.y);
    const baseY = -size.y * 1.00;
    const baseCutoff = height * 0.105;
    tower.scale.setScalar(scale);
    tower.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
    room.add(tower);

    bounds.min.multiplyScalar(scale);
    bounds.max.multiplyScalar(scale);
    bounds.translate(tower.position);
    bounds.min.y = baseCutoff;
    const glassZ = display.max.z;
    const standingTransform = new Matrix4().compose(
      new Vector3(size.x * 0.10, baseY, -size.x * 1.35),
      new Quaternion().setFromAxisAngle(WORLD_UP, MathUtils.degToRad(-28)),
      new Vector3(1, 1, 1),
    );
    const backZ = bounds.clone().applyMatrix4(standingTransform).min.z;
    const phoneInverse = new Matrix4();
    const screenTransform = new Matrix4();
    const exteriorTransform = new Matrix4();
    const depthTransform = new Matrix4();
    const depthTranslation = new Vector3();
    const clipPlane = new Plane();
    const leftPlane = new Plane();
    const rightPlane = new Plane();
    const baseClipPlane = new Plane(WORLD_UP.clone(), -(baseY + baseCutoff));
    const exteriorBasePlane = baseClipPlane.clone();
    const clippingPlanes = [exteriorBasePlane, clipPlane, leftPlane, rightPlane];
    const joinY = display.max.y - size.y * JOIN_OVERLAP;
    const cornerInset = size.x * TOP_CORNER_INSET;
    const joinLeft = new Vector3();
    const joinRight = new Vector3();
    const aboveDisplay = new Vector3();

    function setScreenPass(active: boolean) {
      room.matrix.copy(active ? screenTransform : exteriorTransform);
      room.matrixWorldNeedsUpdate = true;
      clippingPlanes[0] = active ? baseClipPlane : exteriorBasePlane;
      clippingPlanes[1] = active ? baseClipPlane : clipPlane;
      clippingPlanes[2] = active ? baseClipPlane : leftPlane;
      clippingPlanes[3] = active ? baseClipPlane : rightPlane;
    }

    return {
      room,
      bounds,
      clipPlane,
      clippingPlanes,
      setScreenPass,
      place(phoneTransform, eye, screenFacing) {
        room.visible = screenFacing;
        if (!screenFacing) return;

        // Express the fixed world transform in the rotating phone's coordinates.
        phoneInverse.copy(phoneTransform).invert();
        screenTransform.multiplyMatrices(phoneInverse, standingTransform);

        // Join the exterior across the straight section of the top bezel.
        joinLeft.set(display.min.x + cornerInset, joinY, glassZ).applyMatrix4(phoneTransform);
        joinRight.set(display.max.x - cornerInset, joinY, glassZ).applyMatrix4(phoneTransform);
        const bezelZ = Math.max(joinLeft.z, joinRight.z) + size.x * BEZEL_DEPTH_CLEARANCE;
        const depthScale = Math.min(1, (eye.z - bezelZ) / (eye.z - backZ));

        // Scaling about the eye moves the exterior in front of the bezel while
        // keeping each vertex on the same camera ray as its screen counterpart.
        depthTransform.makeScale(depthScale, depthScale, depthScale);
        depthTransform.setPosition(depthTranslation.copy(eye).multiplyScalar(1 - depthScale));
        exteriorTransform.multiplyMatrices(phoneInverse, depthTransform).multiply(standingTransform);
        exteriorBasePlane.copy(baseClipPlane).applyMatrix4(depthTransform);

        clipPlane.setFromCoplanarPoints(eye, joinLeft, joinRight);
        leftPlane.setFromCoplanarPoints(eye, joinLeft, aboveDisplay.copy(joinLeft).add(WORLD_UP));
        rightPlane.setFromCoplanarPoints(eye, aboveDisplay.copy(joinRight).add(WORLD_UP), joinRight);
        if (clipPlane.normal.y > 0) {
          leftPlane.negate();
          rightPlane.negate();
        } else {
          clipPlane.negate();
        }
        setScreenPass(false);
      },
    };
  };
}
