"use client";

import { cancelFrame, frame } from "framer-motion";
import { type RefObject, useEffect } from "react";

const WHEEL_DURATION = 180;
const MAX_FRAME_TIME = 20;
const TURN_STEPS = 24;
const MAX_TURN_STEP_PX = 8;

function hasLocalWheelTarget(event: WheelEvent, root: Element) {
  for (const node of event.composedPath()) {
    if (node === root || node === document.body) break;
    if (!(node instanceof Element)) continue;
    if (node.matches("input, textarea, select, [contenteditable]:not([contenteditable='false'])")) return true;
    if (node.scrollHeight > node.clientHeight && /^(auto|scroll|overlay)$/.test(getComputedStyle(node).overflowY)) {
      return true;
    }
  }
  return false;
}

export function HomeWheelScroll({ turnTrack, turnStartOffset, turnEndOffset }: {
  turnTrack: RefObject<HTMLDivElement | null>;
  turnStartOffset: number;
  turnEndOffset: number;
}) {
  useEffect(() => {
    const scrollRoot = document.scrollingElement;
    if (!scrollRoot) return;
    const root = scrollRoot;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listeners = new AbortController();
    let animating = false;
    let previousY = window.scrollY;
    let start = previousY;
    let target = start;
    let elapsed = 0;
    let turnStart = 0;
    let turnEnd = 0;
    let turnStep = 1;

    function stop() {
      animating = false;
      cancelFrame(advance);
    }

    function paceTurn(requested: number) {
      if (requested > previousY && previousY < turnEnd && requested > turnStart) {
        return Math.min(requested, turnEnd, Math.max(turnStart, previousY) + turnStep);
      }
      if (requested < previousY && previousY > turnStart && requested < turnEnd) {
        return Math.max(requested, turnStart, Math.min(turnEnd, previousY) - turnStep);
      }
      return requested;
    }

    function advance({ delta }: { delta: number }) {
      if (Math.abs(window.scrollY - previousY) > 1) {
        stop();
        return;
      }

      // Avoid a large position jump when a frame runs late.
      elapsed += Math.min(delta, MAX_FRAME_TIME);
      const progress = Math.min(1, elapsed / WHEEL_DURATION);
      const eased = 1 - (1 - progress) ** 2;
      const requested = Math.round(start + (target - start) * eased);
      const y = paceTurn(requested);
      if (y !== requested) {
        // Rebase the easing clock to the paced position so the skipped distance stays pending.
        const covered = (y - start) / (target - start);
        elapsed = WHEEL_DURATION * (1 - Math.sqrt(1 - covered));
      }
      if (y !== previousY) {
        window.scrollTo({ top: y, behavior: "instant" });
        previousY = y;
      }
      if (y === Math.round(target)) stop();
    }

    function onWheel(event: WheelEvent) {
      const { deltaMode, deltaY, deltaX } = event;
      if (
        event.defaultPrevented || !event.cancelable ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        !deltaY || Math.abs(deltaX) >= Math.abs(deltaY) || hasLocalWheelTarget(event, root)
      ) {
        stop();
        return;
      }

      const unit = deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : deltaMode === WheelEvent.DOM_DELTA_PAGE ? root.clientHeight : 1;
      const delta = deltaY * unit;
      const y = window.scrollY;
      const queued = animating && Math.abs(previousY - y) <= 1 && Math.sign(target - y) === Math.sign(delta);
      const next = Math.max(0, Math.min(root.scrollHeight - root.clientHeight, (queued ? target : y) + delta));
      const track = turnTrack.current?.getBoundingClientRect();
      turnStart = track ? Math.max(0, Math.floor(y + track.top - turnStartOffset)) : 0;
      turnEnd = track ? Math.max(turnStart, Math.ceil(y + track.bottom - turnEndOffset)) : 0;
      turnStep = Math.min(MAX_TURN_STEP_PX, Math.max(1, Math.floor((turnEnd - turnStart) / TURN_STEPS)));
      const crossesTurn = Math.max(y, next) > turnStart && Math.min(y, next) < turnEnd;
      if (next === y || (motion.matches && !crossesTurn)) {
        stop();
        return;
      }

      event.preventDefault();
      start = previousY = y;
      target = next;
      elapsed = 0;
      if (!animating) {
        animating = true;
        // Update the document before Framer Motion reads its scroll position.
        frame.setup(advance, true);
      }
    }

    const { signal } = listeners;
    window.addEventListener("wheel", onWheel, { passive: false, signal });
    for (const event of ["keydown", "pointerdown", "blur", "hashchange", "popstate"]) {
      window.addEventListener(event, stop, { signal });
    }
    motion.addEventListener("change", stop, { signal });
    return () => {
      listeners.abort();
      stop();
    };
  }, [turnTrack, turnStartOffset, turnEndOffset]);

  return null;
}
