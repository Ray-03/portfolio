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

Drive the intro offset and phone turn with the existing scroll MotionValue. The Canvas spans the viewport while the phone stays centered on its layout column. Render each achievement once alongside the corresponding case-study link and keep those links in the server HTML. Visual review remains pending.

On the homepage, ease vertical wheel input through the document scroll position with bounded animation-frame advances. Apply each step in Framer Motion's setup phase before its scroll measurements. Inside the measured phone turn, cap each document update at 8 CSS px or one twenty-fourth of the turn's scroll range, whichever is smaller. Accumulate wheel steps in the same direction and start a reversal from the visible position. Use native input for nested scroll areas, controls and modified wheel gestures. Under Reduced Motion, pace wheel steps that intersect the phone turn and use native wheel input elsewhere.

Trigger the supplied cartridge GLB when the phone track reaches 100% and the reader enters the flight track, with the phone and profile fully visible. Start with the small cartridge's tip at the prop opening and advance along the prop's axis. Remap the first portion of the flight track to give the departure more scroll distance. Start tracking laterally after 9% of model flight progress. Gradually add 6° of yaw toward the viewer by 75% while keeping the cartridge angled left. Keep the model at a fixed scale as it approaches the camera and fits between the callouts. Use the remapped scroll progress for the model, profile fade and proof reveals. Fade in PropertyLimBrothers, Trainge and Shopee from 39%, 57% and 75% of the showcase range. Connect each callout to a point projected from the rotated model.

After the showcase, use the last quarter of the flight track to continue the cartridge's approach past the left side of the camera. Fade the connectors at the start of this continuation and keep the case-study links visible until the sticky composition scrolls away. Use a closer near plane only for the final draw during this phase. The cartridge's position and the connector opacity follow scroll in either direction. Both motion preferences use the full scroll range. Reduced Motion skips the intro translation. Use the normal-flow links if the GLB is unavailable.

Drive the 228° yaw sweep, tilt, scale and emergence directly from document scroll progress. The phone ends at 48° past front and rolls left on the mirrored canvas as the prop emerges. Apply an independent −17° yaw to the fitted character and its attached prop around the phone's up axis after correcting the boot pose. Recalculate the ground contacts for that fit. The cartridge takes its launch heading from the adjusted prop.

After launch, fade the profile copy and rendered phone assembly together from 22% to 66% of the flight track. Composite the phone and bullet separately during the fade so the bullet stays solid. Restore the phone and copy on reverse scroll. A scene failure restores the copy. Contact links and asset credits stay visible.

Place Tech Stack between the profile contact links and Skills in the intro column. Use labeled, locally served technology logos in a responsive grid. Let the column scroll beside the sticky phone on desktop and apply the intro parallax and fade to Tech Stack and Skills. Use the Skills heading to set the end of the desktop turn, aiming to finish with the heading in the upper third of the viewport. Give the full intro enough room for its last row to be visible before the flight. On stacked mobile layouts, keep the turn tied to the phone's own track so the additional content scrolls in normal flow above the scene.

Place the Dust II courtyard and the posed character under one shared group. Align a flat point in the courtyard with the measured boot soles, then render the entire interior with the existing off-axis display camera and a shared depth buffer. Draw the fully retracted subject through the display camera and include it in the main camera once emergence starts. Reuse the display render when the eye, phone transform, interior position and backdrop match. Advance the group toward the glass with a lateral offset calibrated to the display opening. The shared transform keeps the boots and courtyard aligned as the prop crosses the glass. The corridor wallpaper remains available while the GLB loads and if it fails.

## Stage 3: visual refinement (not yet approved)
Refine lighting, depth, screen fidelity and transitions; introduce camera movement only if justified visually. Hand-off to next section is optional design, not confirmed reference behavior.

## Stage 4: responsiveness, accessibility, performance (not yet approved)
Review mobile framing, sticky behavior, prefers-reduced-motion fallback, Canvas DPR and resource lifecycle. Do not dispose shared useGLTF/useTexture cached geometry/materials/textures. Dispose only explicitly owned resources when appropriate; a cloned scene graph does not automatically own cloned geometry or materials.

## Acceptance
Actual browser checks at 0,10,25,40,50,60,75,90,100% progress where possible. Full phone visible; screen faces background at endpoints; portrait visible and correctly aligned in middle; no clipping, snapping, autonomous motion, or reverse-scroll errors. Test rapid and slow scrolling and reload at nonzero progress. Run available relevant type/lint/build checks; report limitations honestly. User visual approval gates progression.
