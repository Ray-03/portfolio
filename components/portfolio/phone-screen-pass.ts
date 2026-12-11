import { useFrame } from "@react-three/fiber";
import { useFBO } from "@react-three/drei";
import { type RefObject, useLayoutEffect, useMemo, useRef } from "react";
import {
  type Box3,
  DataTexture,
  type Group,
  LinearFilter,
  Matrix4,
  type Mesh,
  PerspectiveCamera,
  type Plane,
  SRGBColorSpace,
  Vector3,
} from "three";
import { placePhoneDisplayRoom, type PhoneDisplayFit } from "./phone-display-fit";
import type { PhoneSubjectFrame } from "./phone-framing";
import { MAIN_LAYER, SCREEN_LAYER, mountScreenTexture } from "./phone-screen-materials";

const SCREEN_TEXTURE_WIDTH = 256;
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

export type PhoneSceneBackdrop = (display: Box3) => PhoneSubjectFrame & {
  clippingPlanes: Plane[];
  setScreenPass: (active: boolean) => void;
  place: (phoneTransform: Matrix4, eye: Vector3, screenFacing: boolean) => void;
};

export function usePhoneScreenPass({
  backdrop,
  display,
  emergence,
  exteriorMeshes,
  roomRef,
  screen,
}: {
  backdrop: ReturnType<PhoneSceneBackdrop> | undefined;
  display: PhoneDisplayFit;
  emergence: RefObject<number>;
  exteriorMeshes: RefObject<Mesh[]>;
  roomRef: RefObject<Group | null>;
  screen: Mesh;
}) {
  const { screenBounds, screenSize, screenToParent, localPlane, worldPlane } = display;
  const screenTexture = useFBO(
    SCREEN_TEXTURE_WIDTH,
    Math.round((SCREEN_TEXTURE_WIDTH * screenSize.y) / screenSize.x),
  );
  const screenCameraRef = useRef<PerspectiveCamera>(null);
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

  useFrame(({ camera, gl, scene }) => {
    const room = roomRef.current;
    const parent = room?.parent;
    const screenCamera = screenCameraRef.current;
    if (!room || !parent || !screenCamera) return;

    const progress = emergence.current;
    placePhoneDisplayRoom(room, display, progress);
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
    }
  }, -0.5);
}
