"use client";

import dynamic from "next/dynamic";
import { Component, useLayoutEffect, useRef, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";

const PhoneSequence = dynamic(() => import("./phone-canvas").then((module) => module.PhoneSequence), {
  ssr: false,
});

export type PhoneSceneStatus = "idle" | "loading" | "ready" | "unavailable";
export type PhoneSceneTargets = {
  intro: RefObject<HTMLDivElement | null>;
  track: RefObject<HTMLDivElement | null>;
};

type Attachment = PhoneSceneTargets & {
  slot: HTMLDivElement;
  onStatus: (status: PhoneSceneStatus) => void;
};

type HostState = {
  container?: HTMLDivElement;
  attachment?: Attachment;
  status: PhoneSceneStatus;
};

const initialState: HostState = { status: "idle" };
let state = initialState;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function publish(next: HostState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function getSnapshot() {
  return state;
}

export function hasPhoneScene() {
  return Boolean(state.container);
}

export function afterPhoneSceneSettles(callback: () => void) {
  const notify = () => {
    if (state.status !== "ready" && state.status !== "unavailable") return;
    unsubscribe();
    callback();
  };
  const unsubscribe = subscribe(notify);
  notify();
  return unsubscribe;
}

export function attachPhoneScene(attachment: Attachment) {
  const container = state.container ?? document.createElement("div");
  container.className = "relative flex h-full w-full items-center justify-center";
  const status = state.status === "idle" ? "loading" : state.status;
  publish({ container, attachment, status });
  attachment.onStatus(status);

  return () => {
    if (state.attachment === attachment) publish({ ...state, attachment: undefined });
  };
}

function setStatus(status: PhoneSceneStatus) {
  publish({ ...state, status });
  state.attachment?.onStatus(status);
}

function markReady() {
  setStatus("ready");
}

class PhoneSceneBoundary extends Component<{ children: ReactNode }, { unavailable: boolean }> {
  state = { unavailable: false };

  static getDerivedStateFromError() {
    return { unavailable: true };
  }

  componentDidCatch() {
    setStatus("unavailable");
  }

  render() {
    return this.state.unavailable ? null : this.props.children;
  }
}

export function PhoneSceneHost() {
  const { attachment, container } = useSyncExternalStore(subscribe, getSnapshot, () => initialState);
  const parking = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!container) return;
    const parent = attachment?.slot ?? parking.current;
    parent?.append(container);
  }, [attachment, container]);

  return (
    <>
      <div ref={parking} hidden />
      {container && createPortal(
        <PhoneSceneBoundary>
          <PhoneSequence targets={attachment} onSceneReady={markReady} />
        </PhoneSceneBoundary>,
        container,
      )}
    </>
  );
}
