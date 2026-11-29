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

## Stage 2: layout and HTML parallax (not yet approved)
Make phone and About typography feel like one composition, with relative movement derived from the same scroll MotionValue. Review existing sticky layout, section height, Canvas dimensions and desktop/mobile arrangement. No second scroll listener. Avoid excessive scaling to compensate for layout. This is where actual page-level parallax will be developed.

## Stage 3: visual refinement (not yet approved)
Refine lighting, depth, screen fidelity and transitions; introduce camera movement only if justified visually. Hand-off to next section is optional design, not confirmed reference behavior.

## Stage 4: responsiveness, accessibility, performance (not yet approved)
Review mobile framing, sticky behavior, prefers-reduced-motion fallback, Canvas DPR and resource lifecycle. Do not dispose shared useGLTF/useTexture cached geometry/materials/textures. Dispose only explicitly owned resources when appropriate; a cloned scene graph does not automatically own cloned geometry or materials.

## Acceptance
Actual browser checks at 0,10,25,40,50,60,75,90,100% progress where possible. Full phone visible; screen faces background at endpoints; portrait visible and correctly aligned in middle; no clipping, snapping, autonomous motion, or reverse-scroll errors. Test rapid and slow scrolling and reload at nonzero progress. Run available relevant type/lint/build checks; report limitations honestly. User visual approval gates progression.
