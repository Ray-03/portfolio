import assert from "node:assert/strict";
import { test } from "node:test";
import { Box3, BoxGeometry, Group, Matrix4, Mesh, MeshBasicMaterial, PerspectiveCamera, Plane, PlaneGeometry, Texture, Vector3 } from "three";
import { fitPhoneDisplay, placePhoneDisplayRoom } from "@/components/portfolio/phone-display-fit";
import { createPhoneFraming, getPhoneCameraDistance, getPhoneTurnProgress, PHONE_CAMERA_FOV, PHONE_MIN_CAMERA_DISTANCE, setPhonePose } from "@/components/portfolio/phone-framing";
import { mountScreenModel, mountScreenTexture, SCREEN_LAYER } from "@/components/portfolio/phone-screen-materials";

test("phone turn progress clamps, advances monotonically, and holds the showcase pose", () => {
  const progress = [-1, 0, 0.1, 0.4, 0.7, 0.79, 0.8, 1, 2].map(getPhoneTurnProgress);
  assert.equal(progress[0], 0);
  assert.equal(progress[1], 0);
  assert.ok(progress[3] > 0 && progress[3] < 1);
  assert.ok(progress[5] < 1);
  assert.deepEqual(progress.slice(6), [1, 1, 1]);
  assert.deepEqual(progress, [...progress].sort((first, second) => first - second));
});

test("the pose at a given scroll position is the same after reversing the turn", () => {
  const root = new Group();
  const startReveal = setPhonePose(root, 0);
  const startYaw = root.rotation.y;
  const middleReveal = setPhonePose(root, 0.9);
  const middlePose = root.matrix.clone();
  const endReveal = setPhonePose(root, 1);
  assert.equal(startReveal, 0);
  assert.ok(middleReveal > startReveal && middleReveal < endReveal);
  assert.equal(endReveal, 1);
  assert.ok(root.rotation.y > startYaw);
  assert.equal(setPhonePose(root, 0.9), middleReveal);
  assert.ok(root.matrix.equals(middlePose));
});

test("framing accounts for an emerged subject and restores its zoom when hidden", () => {
  const viewport = { left: 0, width: 1200, height: 800, anchorWidth: 400, anchorHeight: 600 };
  const size = { width: viewport.width, height: viewport.height };
  const distance = getPhoneCameraDistance(viewport);
  assert.ok(distance > PHONE_MIN_CAMERA_DISTANCE);
  assert.equal(getPhoneCameraDistance({ ...viewport, anchorWidth: 1000 }), PHONE_MIN_CAMERA_DISTANCE);

  const camera = new PerspectiveCamera(PHONE_CAMERA_FOV, size.width / size.height, 0.01, 10);
  camera.position.z = distance;
  const frame = createPhoneFraming(new Mesh(new BoxGeometry(0.09, 0.18, 0.01)));
  const phoneRoot = new Group();
  setPhonePose(phoneRoot, 1);
  frame(camera, size, viewport, phoneRoot, 1, []);
  const baselineZoom = camera.zoom;
  assert.ok(Number.isFinite(baselineZoom) && baselineZoom > 0);

  const room = new Group();
  const bounds = new Box3(new Vector3(0.25, -0.05, -0.03), new Vector3(0.8, 0.05, 0.03));
  const subject = { room, bounds, clipPlane: new Plane(new Vector3(0, 0, 1), 0) };
  frame(camera, size, viewport, phoneRoot, 1, [subject]);
  assert.ok(camera.zoom > 0 && camera.zoom < baselineZoom);

  room.visible = false;
  frame(camera, size, viewport, phoneRoot, 1, [subject]);
  assert.equal(camera.zoom, baselineZoom);
});

test("the fitted display subject starts behind the glass and emerges at full scale", () => {
  const phone = new Group();
  const screen = new Mesh(new PlaneGeometry(2, 4));
  screen.position.set(0.2, 0.3, 0.1);
  phone.add(screen);
  const subject = new Mesh(new BoxGeometry(6, 6, 2));
  const display = fitPhoneDisplay(phone, screen, subject, {
    waistPosition: [0, 0, 0],
    pitch: 0,
    yaw: 0,
    torsoToScreenHeight: 0.5,
    waistAtScreenHeight: 0.4,
    emergedDepthToScreenWidth: 0.5,
    emergedOffsetToScreenWidth: 0.25,
  });

  assert.ok(Math.abs(display.screenSize.x - 2) < 1e-9);
  assert.ok(Math.abs(display.screenSize.y - 4) < 1e-9);
  assert.ok(display.entryScale > 0 && display.entryScale < 1);
  assert.ok(Math.abs(display.localPlane.distanceToPoint(display.screenCenter)) < 1e-9);

  const room = new Group();
  placePhoneDisplayRoom(room, display, 0);
  const entryPose = room.matrix.clone();
  assert.ok(room.position.z + display.subjectBounds.max.z * room.scale.z < display.screenBounds.max.z);
  placePhoneDisplayRoom(room, display, 1);
  assert.equal(room.scale.x, 1);
  assert.equal(room.position.x, display.endOffsetX);
  assert.ok(room.position.z > display.screenBounds.max.z);
  placePhoneDisplayRoom(room, display, 0);
  assert.ok(room.matrix.equals(entryPose));
});

test("unmounting the screen texture restores original geometry and material", () => {
  const geometry = new PlaneGeometry(2, 4);
  const material = new MeshBasicMaterial();
  const screen = new Mesh(geometry, material);
  const bounds = new Box3(new Vector3(-1, -2, 0), new Vector3(1, 2, 0));
  const texture = new Texture();
  const restore = mountScreenTexture(screen, new Matrix4(), bounds, bounds.getSize(new Vector3()), texture);

  assert.notEqual(screen.geometry, geometry);
  assert.notEqual(screen.material, material);
  assert.equal(screen.material.map, texture);
  restore();
  assert.equal(screen.geometry, geometry);
  assert.equal(screen.material, material);
});

test("unmounting the screen model restores the shared materials and each mesh's layers", () => {
  const geometry = new BoxGeometry();
  const material = new MeshBasicMaterial();
  const first = new Mesh(geometry, material);
  const second = new Mesh(geometry, [material]);
  second.layers.set(2);
  const model = new Group().add(first, second);
  const planes = [new Plane(new Vector3(0, 0, 1), 0)];

  const display = mountScreenModel(model, planes);
  assert.notEqual(first.material, material);
  assert.equal(first.material, second.material[0]);
  assert.equal(first.material.clippingPlanes, planes);
  assert.equal(material.clippingPlanes, null);
  assert.ok(first.layers.isEnabled(SCREEN_LAYER));
  assert.ok(second.layers.isEnabled(SCREEN_LAYER));
  assert.deepEqual(display.exterior, [first]);

  display.restore();
  assert.equal(first.material, material);
  assert.equal(second.material[0], material);
  assert.equal(first.layers.mask, 1);
  assert.equal(second.layers.mask, 1 << 2);
});
