# Current status — 2026-12-07

## Prevent flashes when switching languages

- Browser sampling reproduced an early language indicator change, a replayed hero entry animation, and a desktop phone placeholder during locale navigation. `i18n-provider.tsx` now applies the language and dictionary from the committed route. `locale-switcher.tsx` and `i18n/locale-transition.ts` preserve the URL query, fragment, and scroll position. `hero-decree.tsx` skips its entry animation during a language switch.
- `app/globals.css` and the View Transitions API keep the previous viewport visible until the translated route is ready. If a live phone was visible, the browser keeps its previous frame while the new scene renders, up to 3.5 seconds after the route commits. Browsers without the required API still use direct client navigation.
- Chrome captured the phone before, during, and after English-to-Indonesian desktop navigation. The model remained visible, hero opacity stayed at 1, and the selected language matched the URL. English, Chinese, and Indonesian Trainge navigation preserved the fragment, query, and scroll position. At 390 px with Reduced Motion, switching with and without View Transitions worked with zero model requests. Localized HTML language attributes and canonicals, TypeScript, targeted ESLint, and `git diff --check` passed. Other browser engines await visual review.

## Share the header across localized routes

- `app/[lang]/layout.tsx` renders one `SiteHeader` above the page content and defines the responsive gutters used by the header and full-width pages. `site-header.tsx` is now a Server Component with a consistent RR home link and client controls for language and theme. `site-shell.tsx` renders the page content, background, and footer. `locale-switcher.tsx` reads the current path when the visitor changes language.
- Chrome kept the same header, language control, and theme button DOM nodes through homepage and Trainge navigation in both directions, with one document request for the initial visit. At 1440 px the header and content started at 48 px on both routes. Switching from English to Indonesian opened the same Trainge article. The theme toggle and skip link worked. At 390 px the homepage, PLB case study, and 404 used matching 20 px header gutters without horizontal overflow.
- TypeScript, targeted ESLint, and `git diff --check` passed. The next check is visual review during normal browsing.

## Align the homepage with the Trainge case study

- `app/[lang]/page.tsx` now uses the same full-width `SiteShell` layout as Trainge. `site-shell.tsx` uses one set of responsive gutters for both. `hero-decree.tsx` uses the same 36rem paragraph cap as the case-study intro. `selected-work.tsx` raises the large-screen preview and caption cap to 48rem.
- Chrome measured matching header and heading alignment at 390, 1280, and 1920 px, with 20, 48, and 64 px side gutters respectively. Neither route overflowed horizontally. At 1920 px the English homepage intro wrapped into two lines and the Trainge preview measured 768 px wide. Desktop scroll rendered the 3D phone with Spider-Man and the building. The phone column was hidden at 390 px.
- TypeScript and targeted ESLint passed. The next check is a visual review of the wider homepage in Richard's browser.

## Keep the desktop 3D phone visible with Reduced Motion

- Richard requested that the live homepage scene remain visible with Windows animation effects disabled. `components/portfolio/phone-scroll.tsx` now uses the desktop breakpoint and viewport intersection to mount the scene automatically. Reduced Motion still suppresses the intro translation and decorative particle animation.
- Chrome at 1440 px loaded all three GLBs and skipped the homepage WebP in both motion modes. With Windows Reduced Motion active, captured frames showed the back of the phone at the top, the building and character after scrolling down, and the back again after scrolling up. At 390 px the homepage made zero model requests. The 3D case study still serves its WebP illustration.
- TypeScript and targeted ESLint passed. The local Chrome checks used software WebGL. The next check is visual review in Richard's regular desktop browser.

## Use the full viewport width on the Trainge case study

- The Trainge route opts into a full-width site shell with responsive side gutters. The article retains its readable paragraph widths and the screenshots fit the available space.
- Chromium verified all four locales at 390, 1440, or 1920 px. At 1920 px the content area measured 1777 px after the scrollbar and two 64 px gutters. No horizontal overflow was observed. TypeScript and targeted ESLint passed.

## Describe the Trainge body composition charts

- Added Body Composition Tracking to the Trainge study. It describes fetching connected-scale readings from the existing API and building charts that let users compare weight, muscle mass, and other measurements over time.
- Verified the localized section and jump link in all four locales. TypeScript and targeted ESLint passed.

## Describe the Trainge SEO fixes

- The localized Trainge study now describes repeated H1 headings, skipped heading levels, and corrections to incorrect or incomplete JSON-LD. The copy reports the work without a historical SEO score or ranking claim.
- Verified the new copy in all four locales. The locally rendered homepage and Trainge case study each have one H1, no skipped heading levels, and parseable JSON-LD. The case-study payload contains its Article headline, author, and language. TypeScript and targeted ESLint passed.

## Add the Trainge agenda and technical SEO work

- The Calendar & Scheduling section now shows both the room grid and the supplied Schedule view. The agenda WebP crops to the date picker and daily entries. Technical SEO & Localization is a separate section covering localized URLs, hreflang, JSON-LD, and the Google Merchant Center feed.
- Chromium verified both calendar screenshots, the localized SEO section and its jump link, and the single Role heading across all four locales at 390 or 1440 px. TypeScript and targeted ESLint passed.

## Consolidate the Trainge work at /work/trainge

- Trainge now has one localized case-study page and one Front End Engineer role. Venue Booking contains the existing before and after images. Room Calendar has its own section and screenshot for the scheduling feature used by trainers, gym and venue owners, and app customers.
- The old slug permanently redirects to the new slug in all four locales. Verified the 308 response, query preservation, homepage links, sitemap, canonical, and hreflang. Chromium verified the feature anchors, heading structure, and all three images at 390 or 1440 px. TypeScript and targeted ESLint passed.

## Use Venue Booking for the Trainge solution

- Richard clarified that Room Calendar is a separate feature. The Solution section now uses `trainge-venue.webp` and describes slot availability in the venue booking schedule. The Problem section continues to show the earlier Course Booking screenshot.
- Chromium verified the two assets appear in their intended sections across all four locales at 390 or 1440 px. TypeScript and targeted ESLint passed.

## Place the Trainge screenshots in their case-study sections

- The Course Booking screenshot now follows the Problem heading. The Room Calendar screenshot follows the Solution heading. The work media configuration assigns each image to its section.
- Chromium verified both images load directly below their headings in all four locales at 390 or 1440 px. TypeScript and targeted ESLint passed.

## Compare Trainge booking before and after

- The case study pairs Before · Course Booking with After · Room Calendar. The captions describe checking each slot through the cart in the old flow and comparing availability in the calendar in the updated flow. The comparison is server-rendered, side by side on desktop and stacked on narrow screens.
- Chromium verified both images, their order, and the responsive layout in all four locales at 390 or 1440 px. The PLB article still renders its single figure. TypeScript and targeted ESLint passed.

## Add two Trainge screenshot views

- The Trainge case study now offers Course Booking and Room Calendar. Course Booking defaults to the supplied screenshot, cropped to the date picker and first course. Both views have localized labels, captions, and alt text. Selected Work continues to show the Venue Booking preview.
- Chromium verified pointer and arrow-key switching, image decoding, and layout at 390 and 1440 px across the four locales. TypeScript and targeted ESLint passed.

## Remove the unconfirmed Trainge testing library

- React Testing Library appeared in the supplied draft. Its use at Trainge is unconfirmed, so the current case study lists Jest and Cypress in all four locales. Verified the rendered case-study stack in each locale.

## Tell the Trainge booking availability story

- Richard clarified that customers often discovered a slot was full when trying to add it to their cart. The Trainge card and case study now explain how showing availability in the schedule lets customers choose before adding a slot. The study keeps the calendar, testing, and multilingual search contributions.
- Verified the revised homepage summary and Problem, Solution, and Result in rendered HTML across all four locales. TypeScript and targeted ESLint passed.

## Clarify the case-study technology stack

- Case studies show a localized stack label with a colon and preserve technology name casing. The Trainge stack groups Jest and React Testing Library to show they are used together.
- Chromium checked the Trainge stack in all four locales at 320 or 1440 px. TypeScript and targeted ESLint passed.

## Remove the Trainge calendar view counter

- Removed the standalone calendar count from the Trainge card and case study. The solution still describes the month, week, day, and agenda views. Selected Work supports cards without a featured metric.
- Chromium checked all four locales at 390 or 1440 px. Trainge has no standalone metric, the other cards retain theirs, and the Trainge case-study link still resolves. TypeScript and targeted ESLint passed.

## Show the original sample bookings in Trainge previews

- Richard confirmed the Trainge screenshots contain sample data. Re-exported both WebPs from the original screenshots with the existing browser-free crops and full booking details. The captions identify the sample data in all four locales.
- Chromium loaded the venue preview at 390 px and the room calendar at 1440 px in all four locales. The served bytes matched fresh exports from the original screenshots. TypeScript and targeted ESLint passed.

## Product engineering case studies and AI workflow

- The homepage and sharing image present Product Engineer with a front-end focus. Selected Work links directly to four localized case studies. Trainge's calendar and the RSVP site appear as secondary links with access notes. PLB is described as retired. The Trainge headline uses the four calendar views, and Shopee highlights lending and escrow scope. Unverified SEO and research-time figures are held for measurement context.
- Added the approved Trainge booking, Trainge room calendar and PLB table screenshots as cropped local WebPs. Booking labels and details were masked before export. The Trainge preview has a static web motif and links to its case study. Case studies use the static site backdrop and localized captions and alt text. Recommendation dates are hidden pending confirmation against the originals.
- Added the localized `/work/portfolio-3d` case study, linked from Selected Work and Engineering Skills. It records the WebP versus GLB decision, how AI supported the work, the verified GLB sizes, and the browser checks. A captured desktop still serves the article and the desktop Reduced Motion fallback. The four WebPs total 93,432 bytes.
- Chromium checked all four homepages at 320, 390 and 1440 px in both themes across the matrix. The Trainge preview click and keyboard return worked. Desktop requested all three GLBs and remained ready through reverse scroll. Mobile and desktop Reduced Motion requested zero GLBs. TypeScript, ESLint, production build, and `git diff --check` passed. The local production server returned 200 for all 24 localized content routes, the CV, images and sitemap. Canonical, hreflang and Open Graph matched the configured public host.
- The current public homepage and sitemap returned 200. The new case study is in the local build awaiting deployment. Public Trainge Calendar returned 403 from this environment and the RSVP landing returned 200. In a cache-cleared HTML and script fetch, the public baseline referenced 877,471 raw JS bytes and the local build referenced 882,075. The comparison spans deployments and measures initial referenced JS only. Real-user performance and the three-reader review remain pending.

## Add Swift to the Mobile stack

- Added Swift beside Flutter and Dart in `tech-stack.tsx`, with a locally served logo. [Devicon Swift asset](https://github.com/devicons/devicon/tree/v2.17.0/icons/swift)
- Chromium verified that the Swift logo loaded and the label remained inside the viewport at 320 px in all four locales and at 1440 px in English. TypeScript and targeted ESLint passed.

## Expand the homepage Tech Stack

- Added Framer Motion to Front-End, Firebase to Cloud, and Bitbucket Pipelines to a CI/CD category. The category is available in all four locales. The three logos are served locally. [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0)
- Chromium verified that the three images loaded and the labels fit their cells at 320 px in all four locales and at 1440 px in English. TypeScript and targeted ESLint passed.

## Restore the contact email link

- The hero and footer display the address as a selectable `mailto:` link with `target="_blank"`. The visitor’s email handler controls where the compose window opens.
- The rendered homepage HTML contains both links with the correct address and target in all four locales. TypeScript and targeted ESLint passed.

## Update Selected Work destinations

- The shared URL in `lib/portfolio/work-slugs.ts` points the Trainge project link on the homepage and case study to `https://trainge.com/en/calendar`. Its local case study is also available from the homepage. Removed the retired PLB product URL so the PLB card opens its local case study.
- The local server returned HTTP 200 and rendered the expected links on the homepage and both case-study pages in all four locales. TypeScript and targeted ESLint passed. Access to the external calendar remains unverified from this environment.

## Hide the phone scene on mobile

- `phone-scroll.tsx` displays and loads the 3D scene from the `md` breakpoint (48rem). Below that breakpoint the phone column occupies no layout space, and the content scrolls through to the testimonials in normal flow. `TECHNICAL_PLAN.md` records the responsive behavior.
- Chromium on the local development site at 390 × 844 recorded zero requests for models, Basis files, or the phone canvas chunk while scrolling to the testimonials. The hidden stage measured 0 px tall and the gap before testimonials was 64 px. Resizing to 1440 × 900 rendered the scene and loaded all three GLBs. Resizing back removed the canvas. No runtime exceptions were observed. TypeScript and targeted ESLint passed.

## Remove unused code and reduce rendering work

- Removed the unreferenced cartridge renderer, Dust II scene loader, moving-cards demo, class-name helper, spare tech icons, duplicate Zustand SVG, and unused work screenshot. The three live phone GLBs are the only models in `public/models/` and total 2,727,672 bytes. ESLint skips the vendored Basis transcoder and local backup files.
- `home-view.tsx` uses a client-side dynamic import for the opt-in development terminal. The JavaScript referenced by the production `/en` HTML for modern browsers fell from 1,131,718 to 768,516 bytes, or from 338,550 to 237,899 bytes using gzip on each file. These counts cover JavaScript only.
- The phone rig invalidates the canvas when the derived pose changes. The canvas follows resize and uses CSS for scroll position. Scene lights use both render layers directly, so the screen pass does not traverse the scene to switch light layers.
- Chromium on the local production build at 1440 × 900 and 390 × 844 rendered the three active GLBs once per page and reproduced the same pose on reverse scroll. On desktop, the sampled before-and-after frames were pixel-identical and five moves through the showcase hold went from eight main renders to zero. The development angle preview still switches views. Full ESLint, TypeScript, the Webpack production build with cached fonts, and `git diff --check` passed.

## Close the gap between certifications and testimonials

- `phone-scroll.tsx` lets the desktop grid follow the height of the portfolio content and caps the parallax track within it. On mobile, the extra scroll distance starts earlier over the preceding content instead of extending the bottom of the phone section.
- Chromium at 1920 × 911 measured the visible gap from the certification control to the testimonial divider at about 508 px before and 113 px after. The 80% showcase moved by only 4 scroll pixels at that size. Additional checks at 1440 × 900 and 390 × 844 showed the full showcase pose and the next section in normal flow. Expanding the certifications on desktop preserved the usual spacing. TypeScript and targeted ESLint passed. Visual review is pending.

## Spider-Man showcase pose at 80% scroll

- `phone-framing.ts` maps the first 80% of parallax to the phone turn and eases the final portion to a stop. `phone-rig.tsx` uses that mapping for the phone pose, character emergence, and camera framing. The showcase pose holds for the remaining 20%.
- `phone-scroll.tsx` adds room to the desktop and mobile scroll tracks. The active turn takes 12% more document travel, and the peak rotation per scroll pixel is about 6% lower than before. Native browser wheel behavior remains in use.
- Numeric checks confirmed full emergence and an identical phone transform from 80% through 100%. Chromium showed the approach, final pose, and matching poses on reverse scroll. TypeScript and targeted ESLint passed. Visual review is pending.

## Native homepage scrolling restored

- Removed `home-wheel-scroll.tsx` and its mount in `phone-scroll.tsx`. The browser handles wheel inputs throughout the homepage. Framer Motion reads the document position for the phone turn and intro parallax.
- Chromium at 1280 × 800 verified 120 px and 850 px downward wheel inputs and an 850 px reversal. All events kept their browser defaults and the page made zero scripted scroll calls. The phone changed pose at the farther position and rendered an identical frame on return to the earlier position. TypeScript and targeted ESLint passed. Physical mouse feel remains for visual review.

## Native scrolling for large wheel inputs

- Reproduced the long scroll tail on the homepage. The previous handler queued successive wheel deltas and capped movement inside the phone turn at 8 CSS px per frame. An 850 px input was still being applied after 1.5 seconds in Chromium.
- `home-wheel-scroll.tsx` delegates large inputs, bursts, fine deltas, scroll outside the phone turn, and Reduced Motion to the browser. It eases isolated notches inside the turn over 120 ms of wall time and applies pending same-direction distance once when handing off to native scrolling. The phone pose still reads the document’s scroll progress.
- An 850 px input reached its destination in one native document update on the homepage. An isolated Chromium harness confirmed the full 600 px distance across a burst, a 123 ms single-notch ease, native reverse and outside scroll, fine inputs, nested overflow, and Reduced Motion. TypeScript and targeted ESLint passed. Physical mouse and GPU frame pacing remain for visual review.

## Tower proportions during the phone turn

- The 2.08-display-height fit gave the tower a long exterior silhouette while the phone was still tilted. `phone-empire-backdrop.ts` now uses 1.91 display heights and insets the exterior opening from the rounded corners. This keeps the spire inside the display through the angled approach and lets it cross the straight top edge later in the turn.
- Chromium at 1440 × 900, 390 × 844, and 320 × 700 showed the spire inside the aperture near 60% scroll and joined to the straight bezel around 65% and at the final pose. Dense captures around the join showed no detached geometry. The foundation stayed covered, reverse scroll reproduced the same frame, and the GLB loaded once per viewport without runtime errors. TypeScript and targeted ESLint passed. Visual review is pending.

## Larger Empire State Building emergence

- `phone-empire-backdrop.ts` scales the upright tower from 1.8 to 2.08 display heights, an increase of 15.6%. More of the upper spire projects above the phone. The top-bezel join and foundation mask remain in use.
- Chromium showed the enlarged tower across eight scroll poses at 1440 × 900, 390 × 844, and 320 × 700. The spire crossed the top bezel continuously, the side and lower bezel covered the tower at grazing angles, and the visible composition stayed within the canvas. Reverse scrolling reproduced the same frame. The GLB loaded once per viewport with no runtime errors. TypeScript and targeted ESLint passed. Visual review is pending.

## Continuous tower emergence across the top bezel

- Reproduced the spire interruption near 65% scroll. The tower’s exterior and screen projections aligned, but the phone’s top bezel occluded the tower between them because the exterior geometry was still behind the phone.
- `phone-empire-backdrop.ts` extends the exterior mask slightly into the display and remaps the exterior depth along the same camera rays. This lets the spire render over the top bezel while preserving the tower’s projected proportions, static interior fit, and side and foundation masks. `phone-oob.tsx` retains screen render caching using the phone transform, eye, and character transform.
- Chromium at 1440 × 900 and 390 × 844 verified 11 scroll poses, including near-side angles, and reproduced the same frame on reverse scroll. At the reported angle, the spire fills the five rows previously blocked by the bezel. The before-and-after desktop comparison showed changes confined to the spire seam at 65%, 79%, and 100% and identical pixels at the sampled edge-on pose. The GLB loaded once per viewport with no runtime errors. TypeScript and targeted ESLint passed. Visual review is pending.

## Empire State Building side-view occlusion

- Reproduced a strip of tower geometry outside the side and lower bezel at roughly 38% scroll. The exterior mask used one plane through the top edge, so at grazing angles it also admitted geometry beside the phone.
- `phone-empire-backdrop.ts` now clips the exterior projection above the display’s top edge and between its endpoints. `phone-oob.tsx` applies that mask to the exterior pass and retains the foundation mask in both passes. The tower stays upright and the upper spire can still emerge above the top bezel.
- Chromium at 1440 × 900 and 390 × 844 showed the corrected side view, intact front view, and matching forward and reverse poses. The backdrop GLB loaded once per viewport and the browser reported no runtime errors. TypeScript and targeted ESLint passed. Visual review is pending.

## Static Empire State Building and hidden foundation

- The tower previously inherited the phone’s rotation and scaled during its reveal. `phone-empire-backdrop.ts` now holds the tower upright at a fixed position, scale, and orientation in the scene. A horizontal clipping plane hides the foundation, and the volume above the top edge can still appear beyond the bezel.
- `phone-oob.tsx` applies the foundation mask in both rendering passes and hides the tower when the back of the phone faces the viewer. `phone-framing.ts` accounts for the visible volume while retaining the phone’s responsive camera framing. The shared camera zoom can change the projected size of the stationary tower.
- Geometry checks sampled 101 phone poses and confirmed the same tower world transform in all 62 poses with the screen facing the camera. The base was below the clipping plane at every visible pose. Chromium showed the hidden base at 1440 × 900 in dark mode and 390 × 844 in light mode. Reverse scroll reproduced the same pose, the GLB loaded once per viewport, and blocking it preserved Spider-Man and the sky gradient. TypeScript, targeted ESLint, and `git diff --check` passed. Next step is visual review of the composition.

## Empire State Building emergence past the phone bezel

- `phone-empire-backdrop.ts` fits the balanced GLB in phone coordinates and advances its upper section through the glass while scaling around the base. `phone-oob.tsx` applies the same clipping plane and depth passes to the tower and Spider-Man. `phone-framing.ts` and `phone-rig.tsx` include both exterior models in the camera bounds.
- A geometry check found the entire building behind the glass at the start. At full reveal, the highest point was 20.4 mm above the aperture and the nearest tower geometry was 21.5 mm in front of the glass. Geometry in the bottom fifth of the display stayed at least 6.3 mm behind the glass.
- Chromium showed the tower emerging in desktop and mobile scroll captures in development and production and reproduced the pose on reverse scroll. Blocking the backdrop GLB in development preserved Spider-Man and the sky gradient. The Webpack build with cached Google Fonts, TypeScript, targeted ESLint, and `git diff --check` passed. Visual approval is pending.

## Closer Empire State Building view

- `phone-empire-backdrop.ts` brings the backdrop camera 25% closer, lowers its eye, and adjusts its aim and yaw so the showcase shows the corner and adjoining facade. The spire remains inside the aperture while the close framing crops the base. The NanoRay GLB is still rendered with perspective as the phone rotates.
- Chromium showed the close framing across five scroll positions at 1440 × 900 in dark mode and 390 × 844 in light mode. The balanced GLB loaded once for each run. The reverse captures matched the forward pose and no runtime errors were reported. TypeScript, targeted ESLint, and `git diff --check` passed. Visual approval is pending.

## NanoRay Empire State Building backdrop

- The local and production phone scenes now request `public/models/empire_state_building-opt-balanced.glb`. This NanoRay CC BY 4.0 export is 993,612 bytes with 153,460 triangles and uses the existing Meshopt and KTX2 loader. The previous private PeeJaa exports remain in `model-backups/`. The footer credits the active model, links its license, and identifies the optimization.
- `phone-empire-backdrop.ts` calculates framing from the model bounds so the tower fills the display at its new scale. The public model loads with the existing lazy scene. The former development-only asset route was removed.
- Chromium rendered the model on the local and production homepages at 1440 × 900 and 390 × 844. Each page requested the balanced GLB once. The tower stayed within the display and reverse scroll matched the forward pose. The Webpack build with cached Google Fonts, TypeScript, targeted ESLint, and `git diff --check` passed. The production traces excluded private model backups. Visual approval is pending.

## Optimized Empire State Building GLB

- `model-backups/optimized/empire-state-building-phone.glb` is 395,468 bytes with 20,393 triangles. The prior local backdrop was 1,979,732 bytes with 233,452 triangles. The derived model crops geometry outside the sampled phone views, reduces the remaining mesh, preserves the antenna detail, and projects the original surface colors onto a 512 × 512 KTX2 atlas. Meshopt compresses the indexed and quantized geometry. The original and prior exports stay in `model-backups/`.
- The local backdrop route reads the optimized GLB through the phone's existing Meshopt and KTX2 loader. The Draco decoder endpoints and WebP backdrop loading were removed. The production homepage and a missing local model use the sky gradient. PeeJaa's credits appear with the local development backdrop. The source and its derivatives are outside `public` because of the model license.
- Chromium displayed the optimized model on 1440 × 900 desktop and 390 × 844 mobile. Reverse scroll reproduced the same captured pose, and blocking the GLB left Spider-Man visible over the sky gradient. The GLB was requested once and the WebP and Draco decoder received no requests. The optimized tower and roof silhouette overlapped the previous model by 97.6% to 98.4% across three matched background views. The Webpack build with cached Google Fonts, TypeScript, targeted ESLint, and `git diff --check` passed. The production API returned 404 and its file trace excluded the private GLB. Visual approval is pending.

## Clearer Empire State Building depth in the local preview

- The Draco export has 233,452 triangles versus 242,586 in the original, a 3.8% reduction. The Y bounds are identical and the Z extent differs by 1.6%. The texture atlas is 512 × 512 versus 1024 × 1024. The saved geometry still has enough depth for the composition.
- `phone-empire-backdrop.ts` uses a closer camera with a wider field of view, more yaw from the phone turn, and a small lateral offset. The facade receives directional and diffuse light as masonry. With the same camera distance for the phone and the original mesh's antenna and neighboring roof as reference points, the change in their projected separation from 66% to 100% scroll increased from 29% to 47% of the display width. The public version uses the static WebP.
- Chromium before-and-after captures at 1440 × 900 and final captures at 390 × 844 showed the roof moving relative to the tower. Reverse scroll reproduced the same captured pose on both sizes. TypeScript, targeted ESLint, and `git diff --check` passed. User visual review is pending.

## Live 3D Empire State Building preview

- The local development homepage and phone preview load the selected Draco GLB from `model-backups/originals/`. `phone-empire-backdrop.ts` renders the building from its own camera, driven by the viewing angle of the phone. `phone-oob.tsx` composites that render behind Spider-Man inside the display aperture. The 3D model and bundled Three.js Draco decoders are served by the development-only `api/phone-backdrop` route for loopback hostnames. The public build uses the WebP to keep the Sketchfab Standard model file private.
- Chromium verified the live building at 1440 × 900 and 390 × 844, including matching poses on reverse scroll and the WebP fallback with the GLB blocked. The local preview rendered at 0°, 30°, 60°, and 180°. The public production page requested the WebP and the GLB endpoint returned 404. TypeScript, targeted ESLint, `git diff --check`, and the Webpack production build with cached Google Fonts passed. Visual approval for the local composition is pending.

## Empire State Building phone backdrop

- The phone screen now uses a 512 × 1112 WebP rendered directly from `empire_state_building-opt-draco-low.glb` with Three.js. The chosen camera frames the tower and nearby roofs. Its background image is 25,526 bytes, compared with 1,979,732 bytes for the Draco source. The original file, selected source, and six intermediate exports are preserved under the ignored `model-backups/` directory. The credits link to PeeJaa's original model.
- `phone-oob-character.tsx` picks the backdrop and `phone-oob.tsx` loads it into the screen pass, with the sky gradient available immediately and when the image is unavailable. The rendered backdrop keeps runtime GLB payload at 1,734,060 bytes and adds no Draco decoder request. Spider-Man and the phone still render as 3D models.
- Chromium on the local production build verified the backdrop in light and dark desktop views at 1440 × 900 and light mobile at 390 × 844. Each normal run requested the image once, and the same-position scroll captures matched in both directions. The sky fallback rendered with the image blocked, and the source GLB URL returned 404. The standard Turbopack build was blocked by Google Fonts access. The Webpack production build passed with cached Google Fonts, along with TypeScript, targeted ESLint, and `git diff --check`. User visual review is pending.

## Spider-Man arm clearance and linear reveal scale

- In `phone-oob-character.tsx`, a small yaw, depth, and lateral adjustment keeps the left sleeve behind the bezel as the head and right arm emerge. The previous fit left a sliver of the sleeve over the side rail.
- `phone-framing.ts` provides linear reveal progress from the front-facing angle to the end of the turn. `phone-oob.tsx` uses that progress to grow the character across the full reveal. Translation and phone roll still ease, while the previous scale held at its starting size until late in the turn.
- Chromium rendered seven forward checkpoints and a reverse checkpoint on the production homepage at 1440 × 900, 390 × 844, and 320 × 900. The captures showed progressive growth and a clear side rail at the final pose. Forward and reverse captures at the same position matched on all three sizes. The production build, TypeScript, targeted ESLint, and `git diff --check` passed. User visual review is pending.

## Bezel occlusion for Spider-Man's left side

- `phone-oob-character.tsx` tilts the baked pose forward and seats it deeper toward the side of the display. At the end of the turn, the existing display aperture hides the left hand, hips, and left leg behind the bezel while the head and right arm emerge. The GLB and shared phone renderer required no changes.
- Chromium rendered the production scroll at 1440 × 900, 390 × 844, and 320 × 900. The captures showed the requested occlusion at the end of the turn, no isolated knee outside the bezel, and matching poses at the same position on reverse scroll. No browser errors were reported. The production build, TypeScript, targeted ESLint, and `git diff --check` passed. User visual review is pending.

## Spider-Man setback and left-hand clearance

- The Spider-Man pose in `phone-oob-character.tsx` ends 9% of the display width deeper behind the glass. A lateral adjustment increased the projected minimum gap between the left hand and the edge of the display from 5.6% to 10.6% of the display width across the sampled turn.
- Chromium rendered the production scroll at 1440 × 900, 1920 × 911, 390 × 844, and 320 × 900. The final captures showed the left hand inside the display with a visible gap from the bezel. Forward and reverse captures at the same scroll position matched. Production build, TypeScript, targeted ESLint, and `git diff --check` passed. User visual review is pending.

## Partial Spider-Man emergence

- The character fit now stops with the left hand and part of the hips behind the glass. A lateral shift keeps that hand visible through the display while the head and right arm project beyond the bezel.
- Measurements of the optimized mesh at the final pose placed the left hand behind the glass and within the screen opening, the right hand in front, and hip geometry on both sides. Chromium rendered the transition at 1440 × 900, 390 × 844, and 320 × 900 and all seven development preview angles. Forward and reverse screenshots at the same scroll position matched on all three sizes. Production build, TypeScript, targeted ESLint, and `git diff --check` passed. User visual review is pending.

## Previous full Spider-Man emergence

- The old depth endpoint still left the farther hand behind the glass, where the display aperture cut off its projection. `phone-oob.tsx` fits the full pose inside the opening during transit and advances the character past the glass using its measured depth bounds. The character grows to showcase size after clearing the plane.
- `phone-framing.ts` accounts for the character group's scale when projecting its exterior bounds. The screen render cache also tracks the group's scale through its transform.
- Chromium showed both arms through the reveal at 1440 × 900, 390 × 844, and 320 × 900, and rendered all seven development preview angles. The forward and reverse captures at the same scroll position matched on all three sizes. Production build, TypeScript, targeted ESLint, and `git diff --check` passed. User visual review is pending.

## Brighter Spider-Man lighting

- `phone-rig.tsx` strengthens the forward fill from below. The Spider-Man adapter raises the linear base color on the display's cloned character materials so the dark source textures retain more visible detail in the crouched pose.
- Chromium rendered the same end-of-turn pose in both themes at 1440 × 900 and 390 × 844. Matching desktop crops of the mask, chest, and leg measured 43% to 109% higher pixel luma than the previous render. Production build, TypeScript, targeted ESLint, and `git diff --check` passed. User visual review is pending.

## Sky-blue palette and phone backdrop

- `globals.css` uses pale sky blue in light mode and navy in dark mode. The particle network, borders, accent text, and phone glow follow the cooler palette.
- The phone's offscreen display pass composites Spider-Man over a small generated sky gradient. The scene no longer loads Dust II. The glass mask, character fit, and scroll turn still use the existing geometry. The two active GLBs total 1,734,060 bytes before transfer compression.
- Chromium screenshots at 1440 × 900 and 390 × 844 showed the page and emerged phone in both themes. The measured base text and control color pairs ranged from 6.80:1 to 16.18:1. Each run requested only the two active GLBs and two Basis files, with no runtime exceptions. Production build, TypeScript, application ESLint, and `git diff --check` passed. User visual review is pending.

## Spider-Man Opt Low smartphone scene

- The homepage and development preview load `spiderman-opt-low.glb`. The supplied GLB is 1,448,680 bytes and has two meshes with 42,028 triangles. The pose is baked into the meshes. The shared loader decodes its Meshopt and KTX2 data locally.
- The character adapter defines the waist, feet, and orientation in the asset's coordinates. The shared scene fits the pose to the display, masks it at the glass, and frames the portion that emerges. The Dust II floor sits below the airborne pose and fills the display down to the lower bezel.
- The live scene uses the existing phone turn and lazy-loading trigger. The CS2 rifle and cartridge sequence, its fade, and its dedicated scroll range were disconnected. The three active GLBs total 2,026,544 bytes before transfer compression. Credits and scene descriptions now name the model from the supplied asset metadata.
- Chromium rendered all seven development preview angles and the production scroll at 1440 × 900, 390 × 844, and 320 × 900. Each successful run requested only the three active GLBs and the two Basis decoder files, once each. Reverse scroll and the blocked-model fallback were exercised. The production build, TypeScript, application ESLint, and `git diff --check` passed. User visual review is pending.

## Ask AI limited to development

- `lib/chat/limits.ts` requires a development build and an explicit `CHAT_ENABLED=true`. The homepage uses that gate to omit the terminal, and `POST /api/chat` returns 404 before reading the request body or calling the model when disabled. `.env.example` documents the default.
- A local production build with `CHAT_ENABLED=true` returned 404 for the endpoint and omitted the terminal in all four locales. Chromium verified the Indonesian homepage with the 3D scene, four project cards, and footer. The development flag cases, production build, TypeScript, targeted ESLint, and `git diff --check` passed. The deployed site still needs the updated build.

## More visible background links

- The particle backdrop in `animus-backdrop.tsx` now draws 1 px links with higher opacity in both themes. Dots and hover links also have higher opacity, with the existing particle count and motion settings.
- Chromium production screenshots at 1440 × 900 and 390 × 844 show the links in light and dark mode. The four runs reported no runtime exceptions. The production build, TypeScript, targeted ESLint, and `git diff --check` passed. User visual review is pending.

## Automatic 3D loading

- `phone-scroll.tsx` starts loading the scene once its section enters a 200 px viewport margin. The activation button and its four localized labels were removed. The turn and flight tracks reserve space before loading, and the animation follows scroll position after the scene mounts.
- Chromium on the production build showed the model at the top of the 1440 × 900 desktop homepage without input. At 390 × 844, it made zero model or decoder requests at the top and loaded the scene after scrolling near it, with the same document height and scroll position before and after loading. All seven assets loaded once at each size. The turn, flight, reverse scroll, and blocked-model fallback passed.
- TypeScript, targeted ESLint, the production build, and `git diff --check` passed. Physical-device performance and user visual review are pending.

## Previous on-demand 3D and case-study SEO

- This iteration replaced the homepage scene observer with a localized 3D button before automatic loading was restored. It introduced one scene status for loading and fallback and moved the Reduced Motion rule for intro translation to CSS.
- `phone-rig.tsx` memoizes the cloned phone and its screen lookup. The shared character loader starts the character and prop requests together. Flight visibility and the profile fade read the same MotionValue. The existing pose, camera framing, and scroll choreography still run after activation.
- Selected Work renders the existing localized summaries and project links in the initial HTML and defers case-study prefetch until navigation. The locale homepage supplies the profile schema, and work pages supply article schema and their own Open Graph and Twitter titles and descriptions. The locale proxy excludes the generated favicon URL, which previously redirected to a localized 404.
- A cache-disabled Chromium production run at 1440 × 900 and 390 × 844 showed zero GLB or Basis requests before activation. The homepage transferred about 0.78 MB and 0.73 MB respectively in the initial test window. The five models and two decoder files each loaded once after activation and transferred 4.13 MB. Chromium rendered the turn and flight, restored the intro on reverse scroll, and kept the projects accessible when the phone asset request was blocked.
- TypeScript, ESLint for the application source and proxy, the production build, and the Git whitespace check passed. Checked the raw HTML for all 20 localized pages, the sitemap, robots.txt, and the favicon. Canonical URLs were tested with a configured test domain. Deployed indexing, real-device performance, and user visual review are pending.

## Half-height phone zoom

- Reduced the peak to 50% of the viewport height. The starting height is also capped on short screens so the turn never zooms out toward the peak.
- Chromium measured 450 px at 1440 by 900 and 422 px at 390 by 844. Both additional viewports reached the 50% target, and the case stayed inside the Canvas through the turn. Cartridge alignment and exit, TypeScript, targeted ESLint and the Git whitespace check passed. User visual review is pending. [Desktop](../coverage/phone-zoom-50-qa/peak-1440.png), [mobile](../coverage/phone-zoom-50-qa/peak-390.png)

## Reduced phone zoom

- Lowered the homepage phone peak from 70% to 60% of viewport height, retaining the earlier starting size and scroll-driven growth.
- Chromium measured a 540 px peak at 1440 by 900 and 506.4 px at 390 by 844. The 320 by 568 viewport reached the same 60% target. Forward growth, reverse scroll, and cartridge alignment and exit passed at all three sizes. TypeScript, targeted ESLint and the Git whitespace check passed. User visual review is pending. [Desktop](../coverage/phone-zoom-qa/peak-1440.png), [mobile](../coverage/phone-zoom-qa/peak-390.png)

## Shared phone rig and framing cache

- The homepage and preview import the same model rig and lights from `phone-rig.tsx`. Canvas layout and the opacity composite stay in the homepage Canvas. Camera framing lives in `phone-framing.ts` and measures the start and end outlines only when the camera distance changes. Each subsequent scroll frame measures the current outline and keeps the live muzzle position in the fit.
- Chromium matched the visible phone geometry at 54 checkpoints across six viewport sizes and matched the projectile at 36 checkpoints. The seven preview angles loaded with the expected assets and zero runtime exceptions. TypeScript, targeted ESLint and the Git whitespace check passed. Frame-time improvement was not measured. [Browser checks](../coverage/phone-refactor-qa/verification.json)

## Phone growth through the scroll turn

- The homepage camera zoom now follows the projected outline of the phone. It starts at the previous size and grows to a 70% viewport-height target at the end of the turn. The larger Canvas remains centered over the existing sticky slot and fits the case and muzzle into the available width.
- Chromium measured increasing height and full Canvas bounds on six viewport sizes. The phone reached 630 px at 1440 by 900 and 70% in five sizes. At 390 by 844, the width fit limited the peak to 538 px (63.8%). Reverse scroll returned the phone to a smaller size.
- The cartridge keeps its initial barrel alignment. When the larger scene puts the muzzle near the left edge, the departure limits the distance traveled before the existing close-up tracking takes over. Desktop and two mobile Chromium checks confirmed visible departure and close-up frames, exit, and reverse scroll. TypeScript, targeted ESLint and the Git whitespace check passed. User visual review is pending. [Desktop](../coverage/phone-growth-qa/peak-1440.png), [mobile](../coverage/phone-growth-qa/peak-390.png), [sizes](../coverage/phone-growth-qa/summary.json), [flight](../coverage/phone-growth-qa/flight.json)

## Certifications in the phone scroll

- The Engineering Skills grid now shows AWS Certified Cloud Practitioner beside Education. A localized disclosure below the grid keeps the other 20 certifications in the same parallax column. The former standalone section and the duplicate AWS entry were consolidated into this placement.
- Chromium verified the four locales at 320 to 1440 CSS pixels, the collapsed and expanded layouts, keyboard toggling, and one visible AWS entry in each locale. At 1440 by 900 the certification was readable while the phone advanced through the turn and reversed. TypeScript, targeted ESLint and the Git whitespace check passed. User visual review is pending. [Desktop](../coverage/cert-scroll-qa/desktop.png), [mobile](../coverage/cert-scroll-qa/mobile.png), [checks](../coverage/cert-scroll-qa/verification.json)

## Left-facing cartridge launch

- Increased the final phone turn from 228 to 238 degrees relative to the back-facing start. The cartridge starts along the muzzle axis and keeps that heading through the close-up. The existing close-up framing still guides its position after departure.
- Chromium verified leftward muzzle projection, initial trajectory and cartridge orientation, approach, exit and reverse scroll at 1440 by 900 and 390 by 844. TypeScript, targeted ESLint and the Git whitespace check passed. User visual review is pending. [Launch preview](../coverage/phone-barrel-yaw-qa/launch-1440.png), [browser measurements](../coverage/phone-barrel-yaw-qa/verification.json)

## Dust II courtyard crop

- Surveyed the display camera across the current phone turn at five viewport sizes and in the preview. Cropped the active `de_dust2-opt.glb` to triangles inside the sampled camera frusta with a 20% lateral margin. The retained 23 textures are byte-identical. The existing camera, floor anchor, materials and choreography are preserved.
- The map shrank from 481,400 to 292,484 bytes, and from 9,294 to 2,504 triangles. The five active GLBs total 4,245,888 bytes. The full optimized map is backed up in `model-backups/originals/de_dust2-opt-full.glb`.
- Chromium matched the complete display render at 62 checkpoints across the preview and seven homepage viewport sizes, including reverse progress. It loaded the installed URL with the smaller byte count and the expected triangle count. Other browsers and future camera paths remain unverified. User visual review is pending. [Preview](../coverage/dust-crop-qa/after-preview.png), [comparison](../coverage/dust-crop-qa/verification.json), [wide viewports](../coverage/dust-crop-qa/wide-verification.json)

## Optimized GLB integration

- The homepage and phone preview load the supplied `cs2_model-opt.glb`, `weapon_hand_r_32-opt.glb`, `bullet-opt.glb`, and `de_dust2-opt.glb` as applicable. They share one GLTFLoader configured for Meshopt and KTX2. Basis JavaScript and WASM are served locally from `/basis/`. The active pose is still selected by its authored name.
- The five production GLBs total 4,434,804 bytes, down 77.8% from 19,982,828 bytes. The phone uses its original file. The original and intermediate files were moved to `model-backups/originals/` and `model-backups/intermediate/` with matching hashes. Git, Vercel uploads and Next.js output tracing exclude the backup directory.
- TypeScript, ESLint with local QA and the vendored Basis script excluded, the production build and `git diff --check` passed. The build reported the existing local `NEXT_PUBLIC_SITE_URL` warning. All five production GLBs and both Basis files responded successfully. All 16 original, intermediate and backup URLs returned 404, and all 15 production trace manifests exclude these files. [Asset audit](../coverage/glb-integration-qa/asset-audit.json)
- Chromium rendered all seven development preview angles and verified the named bones, grip, muzzle and skinning. The production homepage completed the scroll sequence and its reversal at 1440 by 900 and 390 by 844. Each page requested its model and decoder assets once with zero decoder or runtime errors. The supplied compression produces small texture differences in the visual comparison. User visual review and other browsers remain pending. [Preview](../coverage/glb-integration-qa/compare-after.png), [production checks](../coverage/glb-integration-qa/production-verification.json)

## GLB texture compression

- Replaced the four active environment, character, prop and cartridge GLBs with copies that use lossless WebP for 56 textures. Each converted texture decoded to the same pixels. The prop loses 22 clips unused by the runtime. Geometry, skin data, node transforms, materials, credits and the active character clip were preserved.
- The five active GLBs total 19,982,828 bytes, down from 23,382,424 bytes (14.5%). The original `phone.glb` stays byte-for-byte identical. Its test repack saved 8 bytes.
- Chromium loaded the active URLs without interception or runtime exceptions. The seven preview angles rendered successfully. Three preview captures and the desktop and mobile cartridge close-ups matched the original pixels. The homepage also restored the close-up on reverse scroll. User visual review and checks in other browsers remain pending. [Verification](../coverage/glb-size-qa/installed-verification.json)

## CS2 character animation cleanup

- The shared phone character loader selects the first `tools_preview_characters/models/ctm_sas/ctm_sas_variantf.vm.001` clip by exact name. The rig samples its only keyframe at 0 seconds before applying the existing boot corrections.
- Trimmed `public/models/cs2_model.glb` from 394 clips to that one clip. The file dropped from 42,750,356 to 12,447,040 bytes. Verified that the retained keyframe, geometry, skin data and textures match the original byte for byte. The original is backed up locally under ignored coverage.
- Chromium compared the before and after rigs at all seven preview angles. Joint transforms and triangle counts matched at every angle, and the front, 45-degree and back screenshots were identical. Chromium loaded the smaller GLB without runtime exceptions and returned to the same phone angle when scrolling back to the same homepage position. User visual review is pending. [45-degree preview](../coverage/cs2-animation-qa/after-45.png)

- Removed the redundant hero View Work button. Selected Work follows the contact row in normal document flow. Chromium verified the contact links and Selected Work heading at 1440 × 900 and 390 × 844. TypeScript, targeted ESLint and `git diff --check` passed. [Mobile hero](../coverage/hero-work-qa/id-390.png)

## One Selected Work list

- Removed the animated proof heading, repeated employer metrics and their cartridge connector component. Selected Work is the homepage's sole project list and retains the direct project and case-study URLs. Removed the per-frame connector projections and updated the localized animation description.
- Chromium verified the four project destinations and the standalone cartridge approach, exit and reverse at 1440 × 900 and 390 × 844 with Reduced Motion. The repeated heading and overlay are absent in both viewports. TypeScript, targeted ESLint and `git diff --check` passed. [Browser measurements](../coverage/work-dedup-qa/verification.json)

## Direct project links

- The primary Trainge, PropertyLimBrothers and Wedding RSVP cards open the exact project URLs Richard supplied. A separate Case study link opens the corresponding localized article. The Shopee card opens its case study.
- Removed the Live Demos section and the synthetic property comparison from the homepage and case study. The Trainge article now links directly to the marketplace, the PLB article to Nucleus, and the Wedding RSVP article to the invitation landing.
- Chromium verified all card links and 16 localized case-study pages at 320–1440 CSS px, including direct navigation from the Wedding RSVP card. TypeScript, targeted ESLint and `git diff --check` passed. Earlier endpoint checks returned HTTP 403 for Trainge and a DNS failure for Nucleus in this environment. [Mobile layout](../coverage/direct-project-links-qa/id-390.png), [link checks](../coverage/direct-project-links-qa/verification.json)

## Front-end positioning and project order

- Richard's project notes and LinkedIn screenshots place Trainge first for impact and give Shopee the longest tenure. The hero now describes Richard as a Front-End Engineer. Selected Work shows Trainge, Shopee, PropertyLimBrothers and Wedding RSVP in that order. Existing case-study URLs remain stable. The 3D scene shows callouts for the three employers.
- Trainge explains the four booking calendar views, overlap detection in the interface, Bitbucket pipeline checks, internationalization and technical SEO. Lighthouse SEO 60 → 90 is the headline result. The original Merchant Center report remains unavailable for public review. The direct-site request returned HTTP 403 in this environment. The verified product link points to its public App Store listing. [Trainge App Store listing](https://apps.apple.com/us/app/trainge-sweat-coach-venue/id1464895421)
- Shopee describes 3 years 7 months and the progression from Junior Engineer to Game Engineer and Full Stack Engineer, with frontend ownership on lending admin tools and limited backend work. The reported lending system throughput and Treasure Chest UI performance are attributed to their respective projects. PLB describes a five-month engagement focused on charts, filters, shareable query parameters and REST integration. The supplied Nucleus URL did not resolve in this environment, so the existing synthetic PLB demo is still available.
- Wedding RSVP is a fourth, personal case study. The supplied deployment returned HTTP 200 and showed the invitation landing. The verified review covered the public landing. The case study describes the personalized guest workflow without exposing guest records or presenting a public RSVP demo. The Ask AI data reflects the same role and project scope.
- Chromium verified the four card destinations and all 16 localized case-study views at 320–1440 CSS px. It also verified the three animated callouts in the new order. The sitemap returns 20 entries, including four Wedding RSVP URLs. TypeScript, targeted ESLint and `git diff --check` passed. Visual review is pending. [Selected Work on mobile](../coverage/portfolio-priority-qa/id-390-work.png), [Trainge case study](../coverage/portfolio-priority-qa/en-1440-trainge.png), [measurements](../coverage/portfolio-priority-qa/verification.json)

## Portfolio review P0–P1 — direct work access and case evidence

- P0 adds a localized View Work CTA and one canonical Selected Work list immediately after the homepage intro, before Tech Stack. Each case-study link is available in normal document flow during loading and throughout the scroll sequence. The 3D sequence continues to display compact, decorative metric callouts. The hero and footer now download the supplied PDF. The certifications list no longer renders a zero for an empty skill list or claims verification without links.
- The former Vue demo was removed from the featured slot after the public Firebase-backed deployment denied list access. It is maintained outside this repository. The featured slot now opens the working property comparison demo on the PropertyLimBrothers case-study page. The demo uses synthetic transactions, local budget and floor-area filters, median price per square foot by area, and an empty-state message. Its WebP preview is a browser capture of the demo. The original property dataset, the production table behavior, and the reported research-time result are described separately. The measurement period, baseline and sample size are still unavailable for public review.
- Trainge now labels 1,400 → 3,500 as the reported Merchant Center product count. The original report and exact product status are unverified. Shopee's case-study card now leads with approximately 14,000 daily operations. The campaign mini-game remains in the case study as other work.
- The phone screen uses its local background color while the map loads or is unavailable. The obsolete `/phone-corridor.webp` request is gone. Chromium verified the turn completes and all three visual callouts connect at the showcase checkpoint.
- Chromium checked the hero jump, the three early case-study links, both PDF links, the demo preview and navigation, and the live filter, median, table and empty states in English, Indonesian, German and Chinese at 320–1440 CSS px. The PDF returned HTTP 200 with a valid PDF header. TypeScript, targeted ESLint and `git diff --check` passed. User review is pending. [Selected Work](../coverage/portfolio-p0-p1-qa/selected-work-en-1440.png), [mobile demo](../coverage/portfolio-p0-p1-qa/property-demo-id-390.png), [3D callouts](../coverage/portfolio-p0-p1-qa/phone-visual.png), [measurements](../coverage/portfolio-p0-p1-qa/verification.json)

## Live demos showcase

- Added a localized section after the three Proof of Work callouts and before Ask AI. `live-demos.tsx` uses a real, 14 KB WebP screenshot and a visible demo link in one keyboard-focusable target, plus a separate source link. Each demo description names an interaction the visitor can try. Project URLs and preview paths are set in `compose-home.ts`. [Developer portfolio guidance](https://storage.googleapis.com/joshwcomeau/building-an-effective-dev-portfolio.pdf#page=26), [W3C guidance for descriptive links](https://www.w3.org/WAI/WCAG21/Techniques/html/H30)
- Vue User Form is the first demo. Its public app opens without a login. Chromium verified opening Advanced Filters and Add User and captured the empty form. The user list kept loading during the check, so the showcase copy covers only those verified interactions. The wedding deployment returned HTTP 404, and a public Maison Grasse deployment could not be verified. The employer case studies contain the documented outcomes available for sharing. [Vue demo](https://vue-user-form-seven.vercel.app/), [source repository](https://github.com/Ray-03/vue-user-form), [NN/g portfolio guidance for restricted work](https://www.nngroup.com/articles/ux-design-portfolios/)
- Chromium verified the card placement, screenshot, clickable target and source URL at 320–1440 CSS px in all four locales. Clicking the screenshot opened the demo in the same tab. TypeScript, targeted ESLint and `git diff --check` passed. User visual review is pending. [Desktop](../coverage/live-demos-qa/en-1440.png), [mobile](../coverage/live-demos-qa/id-390.png), [measurements](../coverage/live-demos-qa/verification.json)

- Removed Ceph from the homepage Data & Analytics grid in `tech-stack.tsx`. Chromium verified the four remaining entries and logos at 1440 px and 390 px. Targeted ESLint and `git diff --check` passed. User visual review is pending.

## Cloud tools and deployment skills

- The Cloud row in `tech-stack.tsx` lists AWS, Google Cloud and Docker. The four dictionaries mention Cloud Run in the Cloud deployment skill as an example of deploying applications.
- Chromium verified the three logos, the Cloud Run placement and tile bounds in all four locales at 320–1440 CSS px. TypeScript, targeted ESLint and `git diff --check` passed. User visual review is pending. [Measurements](../coverage/cloud-stack-qa/verification.json)

## Tech Stack row wrapping

- Front-End, Data & Analytics and Cloud each rendered their supporting tools in a separate list, forcing a second line even when the first had room. `tech-stack.tsx` now uses one auto-filling grid per category. Labels wrap within their tiles as the available width changes.
- Chromium verified all eight grids at 320, 390, 1024, 1440 and 1920 CSS px in all four locales. Front-End, Data & Analytics and Cloud each fit on one row at 1440 and 1920 px. Narrow widths filled each row before wrapping. At 1920 × 910, the phone turn reached 100% with the Engineering Skills heading at y=256 CSS px. TypeScript, targeted ESLint and `git diff --check` passed. User visual review is pending. [Desktop](../coverage/stack-wrap-qa/en-1920-910.png), [mobile](../coverage/stack-wrap-qa/id-390-844.png), [measurements](../coverage/stack-wrap-qa/verification.json)

## Homepage testimonials

- `testimonials-section.tsx` uses the five existing recommendations. The cards preserve each locale's quote, name, role, company and date and use initials for the avatar. The heading and playback controls are localized in all four dictionaries.
- The original loop was gated to desktop widths and could pause if the mouse was already over the cards when they scrolled into view. The CSS module now enables the same slow, right-moving loop across viewport widths when motion is allowed. The homepage keeps playback governed by the visible Pause and Resume control. The visual repeat remains hidden from assistive technology, and keyboard focus on the list or Reduced Motion enables manual browsing.
- Chromium reproduced the original behavior and then verified autoplay under the desktop pointer at 1440 × 900, touch Pause and Resume at 390 × 844 and 320 × 568, and stable placement while paused. Keyboard navigation and Reduced Motion also passed. TypeScript, targeted ESLint and `git diff --check` passed. User visual review is pending. [Desktop](../coverage/testimonial-autoplay-qa/en-1440-false.png), [mobile](../coverage/testimonial-autoplay-qa/id-390-false.png), [measurements](../coverage/testimonial-autoplay-qa/verification.json)

## SEO and tracking in Tech Stack

- `tech-stack.tsx` now uses one icon-and-label markup for all entries. The SEO and tracking row contains Lighthouse and Google Tag Manager. The localized Engineering Skills SEO description names JSON-LD for structured data and Google Merchant Center for managing product feeds.
- Chromium checked the loaded logo and label on every Tech Stack entry, the placements of both SEO examples, and the horizontal card bounds across all four locales at 320–1440 CSS px. User visual review is pending. [Desktop grid](../coverage/testimonials-qa/stack-en-1440-900-dark.png), [mobile grid](../coverage/testimonials-qa/stack-id-390-844-light.png)

## Proof of work cards

- Each card shows the employer mark next to the company name and a result panel beside the project title on desktop. At narrower widths the result sits below the title. The links, sequential reveals and scroll behavior use the existing proof of work section.
- All four dictionaries supply a featured result that the homepage and case study share. The cards highlight 600k+ property records for PropertyLimBrothers, 1,400 → 3,500 indexed products for Trainge, and a 60 FPS campaign mini-game for Shopee. The results use the existing case study figures.
- The three marks are served locally from `public/work-logos`. [PropertyLimBrothers official channel](https://www.youtube.com/@PropertyLimBrothers), [Trainge app listing](https://apps.apple.com/us/app/trainge-sweat-coach-venue/id1464895421), [Shopee Careers](https://careers.shopee.sg/)
- Chromium checked the cards in English, Indonesian, German and Chinese from 320 × 568 to 1920 × 910, including portrait, landscape, light, dark and Reduced Motion. All three marks loaded. Cards stayed within the viewport and responded to pointer input, revealed in sequence, and restored on reverse scroll. The Shopee link opened its case study with the 60 FPS result. Blocking the cartridge asset left three visible cards in the fallback layout. TypeScript, targeted ESLint and `git diff --check` passed. [Desktop](../coverage/proof-results-qa/en-1920-910.png), [mobile](../coverage/proof-results-qa/en-390-844.png), [fallback](../coverage/proof-results-qa/en-390-844-fallback.png), [measurements](../coverage/proof-results-qa/verification.json)
- User visual approval of the cards is pending. The homepage has no work screenshots in the repository.

## Tech Stack and Engineering Skills

- Tech Stack keeps the existing logo grid and now lists supporting tools in their relevant rows. React Query and Zustand sit under Front-End, MySQL and Ceph under Data & Analytics, and Cloud Run under Cloud. JSON-LD, Google Merchant Center, Lighthouse and Google Tag Manager appear in a compact SEO and localization row. The homepage Cloud list uses AWS as the platform label.
- Engineering Skills describes capabilities in interactive interfaces, technical SEO and localization, APIs and transactions, data and storage, cloud deployment, and AI-assisted development. Updated all four dictionaries to remove the repeated tool names from the capability copy.
- Chromium checked both sections at viewport widths from 320 to 1475 CSS px across all four locales, including tool placement and horizontal bounds. The desktop phone turn still finished with Engineering Skills in the upper third of the viewport. TypeScript, targeted ESLint and `git diff --check` passed. [Desktop](../coverage/stack-skills-qa/en-skills.png), [mobile](../coverage/stack-skills-qa/id-stack.png), [measurements](../coverage/stack-skills-qa/verification.json)

## Cartridge continuation after proof of work

- The previous flight ended with a centered close-up. `phone-scroll.tsx` preserves the distance for the shot and showcase and appends the final quarter of the extended track. `phone-bullet.tsx` moves the original, fixed-scale GLB toward and past the left of the camera, and `phone-canvas.tsx` temporarily uses a closer near plane during the final draw. `phone-proof-trail.tsx` fades the connectors while keeping the three links available. All four animation descriptions include the exit.
- Chromium at 1920 × 910, 390 × 844 with Reduced Motion, and 667 × 375 verified the three reveals, the approach and left-edge exit, stationary hold, and forward/reverse restoration. The final viewport contained no cartridge pixels and retained all three proof links. At 1920 × 910 the last phase used 273 CSS px, and the sampled cartridge grew from 227 to 754 px wide before leaving view. TypeScript, targeted ESLint and `git diff --check` passed. User visual review remains pending. [Close-up](../coverage/phone-cartridge-exit-qa/1920-910-work.png), [fly-through](../coverage/phone-cartridge-exit-qa/1920-910-0.9125.png), [measurements](../coverage/phone-cartridge-exit-qa/verification.json)

## SAS brand icon

- Replaced the generic chart icon with the blue S-mark from the public touch icon linked by the SAS homepage. The 76 px PNG is served locally and displayed with a circular crop. Chromium verified the icon and its 28 px layout in all four locales. TypeScript, targeted ESLint and `git diff --check` passed. [SAS source image](https://www.sas.com/etc/designs/saswww/apple-touch-icon-76x76.png)

## Dust II lower display edge

- Reproduced the lower-right opening at 71% turn progress. Rays through the old view ran beyond the courtyard geometry near a foreground crate. At steeper angles, the display camera could also clip the floor where it meets the lowest edge of the glass.
- `phone-screen-map.ts` now uses a nearby flat area looking toward the enclosed side of the courtyard. `phone-oob.tsx` extends the near plane for this environment and scales the frustum to keep it aligned with the glass. The character and prop still use the glass clipping plane. The Dust II asset remains the original GLB.
- Chromium recorded 19 forward and reverse samples each at 1920 × 910 and 390 × 844. A ray sweep found terrain in all 1,672 sampled lower-screen rays per viewport, and the ground height at both boot contacts matched the fitted floor. TypeScript, targeted ESLint and `git diff --check` passed. User visual review remains pending. [Before](../coverage/phone-courtyard-qa/before-0.71.png), [desktop after](../coverage/phone-courtyard-qa/fixed-0.71.png), [mobile after](../coverage/phone-courtyard-qa/fixed-mobile-0.71.png), [measurements](../coverage/phone-courtyard-qa/fixed-checks.json)

## SAS in Tech Stack

- Moved SAS from Skills to the renamed Data & Analytics group in Tech Stack and paired it with a chart icon. Chromium checked the entry, its bounds and the absence of duplicate Skills text in all four locales at widths from 320 to 1475 CSS px. TypeScript, targeted ESLint and `git diff --check` passed.

## Prop emergence through the phone display

- Reproduced the detached prop tip near Skills. Chromium measured the first sampled crossing about 11.7 mm outside the display edge in model space. The glass clipping plane exposed that geometry alongside the bezel.
- `phone-oob-character.tsx` gives the shared subject and courtyard a lateral offset while retracted. `phone-oob.tsx` eases that offset out using the same emergence progress as depth and keys the display cache by the complete interior position. The end pose retains its original geometry positions and yaw.
- Chromium sampled 45 forward and reverse poses each at 1920 × 910 and 390 × 844. The measured prop crossings stayed inside the glass bounds, with at least 2.1 mm of lateral clearance in model space. The desktop comparison shows the previously detached tip gone at the same scroll position. The wheel test verified launch alignment, stationary hold and all three callouts. TypeScript, targeted ESLint and `git diff --check` passed. User visual review remains pending. [Before](../coverage/phone-prop-aperture-qa/before-0.84.png), [desktop after](../coverage/phone-prop-aperture-qa/after-0.84.png), [mobile after](../coverage/phone-prop-aperture-qa/mobile-0.84.png), [measurements](../coverage/phone-prop-aperture-qa/after.json)

## Testing and game development in Tech Stack

- Moved Cypress and Jest to Testing and Cocos Creator to Game Development in Tech Stack. Each tool has a local logo and visible label. The four locales use localized headings, and Skills omits the duplicate entries. Cypress and Jest use Devicon assets, and Cocos Creator uses the logo published by its engine project. [Cocos Creator logo source](https://github.com/cocos/cocos-engine)
- Chromium loaded all 18 logos in all four locales at widths from 320 to 1475 CSS px. At 1475 × 910 the phone turn covered 791 CSS px and finished with Skills in the upper third of the viewport. The case-study callouts and reverse scroll passed. TypeScript, targeted ESLint and `git diff --check` passed. [Desktop](../coverage/stack-testing-games-qa/en-1475-light.png), [measurements](../coverage/stack-testing-games-qa/verification.json)

## Expired certifications removed

- Removed three expired Dicoding credentials from all four homepage dictionaries based on their recorded dates. Chromium verified their absence and checked that the active AWS and Dicoding credentials and the AWS re/Start completion entry remain listed in all four locales. Targeted ESLint and `git diff --check` passed.

## Phone display restored on reverse scroll

- Chromium reproduced the blank Dust II display by jumping from the fully faded flight back to the turn near Skills. The transform callback set `PhoneSpin.visible` from the previous frame's fade before the flight callback updated it. The offscreen display pass then rendered zero geometry and cached only the sky color for the new pose. Switching themes while the phone was fully faded could also cache an empty display.
- `phone-canvas.tsx` now applies visibility only inside the final composite. It restores the phone subtree after the fully faded frame, so subsequent offscreen passes always have the character and courtyard available. The display still uses its cached image when the pose and lighting are unchanged.
- Chromium at 1920 × 910 and 390 × 844 verified identical display texture checksums at matching forward and reverse poses, including after a dark-to-light theme round trip while fully faded. The faded phone stayed hidden in the main view, all three callouts appeared and the projectile hid on reverse scroll. TypeScript, targeted ESLint and `git diff --check` passed. User visual review remains pending. [Desktop before](../coverage/phone-reverse-texture-qa/before-fast-reverse-1920.png), [desktop after](../coverage/phone-reverse-texture-qa/after-fast-reverse-1920.png), [mobile after](../coverage/phone-reverse-texture-qa/after-reversed-390.png), [measurements](../coverage/phone-reverse-texture-qa/after.json)

## Cocos Creator skill

- Added Cocos Creator under Game Development in all four localized Skills sections and in the Ask AI profile data. Chromium verified the entry at widths from 320 to 1475 CSS px. TypeScript, targeted ESLint and `git diff --check` passed. User visual review remains pending.

## AI workflow and testing skills

- The four localized Skills sections describe using AI to investigate bugs and prototype changes, then reviewing the code and verifying behavior in the browser. Testing lists Cypress for end-to-end tests and Jest for unit tests. The Ask AI profile includes the same skills.
- Chromium verified the rendered copy and its horizontal bounds at 320, 390, 1024 and 1475 CSS px across all four locales with zero runtime exceptions. TypeScript, targeted ESLint and `git diff --check` passed. User visual review remains pending.

## JavaScript, HTML, SAS and AI-assisted development

- The Front-End group adds a local Devicon JavaScript logo. The stack uses a three-column icon layout on narrow screens. All four locales list semantic HTML under Front-End, SAS under Data & Systems based on the user's experience working with data, and AI-assisted development under Skills with prototyping, debugging, diff review and browser testing. The Ask AI profile data includes the same topics.
- Chromium at 320, 390, 1024 and 1475 CSS px checked all 15 icons and the Skills copy across the four locales. The desktop light and dark renders passed, and the desktop turn still ended near the top of Skills. The three case-study callouts and reverse scroll passed. TypeScript, targeted ESLint and `git diff --check` passed. User visual review remains pending. [Desktop](../coverage/stack-web-data-ai-qa/en-1475-light.png), [mobile](../coverage/stack-web-data-ai-qa/id-320.png), [browser checks](../coverage/stack-web-data-ai-qa/verification.json)

## Categorized Tech Stack

- The homepage shows 14 labeled logos across Front-End, Mobile, Back-End, Data & Search and Cloud. The Mobile row uses local Devicon assets for Flutter and Dart. The four locale dictionaries supply the category headings. The profile data also lists Flutter and Dart so Ask AI can report the same skills.
- The Skills copy prioritizes documented work such as virtualized dashboards, multilingual SEO and high-volume transactions. React Query and Zustand remain in the Front-End text, and cloud service names remain in Skills. The selection follows engineering career guidance to include role-relevant tools and give project context for accomplishments. [Harvard SEAS portfolios](https://seas.harvard.edu/office-student-career-development/resources-undergraduate-students/resumes-portfolios), [MIT career toolkit](https://capd.mit.edu/resources/career-toolkit-crafting-an-effective-resume/)
- Chromium loaded all 14 icons and verified category labels in all four locales at widths from 320 to 1475 CSS px. It rendered both themes on desktop. At 1475 × 910, the desktop turn used 641 CSS px and finished with Skills 256 CSS px from the viewport top. The three case-study callouts appeared and reverse scroll restored the starting pose. TypeScript, targeted ESLint and `git diff --check` passed. User visual review remains pending. [Desktop light](../coverage/tech-stack-groups-qa/en-1475-light.png), [mobile](../coverage/tech-stack-groups-qa/id-320.png), [measurements](../coverage/tech-stack-groups-qa/verification.json)

## Homepage contact click fix

- Chromium hit testing found that the full-width Three.js canvas received pointer events over all four contact links on desktop. React Three Fiber sets its wrapper to `pointer-events: auto` by default. `phone-canvas.tsx` overrides that setting for the scroll-driven canvas so clicks reach the contact links below.
- Trusted Chromium clicks reached Email, LinkedIn, GitHub and Download CV at 1475 × 910 and 390 × 844 with the canvas mounted. The test intercepted navigation after each click. Targeted ESLint and TypeScript passed. Download CV currently points to LinkedIn. A PDF or direct résumé URL is still needed for a file download.

## Tech Stack and longer desktop turn — visual review pending

- Added a Tech Stack grid after the contact links and before Skills. `tech-stack.tsx` renders 12 labeled technologies from the existing profile using local Devicon SVGs with the upstream MIT notice. The grid has four columns on desktop and three on narrow screens. The heading is localized across all four homepage variants. Each logo has empty alternative text because the adjacent label supplies its name. [Devicon source](https://github.com/devicons/devicon/tree/v2.17.0)
- `phone-scroll.tsx` measures the Skills position after the grid and includes both sections in the intro parallax and fade. `home-wheel-scroll.tsx` caps a wheel update at 8 CSS px inside the turn while retaining finer steps for short tracks. The stacked mobile layout adds content above the existing scene track.
- At 1475 × 910, Chromium measured a 501 CSS px turn with the grid and 181 CSS px with it hidden. The turn finished with Skills 218 CSS px from the top. In the matched 120 CSS px downward wheel test, the largest recorded yaw jump was 13.9° with the grid hidden and 5.5° with it visible. The reverse test with the grid peaked at 7.3°. The scene stayed at its scroll-driven pose during the hold, and the three callouts appeared in the flight range.
- Chromium checked both themes, all four localized headings and 12 loaded images per page at 1475 × 910, 1024 × 600, 390 × 844 and 320 × 568. The narrow layout fit within the viewport, and the 390 × 844 Reduced Motion check passed turn, flight, callouts and reverse scroll. TypeScript, targeted ESLint, the production build and `git diff --check` passed. The build required network access for the existing Google Fonts setup and reported the usual local canonical URL fallback. Physical wheel playback remains pending the user's visual review. [Desktop light](../coverage/tech-stack-scroll-qa/desktop-light.png), [desktop dark](../coverage/tech-stack-scroll-qa/desktop-dark.png), [mobile](../coverage/tech-stack-scroll-qa/layout-390-id.png), [measurements](../coverage/tech-stack-scroll-qa/verification.json)

## Finer wheel steps and lighter phone turn — visual review pending

- `home-wheel-scroll.tsx` uses the turn track from `phone-scroll.tsx` to split wheel input into smaller steps only over the rotation range. Reduced Motion also uses the smaller steps for wheel motions that intersect the turn and uses native wheel scrolling elsewhere. The pose remains driven by document position.
- Chromium at 1475 × 910 reduced the largest rendered yaw jump across three 120 CSS px wheel tests from 55.4° to 17.6°. The eased document steps covered at most 7 CSS px of the turn per update. Both motion preferences passed the wheel and reverse checks, the fixed-scroll hold, launch and the three callouts. [Before](../coverage/phone-turn-pacing-qa/before.json), [after](../coverage/phone-turn-pacing-qa/after.json), [Reduced Motion](../coverage/phone-turn-pacing-qa/reduced.json)
- `phone-oob.tsx` draws the fully retracted subject through the off-axis display camera and includes it in the main camera when emergence begins. This reduced the main pass from 62,276 to 6,038 triangles before emergence. The display composition and the exposed pose rendered in Chromium. Targeted ESLint, TypeScript and `git diff --check` passed. Physical-device frame pacing remains pending. [Draw counts](../coverage/phone-turn-pacing-qa/draws-after.json), [mid-turn](../coverage/phone-turn-pacing-qa/pose-0.67.png), [emergence](../coverage/phone-turn-pacing-qa/pose-0.95.png)

## Scroll-driven turn and cartridge hold — visual review pending

- In the submitted recording, the profile text and scrollbar stop moving while the cartridge continues its departure. The prior rig could finish its eased turn and advance the cartridge from an elapsed-time catch-up after the document stopped. `phone-canvas.tsx` now reads the turn directly from the scroll position and maps the early flight to a longer portion of the scroll track. The same displayed flight drives the profile fade and achievement reveals. `phone-scroll.tsx` uses the motion preference for the intro, and `home-wheel-scroll.tsx` advances the document before Framer Motion reads it.
- `phone-oob.tsx` reuses the interior display render while the phone and view are stationary. In a desktop Chromium run across six flight positions, repeated display renders dropped from 10 to zero. The display rendered again when reverse scroll changed the phone pose and when the theme changed at a fixed scroll position.
- Chromium at 1475 × 910 and 390 × 844 verified that a 120 CSS px wheel step ending before the launch point left the cartridge hidden. A step crossing the boundary showed the cartridge along the prop axis within 0.6 CSS px of the opening. Holding the resulting scroll position kept both yaw and flight progress fixed through an extra render. The three callouts, reverse scroll, targeted ESLint, TypeScript and `git diff --check` passed. Physical-device frame pacing remains pending. [Desktop measurements](../coverage/scroll-sync-qa/after.json), [mobile measurements](../coverage/scroll-sync-qa/mobile.json), [display render count](../coverage/scroll-sync-qa/screen-after.json)

## Animated homepage wheel scrolling — visual review pending

- `home-view.tsx` mounts `home-wheel-scroll.tsx` on the homepage. Vertical wheel input eases the document scroll position over roughly 200 ms of animation time. Same-direction input accumulates, and a direction change starts from the visible position. Reduced Motion uses native wheel input. Framer Motion reads the resulting document position for the phone and cartridge.
- Chromium at 1475 × 910 split a 120 CSS px wheel input into nine downward and eight upward position updates. Repeated input, immediate reversal, keyboard End, nested overflow, Reduced Motion, the cartridge launch and the three achievement reveals passed. TypeScript, targeted ESLint and `git diff --check` passed. [Scroll samples](../coverage/home-wheel-scroll-qa/verification.json)

## Left-leaning phone and cartridge pose — visual review pending

- `phone-canvas.tsx` ends the yaw sweep at 228° from the initial pose and rolls the phone to −7° as the prop emerges. `phone-bullet.tsx` reduces the additional close-up turn toward the viewer from 18° to 6°.
- Chromium confirmed a leftward screen lean and the cartridge leaving along the prop axis on desktop and mobile. The cartridge pointed left at all sampled frames and finished about 23° off the camera-facing axis. Canvas bounds, all three connector projections and reverse scroll passed. TypeScript, targeted ESLint and `git diff --check` passed. [Launch pose](../coverage/phone-left-angle-qa/launch-1475.png), [close-up](../coverage/phone-left-angle-qa/close-up-1475.png), [measurements](../coverage/phone-left-angle-qa/verification.json)

## Increased cartridge close-up yaw — visual review pending

- `phone-bullet.tsx` increases the close-up yaw from 12° to 18° toward the viewer. Chromium measured 0° at departure, about 8.2° at 40% and 18° at 97% on desktop and mobile. The model stayed inside the Canvas, and the three callout lines and reverse scroll passed. TypeScript, targeted ESLint and `git diff --check` passed. [Desktop close-up](../coverage/cartridge-yaw-18-qa/close-up-1475.png), [mobile close-up](../coverage/cartridge-yaw-18-qa/close-up-390.png), [measurements](../coverage/cartridge-yaw-18-qa/verification.json)

## Fast Refresh cartridge crash

- Fast Refresh can preserve the existing flight ref across edits. The new `heading` field was absent when the preceding ref shape was retained, so `heading.copy()` threw. `phone-bullet.tsx` now reuses `direction` for yaw and label projection after computing the trajectory. In the same browser session, Fast Refresh also left the rig's cached muzzle attached to a detached subject. `phone-canvas.tsx` now validates the muzzle's ancestry and reacquires it from the current rig when needed.
- Chromium kept the same flight ref without `heading` across Fast Refresh. The cartridge used the current muzzle, matched its heading on departure, reached the 12° close-up yaw, displayed the three callouts and rewound without runtime exceptions. TypeScript, targeted ESLint and `git diff --check` passed. [Measurements](../coverage/cartridge-refresh-qa/verification.json)

## Cartridge close-up yaw — visual review pending

- `phone-bullet.tsx` adds 12° of yaw toward the viewer from 9% to 75% of the flight. The first 9% follows the prop's heading, and the three callout anchors project from the rotated model.
- Chromium measured the added yaw at 0°, about 5.5° and 12° at 4%, 40% and 88% of flight on 1475 × 910 and 390 × 844. The cartridge stayed inside the Canvas at those samples. Connector projections and reverse scroll passed, along with TypeScript, targeted ESLint and `git diff --check`. [Desktop close-up](../coverage/cartridge-yaw-qa/close-up-1475.png), [mobile close-up](../coverage/cartridge-yaw-qa/close-up-390.png), [measurements](../coverage/cartridge-yaw-qa/verification.json)

## Visible launch in Reduced Motion — visual review pending

- With Reduced Motion enabled, one Chromium wheel step skipped the entire departure and first drew the cartridge tip 71.6 CSS px from the prop opening. `phone-canvas.tsx` now shows the opening pose and stages the initial 9% of a live launch under either motion preference. Reduced Motion goes back to direct scroll tracking after that segment.
- Chromium at 1475 × 910 measured a zero-pixel gap on the first frame, followed by several on-axis frames at full phone opacity, with and without Reduced Motion. The Reduced Motion check at 390 × 844 also started at zero pixels. All three checks passed the callouts, reload and reverse scroll. TypeScript, targeted ESLint and `git diff --check` passed. [Desktop launch](../coverage/cartridge-wheel-launch-qa/wheel-1475-true.png), [mobile launch](../coverage/cartridge-wheel-launch-qa/wheel-390-true.png), [before](../coverage/cartridge-wheel-launch-qa/before.json), [after](../coverage/cartridge-wheel-launch-qa/after.json)

## Pause decorative rendering during scroll — visual review pending

- Restored the previous turn interpolation in `phone-canvas.tsx` at the user's request. `animus-backdrop.tsx` pauses the particle renderer on native scroll and resumes it after 220 ms of idle time. The last particle frame remains visible.
- Chromium verified pause and resume with a wheel input at 1475 × 910. In a software-rendered comparison on the same page, pausing reduced the median frame interval from 106 ms to 83 ms and the 95th percentile from 267 ms to 156 ms. The cartridge tip started at the opening, and three callouts and reverse scroll passed. TypeScript, targeted ESLint and `git diff --check` passed. Physical mouse and hardware frame pacing remain pending. [Measurements](../coverage/scroll-background-pause-qa/verification.json)

## Shorter phone turn at Skills — visual review pending

- `phone-scroll.tsx` measures the Skills heading in the intro and shortens the desktop turn so it finishes with the heading in the upper third of the viewport. On short desktop screens, the flight track can start later so the last intro row can enter the viewport. The stacked mobile layout uses a shorter lead-in below Skills. `phone-canvas.tsx` waits for the flight track before displaying the cartridge.
- Chromium measured the desktop turn at 181 CSS px instead of 536 at 1475 × 910, and at 344 instead of 467 at 1024 × 600. Skills was 218 and 180 CSS px from the top at the end of the turn. The stacked turn shortened from 489 to 396 CSS px at 390 × 844 and from 289 to 225 at 667 × 375. All four checks kept the Canvas in view and passed launch, three callouts and reverse scroll. TypeScript, targeted ESLint and `git diff --check` passed. [Desktop](../coverage/skills-scroll-qa/turn-1475.png), [short desktop](../coverage/skills-scroll-qa/turn-1024.png), [measurements](../coverage/skills-scroll-qa/verification.json)

## Viewport-sized particle backdrop — visual review pending

- Chromium measured the homepage particle canvas at 1265 × 5638 on a 1280 × 800 viewport. About 1,200 particles stayed active during the phone turn. Temporarily pausing the backdrop changed the median animation-frame interval from 439 ms to 78 ms in the software-rendered browser, isolating the full-page backdrop as a contributor to scroll stalls.
- `animus-backdrop.tsx` confines the particle canvas to the viewport, caps it at 30 FPS, and uses 150 particles on desktop and 50 on narrow screens at CSS resolution. The particle provider uses the existing stable `loadSlim` callback.
- In the same desktop check, the particle canvas measured 1265 × 800 and the active median animation-frame interval was 111 ms. Long frames still occurred with software WebGL. Chromium at 390 × 844 confirmed 50 particles, successful flight and callouts, and reverse scroll. TypeScript, targeted ESLint and `git diff --check` passed. Real-device scroll smoothness remains pending. [Before](../coverage/scroll-render-qa/before.json), [after](../coverage/scroll-render-qa/after.json), [desktop](../coverage/scroll-render-qa/after.png), [mobile](../coverage/scroll-render-qa/mobile.png)

## Visible cartridge departure at the prop opening — visual review pending

- The prior launch waited for the phone's rendered turn, then used the raw scroll position. A Chromium step that crossed the boundary first drew the cartridge tip about 91 CSS px from the opening. The lateral reframe already affected that first position.
- `phone-canvas.tsx` and `phone-scroll.tsx` share the displayed flight progress with the cartridge, profile fade and achievement reveals. The normal-motion launch draws the opening pose before catching up to scroll. `phone-bullet.tsx` keeps the first 9% of the flight on the prop axis before blending towards the center. Reduced motion follows scroll directly.
- Chromium at 1475 × 910 and 390 × 844 rendered the tip at the opening on the first frame. Over the next three frames it reached 5, 14 and 25 CSS px from the opening on desktop and 3, 8 and 15 CSS px on mobile, while the phone was fully visible. All three callouts and reverse scroll passed. [Desktop departure](../coverage/muzzle-departure-qa/departure-1475.png), [mobile departure](../coverage/muzzle-departure-qa/departure-390.png), [measurements](../coverage/muzzle-departure-qa/after.json)
- Chromium also verified direct reduced-motion scrubbing and the blocked-model fallback, which kept the profile and all three links visible. TypeScript, targeted ESLint and `git diff --check` passed. Physical-device playback remains pending visual review.

## Wheel-step smoothing and more frontal pose — visual review pending

- The direct mapping made large wheel steps jump straight between yaw angles. `phone-canvas.tsx` starts moving on the first frame and damps the remaining distance using elapsed time. Tilt, scale and emergence share the displayed progress. Launch waits for the displayed turn to finish. `phone-scroll.tsx` passes the reduced-motion preference through for direct tracking.
- `phone-oob-character.tsx` adjusts local character yaw from −12° to −17°. The bullet uses the new prop heading. `phone-oob.tsx` reduces the offscreen image width from 320 to 256 px, about 36% fewer offscreen pixels. The main Canvas caps DPR at 1.25.
- Chromium at 1475 × 910 rendered an intermediate yaw during a 46 CSS px scroll step, responded to reverse wheel input, and showed the launch and all three achievement cards. The 390 × 844 reduced-motion run verified direct tracking, launch, callouts and reverse scroll. TypeScript and targeted ESLint passed. Frame pacing on physical devices remains pending.
- The final pose put the prop and bullet at 23.9° from the camera-facing axis. Ground contact and canvas bounds passed at seven preview angles and the home launch pose. Reload restored the desktop flight and its callouts. [Final launch pose](../coverage/phone-wheel-refinement-qa/posed-at-launch.png), [measurements](../coverage/phone-wheel-refinement-qa/pose.json)

## Homepage contact order

- `compose-home.ts` puts GitHub immediately before Download CV in the homepage contact links. Chromium verified the order on the English desktop and Indonesian mobile layouts. Targeted ESLint passed.

## Direct scroll response and more frontal character pose — visual review pending

- `phone-canvas.tsx` previously applied 22% of the remaining angular change per frame. The fixed factor made the response depend on frame rate and kept rendering after scroll stopped. The rig now draws the current scroll pose directly and starts the launch at 100% of the same scroll range. `phone-scroll.tsx` keeps reduced motion handling for the intro translation.
- Chromium measurements at 1475 × 910 and 390 × 844 showed a first-frame angular error of 20–34° before the change, with 19–22 renders per step. After the change, the first render with the new scroll progress matched the target within 0.01° across ten forward and reverse steps. Each step used one or two renders. Physical-device frame pacing is pending review. [Before](../coverage/natural-flight-qa/turn-before.json), [after](../coverage/natural-flight-qa/turn-after.json)
- `phone-oob-character.tsx` applies −12° of local yaw through `phone-oob.tsx` after the leg corrections. The rig recalculates the ground contacts with the adjusted pose, and the projectile reads its heading from the attached prop. In Chromium both headings measured 28.5° off the camera-facing axis at launch, down from 40.0° before the adjustment. The boots stayed planted and inside the glass at the seven standalone angles and the home launch pose. The desktop page restored its position and all three callouts on reload during flight. [Launch pose](../coverage/natural-flight-qa/posed-at-launch.png), [ground and heading measurements](../coverage/natural-flight-qa/pose.json)

## Perspective-driven cartridge flight — visual review pending

- The apparent zoom came from fitting the model to a growing pixel width after its projected position stopped at 34% of the flight. `phone-bullet.tsx` now places the tip at the prop opening, advances along the prop axis with a fixed-size model and uses the decreasing camera distance to enlarge it. Lateral tracking brings the cartridge into the proof composition while preserving its launch heading. On narrow layouts the opening can already be left of center, so tracking reframes the cartridge towards the center after the initial leftward departure.
- Chromium checked the adjusted flight at six viewport sizes from 320 × 568 to 1920 × 910, including landscape and reduced motion. The cartridge stayed inside the Canvas and clear of the three sequential callouts at the sampled checkpoints. At 1475 × 910 it grew from about 12 to 243 CSS px as its center moved from x=1060 to x=708. Initial wheel steps launched the model while the phone was fully visible, and reverse scroll returned it to the launch pose. TypeScript, targeted ESLint and `git diff --check` passed. [Departure](../coverage/natural-flight-qa/1475-0.02.png), [in flight](../coverage/natural-flight-qa/1475-0.17.png), [desktop finish](../coverage/natural-flight-qa/1475-1.png), [mobile finish](../coverage/natural-flight-qa/390-1.png)
- Blocking the GLB request in Chromium preserved all three case-study links in the standard layout.

## Compact homepage wordmark

- `site-header.tsx` shows the existing RR initials as the home link on each localized homepage and exposes the full name in the link's accessible label. The hero keeps Richard Rinaldy as its main heading, and case-study pages show the full name in the header.
- Chromium verified the header and heading in all four locales at viewport widths from 320 to 1,475 CSS px. Clicking the header link on a case study returned to the localized homepage. TypeScript, targeted ESLint and `git diff --check` passed.

## Scroll-driven launch in both motion modes — visual review pending

- Reduced motion previously shortened the flight to 80 CSS px and treated the launch as 100% complete, matching the jump from the phone to the fully grown cartridge. `phone-scroll.tsx` and `phone-bullet.tsx` now use the full scroll range and the actual progress in both modes. The small cartridge starts at the prop, follows its initial direction, and curves to the viewport center. The profile fade and achievement reveals follow the same scroll range. `phone-canvas.tsx` keeps the phone turn directly scrubbed in reduced motion.
- Chromium verified the launch and growth in both motion preferences at 1475 × 910 and in reduced motion at 390 × 844 and 320 × 568. Desktop samples grew from 6 px at the prop to 19 and 39 px while the phone was fully visible, then to 273 px with the callouts. Two actual wheel steps passed in reduced motion, along with reverse scroll and the three ordered reveals. TypeScript, targeted ESLint and `git diff --check` passed. [Launch](../coverage/scroll-launch-qa/phase-0.08.png), [centered result](../coverage/scroll-launch-qa/phase-0.89.png), [measurements](../coverage/scroll-launch-qa/verification.json)

## Achievements around the cartridge in reduced motion and after reload — visual review pending

- Chromium reproduced the screenshot layout with reduced motion. The previous layout gate used that preference to select the regular card grid, and a readiness check kept that grid after a late scene load. `phone-scroll.tsx` now mounts the scene anywhere along the turn or flight and enables the callout layout when the scene is ready. `phone-bullet.tsx` shows the final centered pose immediately in reduced motion. `phone-proof-trail.tsx` derives the visible cards from current scroll progress and shows the section title above the cartridge on taller desktops.
- Chromium verified the centered static cards in reduced motion at 1475 × 910 and 390 × 844. At 1475 × 910, the regular stagger appeared in sequence and a reload at 89% restored the connected cards. A blocked GLB returned the same links in the regular grid. TypeScript, targeted ESLint and `git diff --check` passed. [Desktop](../coverage/proof-layout-qa/reduced-1475.png), [mobile](../coverage/proof-layout-qa/reduced-390.png), [after reload](../coverage/proof-layout-qa/after-reload.png)

## Centered cartridge and connected achievements — visual review pending

- `phone-bullet.tsx` starts the original cartridge at a nominal 5 CSS px near the prop, brings it to the viewport center, and increases its size while its center stays fixed. The complete GLB and its metal reflections are used throughout.
- `phone-proof-trail.tsx` projects three connectors from the model to the existing PropertyLimBrothers, Trainge and Shopee links. Each line and card fades together from 39%, 57% and 75% of the flight range. `phone-scroll.tsx` keeps the stage sticky and leaves room to finish the sequence before the terminal. Reduced motion and a failed GLB load use the same links in the normal page flow. The four localized animation descriptions reflect the centered composition.
- Chromium verified the launch, centered growth, connector attachment, clickable cards, reverse scroll and track completion without the terminal across six viewports from 320 × 568 to 1920 × 910, including 667 × 375 landscape. The cartridge measured about 9 to 313 CSS px at 1920 × 910, and 7 to 206 CSS px at 390 × 844, at the sampled start and end positions. Compact screens use smaller cards and a contained phone glow to keep the stage within the viewport. Reduced-motion and blocked-model checks passed. TypeScript, targeted ESLint and `git diff --check` passed. Review the sequence on the home page. [Desktop](../coverage/centered-proof-qa/viewport-1920.png), [mobile](../coverage/centered-proof-qa/viewport-390.png), [measurements](../coverage/centered-proof-qa/verification.json)

## Original cartridge finish with studio reflections — visual review pending

- The reference shows the complete cartridge. `phone-bullet.tsx` continues to render all three meshes from `bullet.glb` and preserves its color, metallic and roughness textures. It adds a small Three.js studio reflection map to the cartridge materials and removes the orange trail, added emission, extra zoom and capsule placeholder. The original GLB bytes are unchanged.
- Chromium checked the effect at 1440 × 900 in light and dark themes and at 390 × 844 in dark mode. The desktop cartridge grew from 68 to 137 CSS px between 12% and 53% of the flight through perspective, then fully exited left. Reverse scroll, the proof reveals, reduced motion and a blocked GLB request passed. TypeScript, targeted ESLint and `git diff --check` passed. Review the finish at mid-flight on the home page. [Dark desktop](../coverage/bullet-metal-qa/dark-1440.png), [light desktop](../coverage/bullet-metal-qa/light-1440.png), [mobile](../coverage/bullet-metal-qa/dark-390.png), [measurements](../coverage/bullet-metal-qa/verification.json)

## Dark-mode contrast and phone lighting — visual review pending

- `globals.css` brightens secondary text and accents, adds two soft warm areas to the dark background, and reduces the grain and scanline overlays. The homepage phone uses a localized amber glow that fades with the phone. `phone-canvas.tsx` adds dark-theme fill and rim lighting to make the chassis and character easier to distinguish.
- Chromium rendered the dark scene at 1440 × 900 and 390 × 844. Checked front and rear views, the glow fade as proof cards reveal, and a live switch to the original light palette and lighting. TypeScript, targeted ESLint and `git diff --check` passed. [Before](../coverage/dark-mode-qa/before-back.png), [desktop](../coverage/dark-mode-qa/after-back.png), [mobile](../coverage/dark-mode-qa/after-390.png)

## Homepage heading

- The hero opens with Richard Rinaldy. Removed the availability line, its translations and its data field from the homepage. Chromium verified the heading, bio and three contact links in all four locales at desktop and mobile widths. TypeScript, targeted ESLint and `git diff --check` passed.

## Wider homepage — visual review pending

- The localized home route uses a 1,440 CSS px maximum shell in `site-shell.tsx`. About, Skills, the phone column and Proof of Work share the wider layout, with the bio retaining its 448 CSS px text measure. Case-study routes use the 1,152 CSS px default shell.
- Chromium measured the 1,440 CSS px shell at 1920 × 910, confirmed the vertically centered phone and three fully revealed proof cards, and checked the 1,152 CSS px case-study shell. The Indonesian home loaded the phone at 390 × 844 with zero horizontal overflow. TypeScript, targeted ESLint and `git diff --check` passed. [Desktop](../coverage/home-width-qa/desktop.png), [proof cards](../coverage/home-width-qa/proof.png)

## Larger phone centered vertically — visual review pending

- The previous sticky inset kept the phone near the top of tall viewports. `phone-scroll.tsx` now centers the visual stage inside the viewport while using the existing sticky slot and scroll ranges. The scene enters in normal flow on narrow screens and settles in the center as it pins.
- `phone-canvas.tsx` brings the camera closer at wider aspect ratios, enlarges the phone assembly around its existing pivot, and removes the vertical sweep. At 1440 × 900, the near-front phone grew from 231 to 331 CSS px tall and its midpoint moved from 278 to 449 CSS px from the top. At 1920 × 910, the midpoint was within 1 CSS px of the viewport center. [Previous desktop framing](../coverage/phone-centered-qa/before-1440-0.84.png), [centered desktop framing](../coverage/phone-centered-qa/after-1440-0.84.png)
- Chromium verified the turn, centered position once pinned, projectile exit, sequential proof cards, and reverse scroll at 1920 × 910, 1440 × 900, 1024 × 600, 800 × 520, 390 × 844, 320 × 568 and 667 × 375. The phone body and screen kept at least 28 CSS px of Canvas clearance at the sampled poses. At 390 × 844, the near-front phone grew from 193 to 249 CSS px. TypeScript, targeted ESLint and `git diff --check` passed. The production build was blocked by Google Fonts downloads. Review the larger framing on the home page. [Mobile framing](../coverage/phone-centered-qa/after-390-0.97.png), [measurements](../coverage/phone-centered-qa/after.json)

## Portfolio text alternatives and control labels

- The home phone animation had an English-only label that appeared after the Canvas loaded. `phone-scroll.tsx` now serves a localized description with the initial HTML, and `phone-oob-preview.tsx` describes the scene and selected angle. The preview controls and title use the current locale.
- The language selector exposes each language's full name and pronunciation language. The theme and chat controls expose their actions, and the chat input points to its keyboard hint. Decorative icons and prompt symbols are hidden from assistive technology. The Open Graph share image exports alternative text matching the English copy drawn in the image.
- Chromium verified server-rendered labels and the accessibility tree on English, Indonesian, German and Chinese home pages. The Indonesian preview updated its description at 45° and at 180° when selected with Enter. The localized Stop control cancelled a mocked chat request. TypeScript, targeted ESLint and `git diff --check` passed. A production build passed before the final CSS casing adjustment. Rebuilds were blocked by failed Google Fonts downloads. Screen reader speech and production social previews remain untested. [Browser checks](../coverage/portfolio-alt-qa/verification.json), [Indonesian preview](../coverage/portfolio-alt-qa/preview-id.png)

## Visible contact labels — visual review pending

- `hero-decree.tsx` displays the existing localized Email, LinkedIn and GitHub labels beside their icons in the contact links above Skills. The visible text supplies the accessible name. The links keep a 44 CSS px minimum height and wrap as a group on narrow screens.
- Chromium verified all four locales at 1440, 390 and 320 CSS px across the sampled pages. The links fit on one row at 390 px in English and wrap at 320 px without horizontal overflow. Accessible names, link targets and ordering above Skills passed. TypeScript, targeted ESLint, production build and `git diff --check` passed. [Desktop](../coverage/hero-contact-qa/1440.png), [compact mobile](../coverage/hero-contact-qa/320.png)

## Continuous phone turn through Skills — visual review pending

- The desktop About and Skills column was pinned with `position: sticky`. The 220° turn also reached its final yaw at 54% of the pre-shot scroll range, leaving the phone at the same angle while the reader kept scrolling.
- `phone-scroll.tsx` puts the text column back in the page flow and keeps the phone sticky on desktop. The existing height measurement gives the final Skills and credentials row room to enter the viewport before launch. `phone-canvas.tsx` maps the full pre-shot range to a proportional 220° turn and retains the shared damping for smooth scrub in both directions. The final angle and launch boundary remain at 400° and 100% of the pre-shot range.
- On `/en` at 1920 × 910, Chromium measured the phone turning from 299° to 369° between 54% and 86% of the range as About moved up by 183 CSS px. The last credentials row entered the viewport before launch at all four desktop sizes. At the three mobile sizes, the phone began turning as the last Skills rows scrolled out. Wheel input and reload during the desktop turn passed. [Skills during the turn](../coverage/phone-skills-turn-qa/after-1920-0.54.png), [near the end](../coverage/phone-skills-turn-qa/after-1920-0.97.png), [mobile turn](../coverage/phone-skills-turn-qa/after-390-0.86.png)
- The phone body and screen stayed within the Canvas at the sampled poses at 1920 × 910, 1440 × 900, 1024 × 600, 800 × 520, 390 × 844, 320 × 568 and 667 × 375. Reverse scroll, launch after the turn, fade and sequential proof cards passed at each size. Reduced motion kept all three links available. Chromium reported zero runtime exceptions. TypeScript, targeted ESLint, production build and `git diff --check` passed. Review the pacing on `/en` or `/id`. Physical device testing is pending. [Measurements](../coverage/phone-skills-turn-qa/after.json)

## Sequential proof cards during the projectile flight — visual review pending

- The user asked for PropertyLimBrothers, Trainge and Shopee to appear one at a time during the slow-motion shot, while the projectile moves left and toward the viewer before leaving the screen. `phone-proof-trail.tsx` reveals the original linked cards at 64%, 77% and 90% of flight progress. `phone-scroll.tsx` gives the projectile more scroll room on mobile and brings the cards into view during the flight. `home-view.tsx` passes the existing chat terminal as following content, and the flight endpoint remains reachable without it.
- `phone-bullet.tsx` uses an offscreen finish plane with room for the complete GLB while preserving the perspective-correct muzzle ray and zoom. `phone-canvas.tsx` continues to draw the projectile separately from the fading phone. Reverse scroll retraces the flight and card reveals. Reduced motion keeps all three links available.
- Chromium verified the ordered card counts, visibility of each new card during flight, approach in camera space, full left exit and reverse scroll at 1440 × 900, 1024 × 600, 390 × 844, 320 × 568 and 667 × 375. At 1440 × 900 the bullet tip depth decreased from 0.417 to 0.218 scene units while its tail exited past the left edge. Reduced motion and the reachable endpoint with the terminal hidden passed. TypeScript, targeted ESLint, production build and `git diff --check` passed. [First card](../coverage/phone-sequential-proof-qa/cards-1-1440.png), [second card](../coverage/phone-sequential-proof-qa/cards-2-1440.png), [third card](../coverage/phone-sequential-proof-qa/cards-3-1440.png), [measurements](../coverage/phone-sequential-proof-qa/verification.json)

## Skills in the phone parallax sequence — visual review pending

- The user asked for Skills beneath the profile contact links as part of the phone parallax. `home-view.tsx` passes the existing localized Skills section, including education and credentials, to `phone-scroll.tsx` as server-rendered content. The section follows the intro offset and shares its fade after the shot.
- The desktop layout adjusts the sticky position and runway to the intro height so readers can reach the final row before the fade on short viewports. Chromium verified the order, a single Skills block, shared fade, reverse scroll and proof reveal at 1440 × 900, 1024 × 600, 800 × 520, 390 × 844 and 320 × 568. TypeScript, targeted ESLint, production build and `git diff --check` passed. [Desktop](../coverage/phone-skills-parallax-qa/skills-1440.png), [short desktop](../coverage/phone-skills-parallax-qa/skills-1024.png), [mobile](../coverage/phone-skills-parallax-qa/skills-390.png), [measurements](../coverage/phone-skills-parallax-qa/verification.json)

## Shot before the fade with progressive zoom — visual review pending

- The user asked to see the bullet fire before the phone and profile fade, with the bullet moving left and enlarging as scroll advances. `phone-scroll.tsx` keeps the two visible through launch and fades them from 22% to 66% of the flight track after the shot is ready. With reduced motion, a short track provides the same sequence with the projectile held near the muzzle.
- `phone-canvas.tsx` composites the phone and character during the fade and draws the bullet at full opacity. `phone-bullet.tsx` increases the apparent-width limit over the flight and calculates the scale in perspective so growth continues to the left-side stop. The original projectile asset and muzzle ray are preserved. Reverse scroll restores the phone and profile, retraces the bullet and hides it before launch.
- Chromium verified launch at full phone and profile opacity, progressive leftward travel and zoom, and full bullet opacity while the phone faded at 1440 × 900, 390 × 844, 320 × 568 and 667 × 375. The sampled width increased from 50 to 212 CSS px on desktop and from 35 to 70 CSS px at 390 px. Reduced motion, proof reveal, reverse scroll and a delayed character load were also tested. TypeScript, targeted ESLint, production build and `git diff --check` passed. [Shot before fade](../coverage/phone-shot-before-fade-qa/shot-first.png), [mid-fade](../coverage/phone-shot-before-fade-qa/fade-after-shot.png), [finish](../coverage/phone-shot-before-fade-qa/finish.png), [measurements](../coverage/phone-shot-before-fade-qa/verification.json)

## Initial phone fade and projectile zoom

- The user asked for the phone to fade with the profile and for the bullet to zoom. `phone-scroll.tsx` passes the shared opacity to `phone-canvas.tsx`. The entire phone and character fade as one composited image, and the phone group is hidden at zero opacity so the Canvas can show the bullet at full opacity.
- `phone-bullet.tsx` increases scale around the existing tip as flight progress advances. The viewport-dependent cap keeps the projectile in frame, and the tip stays on the same muzzle ray. The reduced-motion shot holds the enlarged projectile near the muzzle. Reversing scroll restores the phone and profile together.
- Headless Chromium verified matched opacity, phone visibility, progressive zoom, muzzle alignment, full projectile bounds, reverse scroll and the proof reveal at 1440 × 900, 390 × 844, 320 × 568 and 667 × 375. Apparent bullet width grew from about 39 to 204 CSS px on desktop and from 32 to 70 CSS px on the 390 px viewport. Reduced motion and the blocked-GLB fallback passed. TypeScript, targeted ESLint, production build and `git diff --check` passed. [Simultaneous fade](../coverage/phone-fade-zoom-qa/fading-1440.png), [desktop finish](../coverage/phone-fade-zoom-qa/end-1440.png), [mobile finish](../coverage/phone-fade-zoom-qa/end-390.png), [measurements](../coverage/phone-fade-zoom-qa/verification.json)

## Asset credits in the homepage footer

- The user asked to move the 3D credits to the bottom of the page and clarify the Creative Commons terms. The localized home route passes the existing credits through `site-shell.tsx` to `site-footer.tsx`. `hero-decree.tsx` no longer renders the attribution line. `phone-character-credit.tsx` retains the creator, source and license links and marks the bullet appearance adaptation. The development preview displays credits with its scene.
- The embedded GLB metadata identifies SAS Blue and AWP by 6lucius and de_dust2 by vrchris as CC BY 4.0, the bullet by Wieleb as CC BY-NC 4.0, and the phone as CC0 1.0. These labels describe the supplied assets. Any permissions for underlying third-party assets are unverified.
- Chromium verified footer placement and wrapping at 1440 × 900 and 390 × 844, one credit group in server HTML for each of the four locales, and credits on the standalone preview. TypeScript, targeted ESLint and `git diff --check` passed. [Desktop footer](../coverage/phone-credits-qa/footer-1440.png), [mobile footer](../coverage/phone-credits-qa/footer-390.png), [verification](../coverage/phone-credits-qa/verification.json)

## Profile fade with reduced motion and late loading — visual review pending

- The user reported that the profile remained visible during the shot on the English home page. The prior fade depended on the proof reveal flag, which was false with reduced motion and when the scene loaded after the fade point. Chromium reproduced opacity 1 with the bullet visible in both cases on `/en` using the light theme.
- `phone-scroll.tsx` now drives the profile fade directly from scroll progress, including with reduced motion and while the scene loads. A scene failure restores the profile. The proof reveal keeps its existing loading and reduced-motion behavior.
- Chromium verified intermediate opacity, opacity 0 before launch, continued transparency during the shot and restoration on reverse scroll on the English desktop page with standard and reduced motion, and on emulated mobile with standard motion. Delaying the character request kept the profile transparent through launch. Blocking it restored the profile and kept the proof links visible. TypeScript, targeted ESLint and `git diff --check` passed. [Before launch](../coverage/phone-profile-fade-fix-qa/before-launch-reduced.png), [after launch](../coverage/phone-profile-fade-fix-qa/fixed-reduced.png), [measurements](../coverage/phone-profile-fade-fix-qa/verification.json)

## Initial profile fade before the shot

- The user asked for the profile text to fade out before the bullet emerges. `phone-scroll.tsx` ties the fade to 72–96% of the existing phone track. `home-view.tsx` passes the profile data to the scroll component, and `hero-decree.tsx` applies the opacity to the availability line, name, role and bio. The same scroll value restores the text on reverse. Contact links and asset credits remain visible. Reduced motion retains the profile text.
- Headless Chromium verified intermediate opacity, a fully transparent profile before launch, reverse restoration and the proof reveal at 1440 × 900, 390 × 844, 320 × 568 and 667 × 375. Reduced motion and the blocked-bullet fallback passed. TypeScript, changed-file ESLint, production build and `git diff --check` passed. User visual review remains pending. [Fade in progress](../coverage/phone-profile-fade-qa/fading-1440.png), [before the shot](../coverage/phone-profile-fade-qa/before-shot-1440.png), [measurements](../coverage/phone-profile-fade-qa/verification.json)

## 220° phone turn — visual review pending

- The user requested a 220° sweep. `phone-canvas.tsx` now sets `END_YAW = BACK_YAW + 220`. The display finishes at 400° overall, or 40° past front, with emergence complete.
- Headless Chromium verified the final angle, leftward scroll-driven travel, reverse scrub, the on-screen stop and proof reveal at 1440 × 900, 390 × 844, 320 × 568 and 667 × 375. Reduced motion and the blocked-GLB fallback passed. TypeScript, targeted ESLint and `git diff --check` passed. User visual review remains pending. [Desktop endpoint](../coverage/phone-yaw-220-qa/end-1440.png), [mobile endpoint](../coverage/phone-yaw-220-qa/end-390.png), [measurements](../coverage/phone-yaw-220-qa/verification.json)

## Previous 210° phone turn

- The user found the 200° sweep too frontal. `phone-canvas.tsx` now ends at `BACK_YAW + 210` (390°), with the display 30° past front. Emergence completes at the adjusted endpoint.
- Headless Chromium verified the 390° pose, muzzle clearance, leftward scroll-driven travel, reverse scrub, visible stop and proof reveal at 1440 × 900, 390 × 844, 320 × 568 and 667 × 375. Reduced motion and the blocked-GLB fallback passed. TypeScript, changed-file ESLint, production build and `git diff --check` passed. User visual approval on `/id` remains pending. [Desktop endpoint](../coverage/phone-yaw-210-qa/end-1440.png), [mobile endpoint](../coverage/phone-yaw-210-qa/end-390.png), [measurements](../coverage/phone-yaw-210-qa/verification.json)

## Previous 200° phone turn

- The user requested a more frontal pose at the end of the turn and suggested a 200° sweep. `phone-canvas.tsx` sets `END_YAW = BACK_YAW + 200`, ending at 380° from the 180° start. The pose now completes its emergence at that endpoint, 20° past front. The previous endpoint was 45° past front.
- The barrel points closer to the camera at the new angle. The browser showed that the resulting perspective made the held bullet overlap the intro. `phone-bullet.tsx` limits its projected growth while preserving the muzzle ray, scroll position and on-screen hold.
- Headless Chromium verified the 380° endpoint, muzzle clearance, leftward travel, reverse scrub, full bullet visibility at rest and proof reveal at 1440 × 900, 390 × 844, 320 × 568 and 667 × 375. The held bullet cleared the intro at 1440 × 900. The reduced-motion and blocked-GLB paths passed. TypeScript, changed-file ESLint, production build and `git diff --check` passed. [Desktop endpoint](../coverage/phone-yaw-200-qa/end-1440.png), [mobile endpoint](../coverage/phone-yaw-200-qa/end-390.png), [measurements](../coverage/phone-yaw-200-qa/verification.json)

## Scroll-driven projectile — visual review pending

- The user asked for the bullet to move farther left with each scroll. The previous 2.8-second animation continued after the reader stopped scrolling.
- `phone-scroll.tsx` adds a responsive scroll range immediately after the existing phone track and keeps the phone sticky through both ranges. `phone-canvas.tsx` keeps launch at the original endpoint, after the phone settles. `phone-bullet.tsx` maps the added scroll range to the projected muzzle line and holds the supplied GLB inside the left edge at completion. Reversing scroll retraces the same line and hides the bullet before launch. The proof section appears at completion and stays available until the reader rewinds before launch. Reduced motion uses the original track length and shows the stationary projectile near the muzzle.
- Headless Chromium verified the shared boundary, proportional travel, stillness on pause, wheel input, reverse scroll, visible stop and proof links at 1440 × 900, 390 × 844, 320 × 568 and 667 × 375. The measured scroll range was 128–486 CSS px and projected alignment stayed within 0.01 CSS px. The reduced-motion and blocked-GLB paths passed. The supplied GLB hash is unchanged.
- TypeScript, changed-file ESLint, production build and `git diff --check` passed. Physical-device testing and user visual approval remain pending. [Mid-flight desktop](../coverage/phone-scroll-shot-qa/mid-1440.png), [mobile finish](../coverage/phone-scroll-shot-qa/end-390.png), [measurements](../coverage/phone-scroll-shot-qa/verification.json)

## Initial timed slow-motion projectile

- The user asked which model the shot uses and requested slower leftward travel with the bullet remaining visible. The prior implementation used the supplied `public/models/bullet.glb` and hid it once it crossed the viewport edge. Chromium confirmed an HTTP 200 response and 2,177,304 bytes for the GLB. The file's SHA-256 remains unchanged.
- `phone-bullet.tsx` keeps the 100% scroll trigger and advances the model along the muzzle axis with perspective-correct easing over 2.8 seconds. It stops inside the left edge, retracts the trail and holds the projectile while the proof section appears. Reversing below 96% resets the shot. Reduced motion holds the GLB near the muzzle, and the existing mesh fallback remains available if the file cannot be loaded.
- Headless Chromium verified the launch, leftward travel, stationary hold, visible proof links and projected muzzle alignment within 0.01 CSS px at 1440 × 900, 390 × 844, 320 × 568 and 667 × 375. The full GLB stayed within the viewport at all four stops. Reverse rearm, reduced motion and the blocked-GLB fallback passed. TypeScript, changed-file ESLint, production build and `git diff --check` passed. Physical-device timing and user visual approval remain pending. [Desktop hold](../coverage/phone-slow-shot-qa/held-1440.png), [mobile hold](../coverage/phone-slow-shot-qa/held-390.png), [measurements](../coverage/phone-slow-shot-qa/verification.json)

## Initial projectile visibility fix

- The user reported that the bullet was missing and asked for it to leave the barrel along its aiming direction at the end of the phone scroll. With the browser's default reduced-motion preference, the old code skipped both the GLB request and the shot. With normal motion forced, the old code emitted the model for a brief 0.52-second flight.
- `phone-bullet.tsx` now lights the existing GLB more clearly and adds a gold 3D trail aligned with the muzzle. The 0.85-second flight begins at 100% of the phone track. The proof section reveals after the tail crosses the left edge. Reduced motion shows a stationary shot beside the muzzle for 0.7 seconds and keeps the proof links available. A simple mesh preserves the shot if the GLB is still loading or unavailable. The supplied asset bytes were preserved.
- Headless Chromium verified no launch before the endpoint, muzzle alignment for the model and trail within 0.01 CSS px, full exit, proof reveal and reverse-scroll rearm at 1440 × 900, 390 × 844 and 667 × 375. The reduced-motion pose and blocked-GLB fallback passed on the mobile viewport. TypeScript, changed-file ESLint, production build and `git diff --check` passed. Next is user review near the end of the phone section on `/id`. Physical-device timing remains unmeasured. [Desktop flight](../coverage/phone-shot-qa/flight-1440.png), [mobile flight](../coverage/phone-shot-qa/flight-390.png), [reduced motion](../coverage/phone-shot-qa/reduced-390.png), [measurements](../coverage/phone-shot-qa/verification.json)

## Grounded character on Dust II — visual review pending

- The user reported that the floor and character appeared to rotate independently and the character seemed to float. The previous map camera shifted independently of the character camera, and the old static pose put the rear sole roughly 0.028 phone units above the other sole. The front sole also sat below the display's lower edge.
- `phone-oob-character.tsx` adjusts five identified leg and ankle bones once and lifts the soles into the visible floor area. `phone-screen-map.ts` aligns the authored courtyard floor to the measured soles and adds two soft contact shadows. `phone-oob.tsx` renders both objects with the same camera and depth buffer, and moves their shared group rigidly along the screen normal during emergence. The map remains confined to the display. The GLB and portrait assets were preserved.
- Headless Chromium raycasts measured a maximum sole-to-floor gap of 0.00000181 phone units across seven preview angles and forward and reverse home scroll samples at 1440 × 900 and 390 × 844. Both boots stayed inside the glass. The projected display and emerging character stayed within the Canvas at the sampled positions. The leftward shot, three-link reveal and blocked-map corridor fallback passed.
- TypeScript, changed-file ESLint, production build and `git diff --check` passed. Visual approval and physical-device testing are pending. [Front preview](../coverage/phone-ground-qa/preview-0.png), [30° preview](../coverage/phone-ground-qa/preview-30.png), [mobile emergence](../coverage/phone-ground-qa/home-390-0.985.png), [measurements](../coverage/phone-ground-qa/verification.json)

## Initial Dust II screen background

- The user supplied `public/models/de_dust2.glb` for the background inside the phone. The original 1,502,884-byte file contains 34 textured meshes and 9,294 triangles. Its SHA-256 is unchanged. `phone-character-credit.tsx` adds the source and author credit from the GLB metadata under the existing CC BY 4.0 link.
- `phone-screen-map.ts` frames the courtyard, arch and crates with a perspective camera that shifts as the viewer sees the phone from an angle. `phone-oob.tsx` renders that scene into the existing display target, clears depth, and draws the interior of the character over it. The existing exterior render and clipping plane still control the emerging geometry. The corridor wallpaper remains the fallback during loading and after a failed map request.
- Headless Chromium verified the display at 0°, 15°, 30°, 45°, 60°, 90° and 180° in the preview and at front and emerged scroll positions on the Indonesian home page at 1440 × 900 and 390 × 844. The map pass used only the display target, shifted camera position with yaw and was skipped at side and back views. Captures showed both models within the Canvas at the sampled positions. The leftward shot and three-link proof reveal worked in both home viewports. Blocking the GLB request restored the corridor behind the character.
- TypeScript, changed-file ESLint, production build and `git diff --check` passed. The production build emitted the existing warning about the unset `NEXT_PUBLIC_SITE_URL`. Physical-device performance with the additional map pass remains unmeasured. Next is user visual review on `/id` or `/en/phone-oob`. [Desktop home](../coverage/phone-dust-qa/home-1440.png), [mobile home](../coverage/phone-dust-qa/home-390.png), [60° preview](../coverage/phone-dust-qa/preview-60.png), [verification](../coverage/phone-dust-qa/verification.json)

## Hydration mismatch fix — verified

- Fixed a React hydration mismatch in `components/portfolio/phone-scroll.tsx` reported on the `/[lang]` home page: server HTML rendered `transform: "translateY(8px)"` on the phone stage `motion.div`, while a reduced-motion client hydrated `transform: "none"`.
- Cause: `useReducedMotion()` reads `matchMedia` (client-only), so it returned `false` during SSR but `true` on a reduced-motion client during hydration, flipping `style={{ y: reducedMotion ? 0 : phoneOffset }}` between `translateY(8px)` and `none`.
- Fix: `reducedMotion` is now state initialised to the server value (`false`) so the first client render matches server HTML; the real `prefers-reduced-motion` preference is applied in `useEffect` after mount (one-time setState, eslint-disabled with justification since this is the documented hydration-safe pattern for a browser-only API).
- Changed files: `components/portfolio/phone-scroll.tsx`.
- Checks: `tsc --noEmit` passes (exit 0); `eslint` on `phone-scroll.tsx` passes (exit 0). Production `next build` not re-run here because this environment cannot reach Google Fonts (pre-existing `next/font` download limitation recorded below).
- Next task: user visual review of the home page in `/en` or `/id` to confirm the phone stage no longer logs a hydration error.

## Parallax and unified proof of work — visual review pending

- The user requested parallax, a shot that reaches the left side of the screen at the muzzle angle, and one proof-of-work section instead of the previous list and achievement overlay. `phone-scroll.tsx` drives different intro and phone offsets with the existing scroll MotionValue, and uses a shorter track on narrow viewports.
- `phone-canvas.tsx` measures the phone slot and gives the existing WebGL scene a viewport-wide Canvas. Its off-axis projection preserves the phone's position and scale. The existing GLB in `phone-bullet.tsx` follows the same 3D muzzle axis until it exits the left viewport edge and then signals the proof reveal.
- `home-view.tsx` and `phone-proof-trail.tsx` use one section with three linked case studies. Each card combines the case-study link with its achievement from the localized project entry in the English, Indonesian, German or Chinese dictionary. `compose-home.ts` and `types.ts` pass that single project record to the card. The links remain in server HTML and are visible in reduced-motion and unavailable-scene fallbacks.
- Headless Chromium verified the full-width exit, muzzle alignment, reveal order and reverse-scroll rearm at 1440 × 900, 390 × 844, 320 × 568, 667 × 375 and 844 × 390. The sampled projectile positions stayed within 0.01 CSS px of the projected muzzle line. Each locale had one server-rendered proof section and three case-study links. A blocked character model left the links clickable, and the standalone preview rendered. TypeScript, changed-file ESLint, production build and `git diff --check` passed. Physical device behavior remains unmeasured. Next is visual review in `/en` or `/id`. [Desktop flight](../coverage/phone-parallax-qa/flight-1440.png), [desktop handoff](../coverage/phone-parallax-qa/handoff-1440.png), [mobile proof](../coverage/phone-parallax-qa/proof-390.png), [verification](../coverage/phone-parallax-qa/verification.json)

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

## CV download button and case study metrics — implemented

- Fixed duplicate React key error in `hero-decree.tsx`: added `key` field to `TextLink` type in `lib/portfolio/types.ts`, assigned unique keys (`contact-email`, `contact-linkedin`, `contact-cv`, `contact-github`) in `compose-home.ts`, and changed `hero-decree.tsx` to use `key={link.key}` instead of `key={link.href}`. This resolved the console error where LinkedIn and CV links shared the same `href`.
- Added a localized "Download CV" link next to Email, LinkedIn and GitHub in `hero-decree.tsx` contact area and in `site-footer.tsx`. All links point to the LinkedIn profile, which is the source of truth for the full CV. Labels: "Download CV" (en), "Unduh CV" (id), "CV herunterladen" (de), "下载简历" (zh).
- Added `metrics?: Metric[]` to `WorkContent` type and `Metric` type (`{ label, value }`) in `lib/portfolio/types.ts`. `compose-work.ts` passes `project.metrics` through to `WorkArticle`.
- Added metrics callout cards to `work-article.tsx` — rendered above the case-study sections when metrics are present. Shows key figures per project (e.g. "600k+" property records, "60 → 90" Lighthouse SEO, "~14,000" daily operations, "+35%" organic traffic).
- Added 23 certifications, 5 recommendations, GPA 3.71, education activities, and 4 interests to all 4 locale dictionaries (en, id, de, zh) — data sourced from the public LinkedIn profile. New `Certification`, `Recommendation`, and `Interest` types added to `types.ts`; `compose-home.ts` maps them into `HomeContent`; `home-view.tsx` renders `CertificationsSection`, `TestimonialsSection`, and `InterestsSection` after the phone scroll.

## Phone rotation smoothing — fixed

- Root cause of choppy/stuttering phone rotation: `phone-canvas.tsx` used `MathUtils.damp(previous, target, 18, Math.min(delta, 1/15))` inside `useFrame`. The damping factor of 18 combined with variable `delta` time made the smoothing inconsistent frame-to-frame. The phone constantly "chased" the scroll target without settling, producing micro-oscillations visible as patah-patah movement. `invalidate()` was also called every frame while damping was active, forcing excess re-renders.
- Fix: Replaced `MathUtils.damp` with `MathUtils.lerp(previous, target, 0.22)` — a fixed, frame-rate-independent interpolation factor. Removed `delta` from `useFrame` signature. Tightened deadzone from `0.0001` to `0.001` so the phone snaps to the exact scroll target once close enough, eliminating micro-jitter.
- `tsc --noEmit` passes (exit 0). Targeted ESLint passes on `phone-canvas.tsx`.
- Next task: user visual review of phone rotation smoothness at various scroll speeds and viewport sizes.

## Mirrored phone with scroll-driven company cues — visual review pending

- Fixed duplicate React key error in `hero-decree.tsx`: added `key` field to `TextLink` type in `lib/portfolio/types.ts`, assigned unique keys (`contact-email`, `contact-linkedin`, `contact-cv`, `contact-github`) in `compose-home.ts`, and changed `hero-decree.tsx` to use `key={link.key}` instead of `key={link.href}`. This resolved the console error where LinkedIn and CV links shared the same `href`.
- Added a localized "Download CV" link next to Email, LinkedIn and GitHub in `hero-decree.tsx` contact area and in `site-footer.tsx`. All links point to the LinkedIn profile, which is the source of truth for the full CV. Labels: "Download CV" (en), "Unduh CV" (id), "CV herunterladen" (de), "下载简历" (zh).
- Added `metrics?: Metric[]` to `WorkContent` type and `Metric` type (`{ label, value }`) in `lib/portfolio/types.ts`. `compose-work.ts` passes `project.metrics` through to `WorkArticle`.
- Added metrics callout cards to `work-article.tsx` — rendered above the case-study sections when metrics are present. Shows key figures per project (e.g. "600k+" property records, "60 → 90" Lighthouse SEO, "~14,000" daily operations, "+35%" organic traffic).
- Added 23 certifications, 5 recommendations, GPA 3.71, education activities, and 4 interests to all 4 locale dictionaries (en, id, de, zh) — data sourced from the public LinkedIn profile. New `Certification`, `Recommendation`, and `Interest` types added to `types.ts`; `compose-home.ts` maps them into `HomeContent`; `home-view.tsx` renders `CertificationsSection`, `TestimonialsSection`, and `InterestsSection` after the phone scroll.
- `tsc --noEmit` passes (exit 0). Targeted ESLint passes on all changed files. `git diff --check` passed.
- Next task: user visual review of CV links, metrics cards, certifications, testimonials, and interests sections. Then consider Phase 3 (blog/writing section).

## Mirrored phone with scroll-driven company cues — visual review pending

- Added a localized "Download CV" link next to Email, LinkedIn and GitHub in `hero-decree.tsx` contact area and in `site-footer.tsx`. All links point to the LinkedIn profile, which is the source of truth for the full CV. Labels: "Download CV" (en), "Unduh CV" (id), "CV herunterladen" (de), "下载简历" (zh).
- Added `metrics?: Metric[]` to `WorkContent` type and `Metric` type (`{ label, value }`) in `lib/portfolio/types.ts`. `compose-work.ts` passes `project.metrics` through to `WorkArticle`.
- Added metrics callout cards to `work-article.tsx` — rendered above the case-study sections when metrics are present. Shows key figures per project (e.g. "600k+" property records, "60 → 90" Lighthouse SEO, "~14,000" daily operations, "+35%" organic traffic).
- Added 23 certifications, 5 recommendations, GPA 3.71, education activities, and 4 interests to all 4 locale dictionaries (en, id, de, zh) — data sourced from the public LinkedIn profile. New `Certification`, `Recommendation`, and `Interest` types added to `types.ts`; `compose-home.ts` maps them into `HomeContent`; `home-view.tsx` renders `CertificationsSection`, `TestimonialsSection`, and `InterestsSection` after the phone scroll.
- `tsc --noEmit` passes (exit 0). Targeted ESLint passes on all changed files. `git diff --check` passed.
- Next task: user visual review of CV links, metrics cards, certifications, testimonials, and interests sections. Then consider Phase 3 (blog/writing section).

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

## Tech Stack icon contrast — implemented

- Applied dark-mode inversion to the monochrome GitHub, GitHub Copilot, Cursor, Codex and Vercel marks while leaving their light-mode logos unchanged. Replaced the small Vercel wordmark with its local triangular mark so it remains legible at the grid's icon size.
- Chromium verified all five SVGs load with `invert(1)` in dark mode and without filters in light mode. TypeScript, targeted ESLint and `git diff --check` passed.
- Next task: user visual review of Tech Stack icon contrast in both themes.
