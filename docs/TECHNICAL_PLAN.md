# Technical plan — approved direction

## Stage 1: smartphone choreography
Use existing Framer Motion MotionValue, read `progress.get()` inside `useFrame`, with deterministic clamped progress mapping. Same progress = same transform, forward/reverse, at rest and on reload. Keep fixed camera initially. No competing scroll source, time-based float, opacity effects, generic sine scale pulse, or frame-dependent accumulator. If smoothing later proves necessary use one delta-time-aware shared smoothing strategy, not multiple competing controllers.

Preserve BACK → FRONT → BACK, one continuous yaw cycle. Verify actual GLB front orientation and pivot; conceptual unwrapped yaw 180 → 360 → 540 degrees only if model orientation supports it. Coordinate pitch, roll, position, scale; avoid shortest-path shortcuts or angle wrapping that reverses direction. Interpolation should be continuous and avoid unnecessary stops at every keyframe. Keep screen and body attached to the same transform hierarchy.

Proposed visual checkpoints (not measured reference scroll positions):
| Progress | Desired behavior |
| --- | --- |
| 0% | Screen faces background; controlled 3D tilt |
| 10% | Screen reveal begins |
| 25% | Nearly upright, viewer-facing |
| 40% | Prominent front-facing showcase |
| 50–60% | Controlled perspective, screen legible |
| 75% | Rotate away |
| 90% | Approach back-facing |
| 100% | Screen faces background |

Allocate more scroll distance to the front-facing showcase. Keep phone fully in Canvas, use actual bounds/pivot/frustum rather than arbitrary scale/translation. Distinguish Canvas centering from viewport centering. Stage 1 changes primarily `phone-canvas.tsx`.

## Stage 1.1 — regression repair

Restore the portrait on the physical display and verify clipping across progress under the existing choreography. CURRENT_STATUS.md records the completed browser checks and the separate approval gate.

## Standalone 3D out-of-bounds proof

Use the development route `/en/phone-oob` to review one static composition at yaw angles 0°, 15°, 30°, 45°, 60°, 90° and 180°. Mount the character in the existing phone rig with its authored pose. Derive the waist anchor, scale and clipping surface from the display geometry. The opaque phone geometry provides rear occlusion. Character asset selection, orientation and fit live in a separate adapter.

Visual approval gates any further work. The 66 MB source asset is temporary. Evaluate a character-only export and texture compression after approval.

## Stage 2 — scroll parallax and unified proof of work

The user requested relative movement between the intro and phone, a projectile that follows the prop's muzzle axis toward the left side of the viewport, and one achievement and proof section after the shot. Drive the intro offset, phone offset and existing turn with the same scroll MotionValue. Widen the Canvas while keeping the phone centered on its layout column. Render each achievement once, next to the corresponding case-study link, and keep those links in the server HTML. Visual review remains pending.

Trigger the supplied bullet GLB when the phone track reaches 100%, with the phone and profile fully visible. Keep the Canvas sticky through the flight range. Scroll moves the bullet left along the muzzle axis toward the camera, increases its apparent size and carries the entire model past the viewport edge. Reveal PropertyLimBrothers, Trainge and Shopee at 64%, 77% and 90% of that range. Position the proof section within view during the flight and keep the endpoint reachable when the chat terminal is absent. With reduced motion, hold the enlarged projectile near the muzzle and keep all proof links available.

End the 220° yaw sweep at 40° past front for the scroll-driven shot. Complete emergence at that pose and limit the apparent growth of the bullet as it approaches the camera.

After launch, fade the profile copy and rendered phone assembly together from 22% to 66% of the flight track. Composite the phone and bullet separately during the fade so the bullet stays solid. Restore the phone and copy on reverse scroll. A scene failure restores the copy. Contact links and asset credits stay visible.

Place Skills immediately under the profile contact links in the intro column. Let the column scroll beside the sticky phone on desktop and apply the intro parallax and fade to Skills. Measure the column height so shorter desktop viewports can reach the last skills or credentials row before the shot. Spread the 220° yaw proportionally over the full pre-shot scroll range.

Place the Dust II courtyard and the posed character under one shared group. Align a flat point in the courtyard with the measured boot soles, then render the entire interior with the existing off-axis display camera and a shared depth buffer. Advance the group along the screen normal during emergence so each boot keeps its position relative to the floor. The corridor wallpaper remains available while the GLB loads and if it fails.

## Stage 3: visual refinement (not yet approved)
Refine lighting, depth, screen fidelity and transitions; introduce camera movement only if justified visually. Hand-off to next section is optional design, not confirmed reference behavior.

## Stage 4: responsiveness, accessibility, performance (not yet approved)
Review mobile framing, sticky behavior, prefers-reduced-motion fallback, Canvas DPR and resource lifecycle. Do not dispose shared useGLTF/useTexture cached geometry/materials/textures. Dispose only explicitly owned resources when appropriate; a cloned scene graph does not automatically own cloned geometry or materials.

## Acceptance
Actual browser checks at 0,10,25,40,50,60,75,90,100% progress where possible. Full phone visible; screen faces background at endpoints; portrait visible and correctly aligned in middle; no clipping, snapping, autonomous motion, or reverse-scroll errors. Test rapid and slow scrolling and reload at nonzero progress. Run available relevant type/lint/build checks; report limitations honestly. User visual approval gates progression.
