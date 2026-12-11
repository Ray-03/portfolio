"use client";

import { type RefObject, useLayoutEffect, useMemo, useRef } from "react";
import { type Group, type Mesh, type Object3D } from "three";
import { fitPhoneDisplay, type PhoneOobFit } from "./phone-display-fit";
import type { PhoneSubjectFrame } from "./phone-framing";
import { mountScreenModel } from "./phone-screen-materials";
import { usePhoneScreenPass, type PhoneSceneBackdrop } from "./phone-screen-pass";

export type PhoneDisplayProps = {
  phone: Group;
  screen: Mesh;
  emergence: RefObject<number>;
  subjectFrameRef: RefObject<PhoneSubjectFrame[]>;
};

export function PhoneOob({
  phone,
  screen,
  emergence,
  subjectFrameRef,
  subject,
  fit,
  fitBackdrop,
  baseColorGain = 1,
}: PhoneDisplayProps & {
  subject: Object3D;
  fit: PhoneOobFit;
  fitBackdrop?: PhoneSceneBackdrop;
  baseColorGain?: number;
}) {
  const roomRef = useRef<Group>(null);
  const exteriorMeshes = useRef<Mesh[]>([]);
  const display = useMemo(() => fitPhoneDisplay(phone, screen, subject, fit), [fit, phone, screen, subject]);
  const { model, screenBounds, subjectBounds, worldPlane } = display;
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

  usePhoneScreenPass({ backdrop, display, emergence, exteriorMeshes, roomRef, screen });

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

  return (
    <>
      <group ref={roomRef} name="PhoneScreenRoom">
        <primitive object={model} />
      </group>
      {backdrop && <primitive object={backdrop.room} />}
    </>
  );
}
