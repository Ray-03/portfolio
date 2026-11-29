# Portfolio smartphone experience — conversation handoff

## Goal
Improve an existing developer portfolio's About section into a premium, cinematic, scroll-driven 3D smartphone experience. The phone should feel integrated into the page rather than like a small isolated turntable demo. The reference video informs perspective, multi-axis rotation, pacing and composition; it is not a requirement to reproduce human interaction.

## User decisions (authoritative)
- The phone screen initially faces the background, rotates to face the viewer for an extended showcase, and rotates to face the background again: BACK → FRONT → BACK. Retain one continuous full yaw cycle; the earlier suggestion to eliminate 360-degree rotation was rejected.
- The portfolio scroll sequence uses the existing phone GLB and portrait image. The photo appears on the physical display while facing the viewer.
- The user separately authorized a static 3D out-of-bounds proof using `public/models/counter-strike-CT.glb` in place of the earlier astronaut test proposal. The supplied file contains a spacesuited character. The proof is isolated from the portfolio scroll sequence and stops at multi-angle visual review.
- Keep existing Framer Motion + React Three Fiber stack; no GSAP or new dependencies for this work.
- Work in small stages and wait for user visual approval before progressing.

## Repository details from prior Cline audit (verify against current files)
- Next.js 16, React Three Fiber, drei, Three.js, Framer Motion.
- `components/portfolio/phone-scroll.tsx`: About section, `useScroll`, MotionValue `scrollYProgress`, sticky container, lazy Canvas mount; historical section height 240vh and scroll offsets `["start start", "end end"]`.
- `components/portfolio/phone-canvas.tsx`: PhoneRig and Canvas; historical camera position `[0,0,0.4]`, FOV 32, DPR `[1,1.75]`, transparent Canvas; loads GLB and binds portrait texture.
- The old CSS phone mockup in `components/portfolio/phone-frame.tsx` was removed after checking the current import graph. The portfolio uses the 3D phone path and its loading placeholder.
- `components/portfolio/home-view.tsx`: places PhoneScroll between hero and proof/work sections.
- `public/models/phone.glb`: prior GLB parse reported `smartphone` group with `body` and `screen` meshes, no `pop` GLB node. This does not establish whether a separate JSX `pop` mesh existed.
- `public/portrait.png`: intended screen image.
- Prior implementation used `root.rotation.y = degToRad(180 + p * 360)`, fixed -22-degree roll, sine scale pulse and frame-dependent progress damping. Stage 1 attempted to replace these with intentional keyframes.

## Visual references
Expected local paths (check existence; do not invent observations):
- `references/phone-parallax-target.mp4`: original upload `Screen Recording 2026-11-25 152419 - Trim.mp4`; reported 436x866, 30 fps, about 4.2s.
- `references/portfolio-current.mp4`: original baseline upload `20261125-0826-41.7619050.mp4`.
- `references/screen-clipping.png`: screenshot showing phone bottom cut by a straight horizontal edge.
- `references/black-screen.png`: screenshot showing front-facing phone with black display.
- `references/black-screen-latest.png`: latest screenshot showing intact phone at one position but black display even in light theme.

Prior Cline audit inspected only some video frames. Around 1s (~24% of duration), the phone was reported upright and facing camera. Later reference behavior was not reliably established by that audit. Video timestamps are not measured scroll progress. The user's explicit BACK → FRONT → BACK requirement takes priority. Inspect the supplied videos/frames yourself if needed and possible.

## Handoff limitations
This is a distilled conversation handoff, not a full transcript or a live connection to ChatGPT. Current source code, Git history, actual local file availability and visual behavior must be verified in the IDE. Do not treat a prior assistant's hypotheses as proven root causes.
