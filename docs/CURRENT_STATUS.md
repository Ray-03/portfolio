# Current status — 2026-11-29

## GLB projectile at the end of the phone scroll — visual review pending

- The user asked for the bullet GLB to leave the gun at the bottom of the scroll. `phone-canvas.tsx` triggers one shot at 100% of the phone section's scroll track, while the prop is still visible and the turn is settled. Scrolling back below 96% rearms it.
- `phone-bullet.tsx` loads the supplied `public/models/bullet.glb`, aligns its tip and forward axis to the prop's muzzle marker, and animates it toward the visible left Canvas edge in the same WebGL scene. The render instance uses a warm emissive fill for contrast against the dark page. The supplied GLB bytes were preserved.
- `phone-proof-trail.tsx` starts the existing achievement fade after the GLB flight finishes. Reduced motion and a failed model request reveal the achievements without the flight. `phone-character-credit.tsx` and `hero-decree.tsx` show the model credit and CC BY-NC 4.0 license embedded in the supplied asset.
- Headless Chromium verified the muzzle-aligned launch, leftward flight, achievement order and reverse-scroll rearm at 1440 × 900, 390 × 844, 320 × 568 and 667 × 375. No projectile appeared before the endpoint. Reduced motion, a blocked GLB request and the standalone preview also passed. TypeScript, changed-file ESLint and `git diff --check` passed. The production build stopped at the existing `next/font` downloads because Google Fonts was unreachable from this environment. Next is visual review in `/en`. [Desktop flight](../coverage/phone-bullet-qa/flight-1440.png), [mobile flight](../coverage/phone-bullet-qa/flight-390.png), [achievement reveal](../coverage/phone-bullet-qa/end-1440.png), [verification](../coverage/phone-bullet-qa/verification.json)

## Repository cleanup

- Removed `components/portfolio/phone-frame.tsx`, the retired CSS mockup. The current TypeScript import graph had no references to it. Updated the historical component note in `PROJECT_CONTEXT.md` and removed the generated `tsconfig.tsbuildinfo` cache.
- Moved 73 superseded QA captures, one-off probes, draft previews and logs out of the workspace. The SHA-256-verified recovery copies are in `%TEMP%/portofolio-cleanup-2026-11-29-ff34ee8b`. The recorded screenshots, measurements, verification scripts and reference recordings are available for visual review.
- TypeScript with incremental caching disabled and `git diff --check` passed. The four locale home pages and `/en/phone-oob` returned HTTP 200. Range requests confirmed valid headers for the three GLBs, corridor wallpaper, retained portrait and Basis transcoder.
- The four historical links under `coverage/phone-225-qa` were already missing from this checkout. The next step is the pending visual review of the achievement reveal.

## End-of-track achievement reveal — visual review pending

- The user asked for one visual shot to the left at the end of the phone scroll, followed by a fade-in of achievements based on the current CV and LinkedIn. `phone-scroll.tsx` leaves a 48 CSS px sticky hold after the timeline ends. `phone-canvas.tsx` triggers the sequence once both the 225° turn has settled and the scroll timeline has ended, and rearms below 96% progress. `phone-proof-trail.tsx` runs one independent flight and a staggered text reveal. The projectile is hidden in reduced-motion mode.
- The current CV supplied 600,000+ property records and virtualized rendering at PropertyLimBrothers, 1,400 to 3,500 indexed products at Trainge, and a TypeScript mini-game reaching 60 FPS at Shopee. The public LinkedIn search extract corroborated the property analytics scale and Trainge outcomes and included a recommendation describing adoption by the PropertyLimBrothers sales team. It listed Trainge as current, while the CV ended the listed full-time role in October 2026. No employer dates were inferred from the discrepancy. [LinkedIn public listing](https://id.linkedin.com/in/richard-rinaldy-981818195/in)
- `home-view.tsx`, `compose-home.ts`, `types.ts`, and the four locale dictionaries feed the achievement copy to the overlay. The property analytics case includes dataset scale and virtualization. `compose-work.ts` displays the Shopee mini-game as separate work on the existing article, keeping the details accessible without the effect. Stale View Projects JSX was removed to match the already-removed localized label and avoid a TypeScript error.
- Chromium verified the endpoint trigger, leftward travel, fade order, reverse-scroll rearm and reduced-motion fallback at desktop and mobile sizes including landscape. The case-study additions were verified in the initial HTML in all four locales. The production build, TypeScript, targeted ESLint and `git diff --check` passed. Physical device timing remains unmeasured. The next task is visual review and, if available, adding how the project metrics were measured. [Desktop](../coverage/phone-achievements-qa/end-1440.png), [mobile](../coverage/phone-achievements-qa/end-390.png), [verification](../coverage/phone-achievements-qa/verification.json)

## Simplified View Projects link

- The user requested removal of the circular RR emblem. `hero-decree.tsx` renders the localized View Projects text link directly, and the unused `royal-seal.tsx` component was removed. TypeScript, `git diff --check`, and the `/en` HTML check passed. Visual review remains pending.

## Case studies alongside the phone and SEO cleanup — visual review pending

- The user asked to use the scroll space for useful content, improve SEO, and remove unnecessary data. `home-view.tsx`, `hero-decree.tsx`, and `phone-scroll.tsx` place one project list beneath the intro and alongside the sticky phone on desktop. Narrow screens show the list after the phone. The mobile canvas is 128 CSS px shorter at 390 × 844, which brings the next heading into view during the first company cue.
- The four locale dictionaries describe each project contribution and its main result in plain language. Direct case-study links appear in the initial HTML. `compose-home.ts`, `types.ts`, `phone-canvas.tsx` and `phone-proof-trail.tsx` share the same project source and pass only company names to the animation. The superseded `codex-archives.tsx`, filters, decorative numbering, RPG ratings in `richard-data.ts`, homepage GPA, unused dictionary fields, and duplicated impact block in `work-article.tsx` were removed. `compose-work.ts` still includes the existing case-study result and evidence sections.
- Homepage descriptions now summarize the three topics in each locale. `sitemap.ts` drops automatically refreshed modification dates and unused frequency and priority hints. Server HTML confirmed three descriptive project links per locale, distinct titles for all 12 localized detail pages, and 16 sitemap URLs. Chromium verified desktop and mobile at four sizes, the first company cue, and the View Projects and case-study links. [Desktop](../coverage/content-seo-qa/scroll-1440.png), [mobile](../coverage/content-seo-qa/scroll-390.png), [verification](../coverage/content-seo-qa/verification.json)
- The production build, TypeScript, targeted ESLint and `git diff --check` passed. The local `NEXT_PUBLIC_SITE_URL` is unset and deployed canonical URLs and indexing could not be verified. The next task is review of the revised home copy. If measurement notes are available to share, add them to the case studies.

## Shorter scroll to the phone turn — visual review pending

- The user reported having to scroll too far before seeing the phone turn and asked whether the gap needed more information. `phone-scroll.tsx` starts the existing scroll mapping earlier, starts it as the phone enters view on narrow screens and shortens the sticky track. `phone-canvas.tsx` completes the turn at 54% of the track. The three existing company cues and the Selected Proof list provide the content after the turn.
- Before and after measurements in Chromium put the front-facing pose at 248 → 133 CSS px from page top at 1440 × 900 and 748 → 497 CSS px at 390 × 844. The Selected Proof heading entered the viewport at 570 → 349 CSS px and 1009 → 815 CSS px respectively. The 320 × 568 and 667 × 375 checks also reached the front sooner. The turn finished with the canvas in view and all three company cues, including reverse scroll, passed at all four sizes. No runtime exceptions occurred. [Before](../coverage/phone-pace-qa/before.json), [after](../coverage/phone-pace-qa/after.json), [mobile front pose](../coverage/phone-pace-qa/front-390.png)
- TypeScript, targeted ESLint and `git diff --check` passed. Physical device scroll feel remains unmeasured. The next task is user visual review of the shortened scroll.

## Mirrored phone with scroll-driven company cues — visual review pending

- The user proposed mirroring the phone so the prop points left and using animated projectiles to reveal portfolio information. `phone-canvas.tsx` reflects the 3D canvas and keeps the overlay readable. The existing 225° turn completes at 62% of the scroll track and the three cue intervals follow it.
- `phone-oob.tsx` adds a marker at the model's barrel opening. `phone-canvas.tsx` projects that point into the overlay after updating the 3D pose. `phone-proof-trail.tsx` moves a brass-colored projectile left from that point and reveals a company and region label. `phone-scroll.tsx` reserves scroll distance for the cues and `home-view.tsx` passes the existing localized proof data. The complete metrics stay in the single Selected Proof section. The overlay hides when reduced motion is enabled.
- The label sits below the phone after the first browser pass showed the longest company label overlapping the model on a 320 px viewport. TypeScript, targeted ESLint, production build and `git diff --check` passed. [Projectile on desktop](../coverage/phone-trail-qa/projectile.png), [label on mobile](../coverage/phone-trail-qa/390.png)
- A fresh Chromium run passed desktop, mobile and short landscape viewport checks. At each size the barrel tip projected to the left of the phone, the three projectiles followed that point and moved left, and only the matching label became visible. Reverse scroll restored the first cue and reduced motion hid the overlay. The page retained three static Proof entries and reported no runtime exceptions. Physical device timing remains unmeasured. The next task is user visual review of the pace and placement. [Measurements](../coverage/phone-trail-qa/verification.json)

## About and the phone in the opening section — visual review pending

- The user asked to move About into the opening section and replace its duplicate Proof list with the phone. `home-view.tsx` places `hero-decree.tsx` and `phone-scroll.tsx` together. The bio sits below the role, the phone fills the right column on desktop and follows the bio on narrow screens, and the three Proof entries appear once in the following section. `compose-home.ts` and `types.ts` remove the unused standalone About title field.
- `phone-scroll.tsx` maps the existing 225° turn to the distance the sticky canvas can travel in the opening section. Chromium verified the desktop first view, the stacked mobile view, the View Projects link, six scroll checkpoints and four reverse checkpoints across four viewport sizes. The phone and exposed geometry kept at least 41.8 CSS px of measured canvas margin. No runtime exceptions occurred. [Desktop opening](../coverage/hero-phone-qa/hero-1920.png), [desktop during the turn](../coverage/hero-phone-qa/desktop-058.png), [mobile during the turn](../coverage/hero-phone-qa/mobile-058.png), [measurements](../coverage/hero-phone-qa/verification.json)
- TypeScript, targeted ESLint, production build and `git diff --check` passed. Physical device behavior remains unmeasured. The next task is user visual review of the combined opening section.

## Consolidated About introduction

- The user asked to combine the overlapping hero summary and About introduction. `hero-decree.tsx` and `home-view.tsx` retain the name and role in the hero, while the locale dictionaries consolidate Tangerang, experience since 2021, regional teams, React, Next.js, high-volume systems and SEO into the About paragraph. `compose-home.ts` and `types.ts` remove the unused hero fields.
- TypeScript, targeted ESLint and `git diff --check` passed. Chromium verified the copy on `/en`, `/id`, `/de` and `/zh`, and rendered the complete English paragraph with the phone at desktop and mobile sizes. The next task is review of the revised wording. [Desktop](../coverage/about-copy-qa/en-1440.png), [mobile](../coverage/about-copy-qa/en-390.png)

## Reference-inspired phone rotation — visual review pending

- The user asked for a turn closer to `references/phone-parallax-target.mp4`. Playback frames show a pronounced opening diagonal, a near-frontal display by about 1.1 seconds, and a slower turn with the top tipped to the other side through the remainder of the 4.22-second clip. The recording supplies the movement and pacing reference. Its timestamps are video time.
- `phone-canvas.tsx` uses a brisk opening sweep and a slower finish, with coupled pitch and roll that carries the phone past upright and then eases back. The viewer-facing yaw arrives at about 32% of About scroll progress. The turn still spans 225° and the SAS emergence starts at the front-facing yaw. The same damped progress drives both directions and the existing responsive camera frames the turn.
- Headless Chromium passed nine checkpoints and four reverse checks at five desktop, mobile and landscape viewport sizes. The minimum measured canvas margin was 10.2 CSS px, the scene stopped rendering once settled, and no runtime exceptions occurred. [Reference frames](../coverage/phone-choreo-qa/reference.png), [opening diagonal](../coverage/phone-choreo-qa/desktop-000.png), [screen showcase](../coverage/phone-choreo-qa/desktop-038.png), [end of the turn](../coverage/phone-choreo-qa/desktop-100.png), [measurements](../coverage/phone-choreo-qa/verification.json)
- Reloading at 52% restored the same phone orientation and emergence. TypeScript, targeted ESLint, the production build and `git diff --check` passed. Physical device frame timing remains unmeasured. The next task is user visual review of the turn and emergence timing in About.

## Continuous 225° turn with responsive framing — visual review pending

- The user reported jerky phone rotation and clipping at the canvas edge. The previous implementation applied scroll progress directly to each rendered pose. The browser reproduced about 65 CSS px of right-edge overflow at the end of the turn in the 384 × 512 desktop canvas after mounting the prop.
- `phone-canvas.tsx` now damps a shared scroll value for yaw and emergence and requests frames until it settles. The phone turns continuously through 225° in both scroll directions. The character stays inside the display with the corridor wallpaper up to the front-facing angle. Camera distance follows the canvas aspect ratio to allow room for the extended prop.
- `phone-oob-character.tsx` loads `weapon_hand_r_32.glb`. `phone-oob.tsx` aligns its authored grip to the SAS right-hand socket and uses both models to measure retraction behind the physical glass. `phone-character-credit.tsx` adds the embedded prop attribution. The renderer uses a 320 px-wide screen texture, caps the display pixel ratio at 1.5 and samples the static SAS pose once when fitting the character.
- Headless Chromium checked seven scroll positions and four reverse checkpoints at five viewport sizes from 320 × 568 to 1440 × 900, including landscape. The smallest measured canvas margin was 8.9 CSS px. A full scroll jump took 12 successive yaw changes forward and 8 in reverse and the phone rendered no extra frames at rest. The measured grip offset was below 0.000001 world units. No runtime exceptions were reported. [Desktop before emergence](../coverage/phone-prop-qa/desktop-065.png), [desktop at the end of the turn](../coverage/phone-prop-qa/desktop-100.png), [mobile at the end of the turn](../coverage/phone-prop-qa/mobile-100.png), [measurements](../coverage/phone-prop-qa/verification.json)
- TypeScript, targeted ESLint, the production build and `git diff --check` passed. The next task is user visual review of the turn and framing. Physical device frame timing remains unmeasured.

## 225° phone turn with front-facing emergence — visual review pending

- The user requested a 225° total turn and asked for the character to emerge only once the phone faces the viewer. `phone-canvas.tsx` now turns 180° from the back to the front over 0–40% scroll progress, holds the front-facing yaw during emergence over 40–68%, and then turns the remaining 65°. The same MotionValue controls both transforms on forward and reverse scroll. `phone-scroll.tsx` describes the scroll sequence without the historical rotation requirement.
- `phone-oob.tsx` compresses the model depth along the screen normal and keeps the whole character behind the glass before the reveal. The existing screen pass displays it in 2D with the corridor wallpaper. During the front-facing hold, depth expands and the upper body advances through the same clipping plane. `phone-oob-character.tsx` makes a small fit adjustment to keep the screen intersections within the glass throughout the reveal. An 81-step geometry sweep checked 17,745 intersections for the selected fit and found zero outside the glass.
- Chromium measured a 225° turn at 1440 × 900, 390 × 844, 320 × 568 and 667 × 375. Twelve checkpoints and reverse checks passed at each size, with at least 8.1 CSS px of canvas margin. The foremost vertex was behind the glass at the start, during approach and at the start of the front hold. It extended 30.0 mm beyond the glass at the sampled 58% progress. Reload at that checkpoint, on-demand rendering at rest and all seven preview angle controls passed. No runtime exceptions were reported. [Approach](../coverage/phone-225-qa/desktop-026.png), [start of front hold](../coverage/phone-225-qa/desktop-040.png), [end](../coverage/phone-225-qa/desktop-100.png), [measurements](../coverage/phone-225-qa/verification.json)
- TypeScript, targeted ESLint, the production build and `git diff --check` passed. The next task is the user's visual review of the new turn and timing.

## Corridor wallpaper inside the phone — visual review pending

- The user asked for a background inside the phone. The built-in ImageGen tool generated an original stone corridor with warm amber light. The project asset is [phone-corridor.webp](../public/phone-corridor.webp), a 512 × 1111 WebP weighing 65,704 bytes.
- `phone-oob.tsx` loads the wallpaper in sRGB and uses it behind the character in the screen render pass. The previous solid color is the fallback while the image loads. The texture is disposed when the phone unmounts.
- Chromium verified the sRGB texture in the render pass, the unchanged SAS pelvis pose and restoration of the page background. About rendered at 1440 × 900 and 390 × 844, and all seven preview controls worked. With the wallpaper request blocked, the agent rendered over the solid fallback. TypeScript, targeted ESLint, the production build and `git diff --check` passed. [Desktop](../coverage/phone-wallpaper-qa/desktop-front.png), [mobile](../coverage/phone-wallpaper-qa/mobile-front.png), [45°](../coverage/phone-wallpaper-qa/preview-45.png)
- The next task is the user's visual review of the wallpaper in About.

### ImageGen prompt

> Use case: stylized-concept. Create one original photorealistic wallpaper for the inside of a 3D smartphone display behind a dark navy character. Very tall portrait composition, designed for a center crop to 0.46:1. An empty, aged stone service corridor with discreet brass details, warm diffuse amber light spilling from an archway in the middle distance, and softly textured stone underfoot. A restrained espresso-brown, muted bronze and antique-gold palette matching a baroque portfolio. Subtle depth, slight atmospheric haze, soft focus, enough mid-tone light in the center and on the floor for the foreground character's head and boots to read clearly at thumbnail size. The image is the corridor alone, filling the frame edge to edge. No characters, weapons, text, signage, logos, HUD, or phone frame. Original scene design.

## SAS pose with a 2D screen interior — visual review pending

- The user selected `tools_preview_characters/models/ctm_sas/ctm_sas_variantf.vm.001` from `cs2_model.glb`. The file has two entries with that exact name. Each has one keyframe at time zero and the measured joint positions agree to within 0.000002 source units. `phone-oob-character.tsx` loads the first entry in file order.
- `phone-oob.tsx` freezes the clip before measuring the model, fits the pelvis and centers the posed silhouette. It renders the part behind the glass into a 384 × 833 texture on the original display geometry. A second camera uses the physical screen edges as its frustum, aligning the flat image with the geometry outside the screen. The main render keeps the part outside the glass in 3D.
- Chromium verified ten poses and reverse scroll checks at 1440 × 900, 390 × 844, 320 × 568 and 667 × 375 with zero runtime exceptions. The scene stayed at least 8.5 CSS px inside the canvas throughout the sample. All sampled clipping intersections landed on the glass. The projection matched the glass UVs within 0.00000003 normalized units at the checked front pose. The render target and scene background were restored after the display pass. The seven preview angles worked, the rear skipped the display pass, and the settled scene stopped rendering at rest. [Front](../coverage/phone-cs2-pose-qa/1440x900-045.png), [angle](../coverage/phone-cs2-pose-qa/1440x900-075.png), [mobile](../coverage/phone-cs2-pose-qa/390x844-045.png), [measurements](../coverage/phone-cs2-pose-qa/verification.json)
- TypeScript, targeted ESLint, the production build and `git diff --check` passed. The next task is the user's visual review of the pose and the 2D-to-3D join on `/en`.

## Previous SAS Blue fit

- The user supplied `public/models/cs2_model.glb` as the replacement. The 42,750,356-byte GLB identifies itself as `SAS | CS2 Agent Model Blue` by 6lucius and contains one 85-joint rig, five skinned meshes and 394 animation clips. About and `/en/phone-oob` now share this source.
- `phone-oob-character.tsx` uses the exported upright pose, skips animation decoding and fits at `pelvis_82`. A measured fit leans the upper body 34° through the glass. `phone-canvas.tsx` enables clipping on About and updates the phone before the character's world-space clipping plane. `phone-character-credit.tsx`, `phone-scroll.tsx` and `phone-oob-preview.tsx` show the credit provided by the asset.
- Chromium verified ten scroll checkpoints on `/en` at 1440 × 900, 390 × 844, 320 × 568 and 667 × 375, plus reverse scroll checks. Screen-plane intersections stayed inside the glass, and the phone and exposed geometry stayed at least 8.5 CSS px inside the canvas. The only model requests were `phone.glb` and `cs2_model.glb`. All seven preview angle controls worked and Chromium reported zero runtime exceptions. [Desktop](../coverage/phone-cs2-qa/1440x900-045.png), [angled view](../coverage/phone-cs2-qa/1440x900-020.png), [mobile](../coverage/phone-cs2-qa/390x844-045.png), [measurements](../coverage/phone-cs2-qa/verification.json)
- The production build, TypeScript, targeted ESLint and `git diff --check` passed. An uncached visit still transfers the full 42.75 MB file. The next task is the user's visual review of the SAS fit on `/en`.

## Previous About character selection

- The user clarified that About should show a Counter-Strike CT. The workspace and server have identical copies of `public/models/counter-strike-CT.glb`. Its two skins cover eyeglasses and the `astronaut.2` character. Rendering the full scene showed an exhibition booth. Workspace and Git file checks found no other CT model. [GLB inspection render](../coverage/phone-asset-inspection/glb-contents.png)
- `phone-canvas.tsx` and `phone-scroll.tsx` remove the astronaut and its credit from About. The `Display` slot in `phone-canvas.tsx` is now supplied by the separate development preview in `phone-oob-preview.tsx`, using the loader in `phone-oob-character.tsx`.
- On `/en`, Chromium measured 180° → 360° → 540° through the scroll sequence and requested only `phone.glb` among the model and portrait assets. The development preview rendered its existing rig. TypeScript, targeted ESLint, the production build and `git diff --check` passed.
- The next task is to fit the actual CT GLB to the phone once the user provides the asset or its path.

## Previous About character integration

- The user requested that the supplied `counter-strike-CT.glb` emerge from the About phone screen and replace the portrait. The prior About implementation attached the full GLB scene to the screen with an arbitrary scale and spun it on every frame. The portrait was also still mounted on the screen.
- `phone-canvas.tsx` now shares the fitted character rig with `/en/phone-oob`. `phone-oob-character.tsx` loads the five skinned character meshes, and `phone-oob.tsx` positions the waist inside the glass and clips the lower body at the screen plane. The rig updates the phone pose before updating that plane. The existing scroll progress determines the back-to-front-to-back turn and schedules frames on demand.
- At 19.5% progress, the extended hand was the widest point in a 201-step projection sweep. The About camera now increases its distance on narrow canvases using the measured horizontal extent. The distance stays fixed as the phone turns within each viewport.
- `phone-scroll.tsx` and `home-view.tsx` no longer pass portrait data to the canvas. `phone-character-credit.tsx` provides the source, license and adaptation credit in About and `phone-oob-preview.tsx`.
- Headless Chromium rendered ten scroll checkpoints on `/en` at 1440 × 900, 390 × 844, 320 × 568, 320 × 900 and 667 × 375. The phone and exposed character stayed at least 7.2 CSS px inside the canvas and 24.5 CSS px inside the viewport across the sampled poses. Every sampled character intersection with the screen plane landed on the glass. Reverse checks matched the yaw curve. The browser requested the phone and character GLBs and reported zero runtime exceptions. It issued zero portrait requests. [Front](../coverage/phone-scroll-character-qa/1440x900-045.png), [oblique](../coverage/phone-scroll-character-qa/1440x900-020.png), [mobile](../coverage/phone-scroll-character-qa/390x844-045.png), [measurements](../coverage/phone-scroll-character-qa/verification.json)
- Desktop wheel input in both directions and reload at the front-facing midpoint passed. The settled pose produced no extra frames at rest. All seven angle controls in the standalone preview still worked.
- TypeScript, ESLint for the changed components, the production build and `git diff --check` passed. The GLB request remains 66.1 MB on an uncached visit. The next task is visual review of About at `/en`. Asset optimization and later design stages remain pending review.

## Next.js font build fix

- The reported error and the local development log identify an extensionless `/l/font?kit=…` URL for Noto Serif SC. Next.js 16.3.5 split its query parameters while resolving the generated font import. Next.js shipped the fix in 16.4.3. [Upstream issue](https://github.com/vercel/next.js/issues/99114) and [release notes](https://github.com/vercel/next.js/releases/tag/v16.4.3).
- `package.json` and `package-lock.json` now pin the existing `next` and `eslint-config-next` packages to 16.4.6. The layout continues to use the same five font families.
- The Turbopack production build, TypeScript, ESLint for the locale layout and `git diff --check` passed. The production server returned HTTP 200 for `/en`, `/id`, `/zh` and `/de`. Headless Chromium rendered `/zh` and loaded all five font families from the local origin with zero runtime exceptions. [Chinese home screenshot](../coverage/next-font-fix-qa/zh-home.png)
- A focused Turbopack development check preserved all three query parameters in a simulated extensionless Noto Serif SC font URL and served the WOFF2 asset successfully.
- On follow-up, the running server on port 3000 still served the old font error with HTTP 500. It was restarted from this workspace on Next.js 16.4.6. Next.js refreshed the heading in its generated `AGENTS.md` block.
- Tailwind's source scanner found both GLB assets, including the 63 MiB character model. `app/globals.css` now excludes GLB files in `public/models` from Tailwind class detection. A direct PostCSS check generated the font utilities with zero GLB file dependencies. [Tailwind source exclusions](https://tailwindcss.com/docs/detecting-classes-in-source-files#ignoring-specific-paths)
- The restarted server returned HTTP 200 for all four locale home pages and `/en/phone-oob`. Range requests for both GLBs returned HTTP 206 with valid GLB headers. Headless Chromium loaded all five fonts on `/zh` and rendered the preview with 64,350 triangles across seven draws and zero runtime exceptions. The production build passed again. [Chinese home in development](../coverage/next-font-fix-qa/zh-dev.png)
- The verified server ran on port 3000 with Next.js 16.4.6.

## Static 3D phone proof — visual approval pending

Open `/en/phone-oob` on the Next.js development server. The angle controls show one composition at 0°, 15°, 30°, 45°, 60°, 90° and 180°. The preview uses the physical phone display and the supplied character in its authored static pose. At this proof stage, the portfolio route still used the portrait in its scroll-driven BACK → FRONT → BACK turn.

### Source inspection

- `counter-strike-CT.glb` is 66,108,104 bytes. The file contains 1,530 nodes, 654 meshes, 275,498 triangles, 49 materials, 19 embedded images and two skins. The single `Take 001` clip lasts eight seconds and is unused in the preview.
- The supplied model renders a spacesuited figure. Its rig lives under `Object_1380` with five skinned meshes, 58,312 triangles, four materials and 118 joints. The isolated authored pose spans about 46.73 × 38.13 × 85.62 source units and is Z-up with its front toward −Y. `Hip.81_0102` is the waist joint and the loader exposes it as `Hip81_0102`. Both arms and the head use their authored transforms.
- The loader selects that subtree before loading scene dependencies and maps the legacy specular/glossiness diffuse maps and roughness into the supported PBR workflow for the preview. SHA-256 checks confirmed that both GLBs and `portrait.png` retain their original bytes.

### Implementation

- `components/portfolio/phone-canvas.tsx` exposes the shared rig for fixed yaw inspection and mounts either the portfolio portrait or the preview content.
- `components/portfolio/phone-oob.tsx` measures the approximately 67.1 × 145.6 mm display, clones the skinned instance, aligns the waist and clips the character against the physical glass in the shared phone coordinate system. The opaque glass and bezel supply normal depth occlusion.
- `components/portfolio/phone-oob-character.tsx` contains the temporary source selection and calibration. The waist targets the screen midpoint about 12.1 mm behind the glass. The authored pose is reoriented and tilted forward 34°. The fitted height from the waist to the top of the posed model is 56% of the display height.
- `components/portfolio/phone-oob-preview.tsx` and `app/[lang]/phone-oob/page.tsx` provide the development angle controls and render on demand. The preview uses a 1.5× drawing buffer with multisampling disabled after the software renderer showed two resolved rear pixels that disappeared in the single-sample comparison.

### Validation

- Headless Chromium rendered all seven angles at 1440 × 900, 390 × 844 and 320 × 568. The projection of all retained vertices and clipped edges stayed inside the camera frustum and at least 20.5 CSS px from the Canvas edge. All 1,214 sampled screen-plane crossings landed inside the original glass triangles, and all vertices dominated by leg joints remained on the hidden side.
- At 180°, toggling the character left all 71,258 opaque phone pixels identical. The silhouette still showed the exposed arms and top above and beside the case. The preview requested the two GLBs without requesting the portrait.
- On the portfolio route, Chromium measured 180° → 360° → 540° at 0%, 45% and 100% scroll progress. The portrait rendered and the temporary character was absent from the network requests. The browser reported zero runtime exceptions across the two routes.
- TypeScript, ESLint for the changed TypeScript files, the production build and `git diff --check` passed.
- Captures at [front](../coverage/phone-oob-qa/angle-000.png), [15°](../coverage/phone-oob-qa/angle-015.png), [30°](../coverage/phone-oob-qa/angle-030.png), [45°](../coverage/phone-oob-qa/angle-045.png), [60°](../coverage/phone-oob-qa/angle-060.png), [side](../coverage/phone-oob-qa/angle-090.png), [back](../coverage/phone-oob-qa/angle-180.png) and [compact mobile](../coverage/phone-oob-qa/mobile-320x568-045.png). [Browser measurements](../coverage/phone-oob-qa/verification.json).

### Performance and next task

The preview submits 64,350 triangles in seven draws for the phone and character together. It still downloads the full 66.1 MB container, including the environment data. After visual approval, benchmark a character-only export that retains the skin, UVs and texture appearance. Resize and convert textures to KTX2 first, then measure whether geometry compression or a lower-detail version would help. Browser coverage is limited to headless Chromium. Visual review gates scroll integration and asset optimization.

## Stage 1.1 — fixes verified in Chromium, visual approval pending

The portrait renders on the physical phone display. The entire phone fits inside the viewport and WebGL canvas throughout the tested scroll range. Stage 2 requires explicit user visual approval.

## Confirmed causes

- **Black display.** The screen primitive in `phone.glb` has positions and normals for 52 vertices but no `TEXCOORD_0`. The rendered clone likewise had no `uv` attribute. The prior material bound the decoded portrait without coordinates to sample it across the display. Git history confirms that `pop` was a separate animated JSX plane that displayed the image before Stage 1 removed it.
- **Clipping reproduced on short viewports.** The projected phone fit within the WebGL canvas. The fixed 448 or 512 CSS px canvas and About grid could make the sticky content taller than the viewport. At 320 × 568, the baseline canvas reached y=722 and the lower phone extended below the viewport. The 320 px grid minimum also pushed the About copy beyond the right edge. The three historical screenshot files listed in `PROJECT_CONTEXT.md` were absent, so the original cutoff cannot be attributed to a specific viewport.

## Implementation

- `components/portfolio/phone-canvas.tsx` generates planar UVs from the cloned screen geometry, uses an sRGB portrait with a centered 5.5% vertical crop to preserve aspect ratio, and renders the original rounded surface with back-face culling and normal depth testing. Cleanup disposes the instance-owned geometry, material and texture. The yaw completes one continuous BACK → FRONT → BACK turn. The pitch interpolation now meets the 3° front showcase at both boundaries, removing the jumps at 25% and 65%.
- `components/portfolio/phone-scroll.tsx` caps the About grid at the sticky viewport height. The phone and its loading placeholder can shrink to the available grid cell in either dimension. The actual camera and model pivot were measured through the sweep. The viewport sizing fix addressed the observed cutoff.

## Validation

| Diagnostic               | Result | Browser evidence                                                                                                                                                                         |
| ------------------------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A — Magenta screen       | PASS   | At 45% progress, the physical display rendered magenta with the body visible, including the rounded corners and camera cutout.                                                           |
| B — Independent portrait | PASS   | `/portrait.png` returned HTTP 200, decoded at 1160 × 2663, and rendered upright on a temporary camera-facing plane.                                                                      |
| C — Restored display     | PASS   | The portrait appeared upright and matched the source orientation and proportions in dark and light themes. The rear housing was visible at both endpoints with the image fully occluded. |

Headless Chromium on `/en` rendered 0%, 10%, 25%, 40%, 50%, 60%, 75%, 90% and 100% in both scroll directions at 1440 × 900, 390 × 844, 360 × 640, 320 × 568, 844 × 390 and 667 × 375 CSS px. All checkpoint poses matched on reverse scroll. A 1,001-sample sweep of the live rig projected all body and screen vertices within the camera frustum, with at least 11.8 CSS px to the canvas edges and 27.8 CSS px to the viewport edges across the six sizes. Desktop wheel input, rapid scroll jumps, a stationary pose and reload at 45% passed. Chromium reported zero runtime exceptions during the final check.

Local evidence includes the [desktop turn start](../coverage/phone-stage-11-qa/fixed-desktop-000.png), [front display](../coverage/phone-stage-11-qa/fixed-desktop-045.png), [desktop turn end](../coverage/phone-stage-11-qa/fixed-desktop-100.png), [light theme](../coverage/phone-stage-11-qa/fixed-desktop-light-045.png), [compact portrait](../coverage/phone-stage-11-qa/fixed-320x568-045.png), [short landscape](../coverage/phone-stage-11-qa/fixed-667x375-045.png), and [bounds measurements](../coverage/phone-stage-11-qa/bounds.json).

TypeScript, ESLint for both changed components, the production build and `git diff --check` passed. Repository-wide ESLint still has existing errors in `codex-archives.tsx` and the bundled `basis_transcoder.js`. The build reported the existing canonical URL fallback when `NEXT_PUBLIC_SITE_URL` is unset.

## Remaining issues and next task

- Browser coverage is limited to headless Chromium with emulated viewport sizes. At 667 × 375 the phone shrinks to fit beneath the About copy.
- Await the user's visual review of Stage 1.1 before beginning Stage 2 layout and HTML parallax.
