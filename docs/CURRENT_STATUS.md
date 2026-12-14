# Current status — 2026-12-11

## Position the portfolio around full-stack product engineering

- Updated the hero, homepage metadata, Engineering Expertise, and all five case studies in four locales. Shopee now leads with the lending and escrow work and connects it to the role progression. PropertyLimBrothers explains shareable filters and table virtualization. Trainge leads with booking and scheduling ownership. Wedding RSVP and Behind the Build explain implementation and validation in the existing article structure.
- Curated the homepage Tech Stack and kept the AWS group visible by default, with all 21 records available through the existing expansion control. The homepage education summary keeps the degree and hackathon award. Specific professional backend changes, performance benchmarks, and business metrics still require confirmation.
- Targeted ESLint, `npm test` with cached fonts, and Chromium checks passed. All four homepages fit at 390 and 1440 px, retained access to the five projects and 21 credentials, and made no mobile GLB requests. Desktop scrolling on the English homepage loaded all three scene models. The browser also verified all English Work pages and the localized Shopee pages. Deployment remains unverified.

## Keep recommendations horizontally scrollable

- Kept the homepage carousel, localized playback controls, and full recommendations. On wider screens, the longest quote sits alone in the first column and subsequent cards stack in pairs at their natural heights. Mobile keeps one card per scroll stop. Automatic playback uses the same native scroll snapping and pauses on hover, focus, and Reduced Motion.
- Targeted ESLint, `npm test` with cached fonts, and Playwright passed. Chromium verified the uneven desktop columns, the single-row mobile layout, and access to the final recommendation without cropping in each locale at 390 and 1920 px. Deployment remains unverified.

## Translate and align homepage recommendations

- Translated all five full English recommendations, roles, dates, and relationships in the Indonesian, German, and Simplified Chinese About dictionaries. Matched author names and company names to the English entries, including Zeha Irawan, Edbert Lim, and Rezy Andrean R.
- Targeted ESLint and `npm test` passed. Chromium verified all five quotes and bylines without clipping on the four localized homepages at 390 and 1440 px.

## Show feedback on slow Selected Work navigation

- `work-card-navigation-icon.tsx` uses Next.js link status to replace the clicked card's arrow with a same-size loading indicator after 150 ms. The loading announcement is localized in all four dictionaries. Selected Work retains normal links and keeps prefetch disabled.
- Five desktop Chromium runs per route and build measured median click-to-heading times of 114 → 124 ms in development and 35 → 42 ms in local production for PropertyLimBrothers. Trainge measured 152 → 143 ms and 61 → 55 ms, respectively. No Work Detail requests fired while the homepage was idle. Both production baseline medians were already below the 100 ms improvement threshold for adding prefetch. The earlier multi-second delay observed with forced software WebGL did not reproduce in these default Chromium runs, and its cause remains unverified.
- Targeted ESLint and `npm test` passed. Playwright verified loading feedback only on the tapped card with an artificial 1.5 s hold, clearing on navigation and Back, and keyboard activation. Four scenarios passed in the full run. The existing phone model fallback scenario timed out in that run and passed in isolation. Deployment remains unverified.

## Remove homepage Interests

- Removed the Interests section, its dedicated component, and its data and types across all four locale dictionaries. Testimonials now form the final homepage section.
- Targeted ESLint and `npm test` passed, including the production build with cached fonts and a smoke assertion for all four homepages. Chromium confirmed that Interests is absent and Testimonials remains visible at 390 and 1440 px. Two Playwright scenarios passed on the first run. The phone fallback scenario passed on an isolated retry after a timeout. Deployment remains unverified.

## Align localized SEO metadata

- `lib/seo.ts` now emits `zh-Hant` for the five Traditional Chinese Work Detail pages in HTML and sitemap hreflang and in Article JSON-LD. The Chinese homepage keeps `zh-CN`. The Indonesian and German dictionaries supply localized homepage titles for HTML, Open Graph, and Twitter Cards.
- Updated `tests/unit/seo.test.ts` and `tests/portfolio-smoke.test.mjs` to cover both Chinese language tags, the social titles, and the canonical and alternate URLs. Targeted ESLint and `npm test` passed with 34 unit tests and 11 smoke tests covering all 24 localized pages on the local production build with cached fonts. Live verification remains pending deployment.

## Reduce desktop homepage startup contention

- The production screenshot reported 550 ms TBT, with FCP and LCP at 0.3 s and CLS at 0. Local Lighthouse attributed one long task to a tsParticles chunk and flagged the Animus grain's background-position animation. The local forced-reflow audit did not identify an actionable source.
- `animus-backdrop.tsx` now waits for the desktop homepage phone scene to settle before scheduling particle startup, with a 1.5 s fallback from page load. `phone-scene-host.tsx` exposes scene settlement through the existing store. `app/globals.css` translates the clipped, oversized grain layer while keeping its original texture and timing.
- Targeted ESLint, `npm test` with the cached font fixture, and all three Playwright scenarios passed. Chrome verified visible cursor links on the English homepage and Trainge Work Detail with both motion preferences, static particles in Reduced Motion, canvas reuse across locale and Work navigation, desktop phone reveal and reverse scroll, and zero WebGL asset requests on English and Chinese mobile homepages.
- Three cold-cache local desktop runs per build with Lighthouse 12.8.2 and software WebGL gave median TBT 5,456 → 4,526 ms (17%), performance score 60 → 62, FCP 301 → 290 ms, LCP 876 → 801 ms, and CLS 0 → 0. All three candidate reports cleared the grain animation finding. TBT varied widely and missed the 25% reduction target. Production metrics and paired early-scroll and input traces remain unverified. The next performance task is to profile the remaining long tasks under controlled desktop conditions.

## Refine the engineering case studies and homepage copy

- Unified overview metadata and engineering subsections in `work-article.tsx`, `compose-work.ts`, and the Trainge composer. Kept the contribution index, section and subsection fragments, and gallery layouts. The Work route marks the Traditional Chinese article copy with `zh-Hant` and retains the established `/zh` locale and alternates.
- Updated the four `portfolio.ts` and `about.ts` dictionaries. Trainge distinguishes the course and venue screenshots, PropertyLimBrothers identifies the platform dataset and table virtualization, Shopee qualifies the reported operations and FPS, and Wedding RSVP explains personalization, Firestore, and the public sample demo. Behind the Build explains the 3D design decisions and AI-assisted implementation. Engineering Expertise and certification labels are revised, and all 21 credential records are preserved in each locale.
- Verified the active building GLB is 993,612 bytes and the three desktop files total 2,727,672 bytes. The historical 28.18 MB comparison refers to another asset. Trainge retains the disclosure that long-term search impact is unverified, and the previous Lighthouse and Merchant Center figures lack retained verification.
- Updated the unit and smoke assertions to match the shared narrative. Targeted ESLint, the production build, 34 unit tests, 11 smoke tests, and 3 Playwright tests passed. `playwright.config.ts` explicitly enables software WebGL for the headless fallback test. Chromium verified 24 localized pages at 390, 1024, and 1440 px, and representative desktop and mobile captures in both themes. Checked sticky navigation, legacy fragments, keyboard screenshot enlargement, the Wedding gallery layout, and the credential order. Ready for visual review.
- The local Windows run needed manual shutdown of its Playwright web server after the three browser scenarios passed. The command then exited successfully.

## Widen the homepage content column

- Updated `phone-scroll.tsx` to give the profile, Selected Work, Tech Stack, and Engineering Skills 65% of the homepage grid from 1280 px, with 35% for the 3D phone.
- Chromium verified the layout at 390, 1024, 1440, and 1920 px with no horizontal overflow. The 3D scene loaded at 1920 px and its canvas spanned the viewport. Targeted ESLint, the production build, 34 unit tests, and 11 smoke tests passed. Ready for visual review.

## Widen the Work Detail metadata column

- Widened the right-hand metadata column and its label column in the shared `work-article.tsx` header. Chromium verified all 20 localized detail pages at 390, 1024, and 1440 px without horizontal overflow. At 1440 px, the Shopee sidebar measured 518 px and its lending operations label wrapped to two lines. Targeted ESLint and `npm test` passed. Ready for visual review.
- Shifted the sidebar a further 22 px left at 1440 px. Chromium measured a 540 px sidebar across the five English Work Detail pages and verified the stacked Shopee header at 390 px. Targeted ESLint and `npm test` passed.
- Split the desktop header into equal columns. Chromium measured two 648 px columns with a 48 px gap across all five English Work Detail pages at 1440 px and verified the stacked Shopee header at 390 px. Targeted ESLint and `npm test` passed.

## Match homepage and Work Detail content widths

- Defined the shared 88 rem content width in `site-frame.tsx` and applied it in `home-view.tsx` and `work-article.tsx`.
- Targeted ESLint, the production build, 34 unit tests, and 11 smoke tests passed. Chromium measured matching content edges with zero horizontal overflow at 390, 1440, 1920, and 2560 px. The desktop 3D canvas loaded and spanned the viewport at 1920 px. Ready for visual review.

## Reframe the 3D portfolio case study

- Rewrote the case study and Behind the Build teaser in all four locales using Richard’s account of the 3D parallax goal, the first AI prototype, the decision to use GLB on desktop, and his Lighthouse and browser checks. Added the supplied TikTok link as a visual reference using the shared contribution link.
- Targeted ESLint and `npm run verify` passed with 34 unit tests and 11 smoke tests. Chromium verified the article copy, metadata, reference link, and horizontal fit at 390 and 1440 px in all four locales. The localized homepage teaser rendered in each locale. Chromium recorded zero GLB requests at 390 px in all four locales and three GLB requests after scrolling the English homepage at 1440 px.
- Clarified that Richard started by finding ready-made 3D assets. Chromium verified the corrected sentence in all four locales at 390 px. Targeted ESLint and `npm test` passed.
- Revised the role paragraph in all four locale dictionaries to lead with Richard’s idea for the character to extend past the screen, followed by the prototype revision. Chromium verified the revised paragraph in all four locales. Targeted ESLint and `npm test` passed.

## Add browser regression checks

- Added three Playwright tests against the production build. They verify that switching languages preserves the project URL query and contribution anchor, that opening and dismissing the Wedding Calendar screenshot by keyboard restores focus, and that Selected Work remains usable when the 3D phone model fails.
- The **Portfolio checks** job installs headless Chromium and runs Playwright against the build produced by `npm run verify`. Chromium uses SwiftShader for the 3D test, and the workflow uploads Playwright traces when a browser test fails.
- On Node 22, `npm run verify` passed with 34 unit tests and 11 smoke tests. All three Playwright scenarios passed twice in succession, once through `npm run test:e2e` and once using the CI command against the existing build. A GitHub pull request run remains to be verified.

## Cover model retries and screenshot dimensions

- Moved the character loader into `phone-character-loader.ts` and added tests for the character and building loaders. Each test verifies that concurrent calls share one request, both callers receive the same failure, and a successful retry is cached.
- Extended `portfolio.test.ts` to check the file dimensions for all 14 preview and article registrations across 11 unique screenshots. A temporary copy with a 1905 × 912 declaration for the 1904 × 912 Wedding RSVP cover failed with the image path and both sizes.
- Targeted ESLint, `npm run test:unit`, and `npm run verify` passed. The production build completed with 34 unit tests and 11 smoke tests passing.

## Add automated portfolio verification

- Added 31 unit tests for locale routing, SEO, localized portfolio data and media, and phone framing and screen materials. Expanded the production smoke suite to 11 tests, including localized Open Graph images, robots rules, and the development-only preview guard.
- Added `npm run test:unit` for fast feedback and `npm run verify` for lint, unit tests, the production build, and smoke tests. The pre-push hook still runs `npm test`. Corrected the lint exclusion for the vendored Basis decoder. A clean Node 22 install passed lint, the build, and all tests.
- Added the **Portfolio checks** GitHub Actions job for pushes and pull requests targeting `dev` and `main`. Required status checks still need to be configured on GitHub after the workflow reports a passing run.

## Add Wedding Story and Calendar screenshots

- Registered the supplied Story and Calendar screenshots and updated the metadata for the 1904 × 912 The Couple screenshot. The shared Work Detail gallery displays The Couple across the top, followed by Story and Calendar side by side from 1024 px and stacked at narrower widths. All three screenshots have localized captions and alt text.
- Targeted ESLint, the production build, and all nine smoke tests passed. Chrome verified the gallery in all four locales at 390, 1023, 1024, and 1440 px, including image loads, layout, and the calendar screenshot’s keyboard dialog. The update is ready for visual review.

## Refocus the Wedding Invitation & RSVP case study

- Updated the four `portfolio.ts` dictionaries to lead with about 1,000 wedding invitations and describe the original design, the two-week development and testing period, personal links for the two sessions, and how the Cloud Firestore RSVP list informed the headcount.
- Reduced the article to the opening screenshot in `lib/portfolio/work-media/wedding-rsvp.ts`. The preview uses example names, localized captions and alt text, and the measured 1920 × 912 dimensions. The public link sits above the article and explains that the full RSVP flow requires a personal link.
- Targeted ESLint and `npm test` passed. The nine smoke tests include coverage for the localized opening copy, single screenshot, and public link. Chrome rendered all four locales at 390 and 1440 px without horizontal overflow and verified keyboard opening, dismissal, and focus restoration. The public URL returned HTTP 200 to a HEAD request. The case study is ready for visual review.
- Deleted the ten unused Wedding RSVP WebP files and removed their captions and alt text from all four dictionaries. Targeted ESLint and all nine smoke tests passed after the cleanup. The tests confirm that the cover returns HTTP 200 and a retired gallery URL returns HTTP 404.

## Preserve Animus cursor links

- Restored the cursor grab interaction in `archive-network.tsx` for both motion preferences. Reduced Motion keeps ambient particle positions static and renders pointer links at 20 fps. Added the behavior and browser acceptance checks to `AGENTS.md`.
- Chrome moved the pointer over page content at two positions on the homepage and Trainge Work Detail. Rendered links followed each position with Reduced Motion enabled and disabled. Targeted ESLint, the production build, and all nine smoke tests passed. The fix is ready for visual review.

## Keep Animus and the phone across navigation

- Restored the Animus network for Reduced Motion using a static particle layout with hover motion disabled. The normal animation still loads after the initial page load, and the shared backdrop stays mounted across routes.
- Moved the desktop WebGL scene into the persistent root layout. Homepage visits attach the existing canvas to the current scroll track. Work Detail parks the same canvas and suspends its render loop. Locale switches with a visible phone skip the full-page snapshot that held the old page while the scene initialized.
- Changed the root scene host, homepage scroll and canvas integration, locale transition, and Animus backdrop. Targeted ESLint and `npm test` passed, including the production build and all nine smoke tests.
- Chrome reproduced the previous repeat loading state while requesting the phone model just once. The fix kept the same canvas from English to Indonesian, into Trainge, and back to the homepage. Each of the three models was requested once, and the loading state appeared only on the cold visit. Chrome also verified the phone reveal, the visible static network in Reduced Motion, and animated mobile particles with zero WebGL asset requests. Local checks are complete and the change is ready for visual review.

## Defer nonessential homepage and Work Detail assets

- The desktop phone loads automatically after the opening content paints. The character and building begin loading at 10% of the turn and can fail independently while the phone remains usable. Mobile keeps the static content layout without WebGL. The homepage hero renders on the server without a staggered entrance, and testimonials use the browser's intersection observer.
- The shared backdrop starts its particle animation after page load and an idle callback. Narrow screens use 30 particles, shorter links, and 20 fps. Reduced Motion uses static textures. The Chinese locale uses system CJK fallback fonts while retaining the shared Latin fonts.
- Changed the locale layout and styles, hero, backdrop, phone sequence and model loading, and testimonial carousel. Targeted ESLint and `npm test` passed, including the Turbopack production build and all nine smoke tests. A local HTTP fixture supplied the existing cached Google Fonts for the build.
- Chrome verified model request timing, desktop autoplay, fast and reverse scroll, restored position after reload, both blocked detail models, zero mobile WebGL asset requests, deferred particles, Reduced Motion, Chinese glyph rendering, testimonial pause, and keyboard focus restoration in the Work Detail screenshot dialog.
- Lighthouse 12.8.2 medians from three cold-cache runs per configuration on each local production build, with particle motion enabled.
  - English home, mobile. Performance 70 → 80, LCP 5.40 → 3.62 s, TBT 417 → 413 ms, transfer 512 → 456 KiB.
  - English home, desktop. Performance 63 → 72, LCP 1.79 → 0.80 s, TBT 1,195 → 742 ms, transfer 3,217 → 1,253 KiB. Two candidate runs used the same desktop particle settings before the mobile tuning.
  - Trainge Work Detail, mobile. Performance 52 → 52, LCP 4.86 → 4.88 s, TBT 2,959 → 3,448 ms, transfer 444 → 430 KiB.
  - Chinese home, mobile. Performance 26 → 59, LCP 21.27 → 3.63 s, TBT 4,243 → 5,414 ms, transfer 2,329 → 458 KiB.
- Median CLS was 0 on every configuration. Mobile TBT remains the next performance task for Work Detail and the Chinese homepage. Production and physical-device metrics remain unverified.

## Left-align text-only Work Detail sections

- Aligned text-only sections with the left edge of the shared Work Detail content column, including Trainge’s Connected Health Data & Visualization section. Kept the existing prose width and recorded the alignment rule in `AGENTS.md`.
- Targeted ESLint, the production build with cached fonts, and all nine smoke tests passed. Chrome verified the left edge on all five project pages at 390 and 1440 px. The change is ready for review.

## Use the Trainge template for every Work Detail

- All five case studies render through the same `WorkArticle` and localized content model. The shared template uses the Trainge introduction, metadata sidebar, sticky contribution index, continuous sections, and screenshot dialog. The four other case studies retain their STAR copy, metrics, links, section anchors, and screenshots. Shopee exposes both stories as direct chapter links.
- Added a persistent Work Detail rule to `AGENTS.md` and an always-applied Cursor rule that points to it. Removed the standalone Trainge renderer and the former tab component.
- Targeted ESLint, TypeScript, `git diff --check`, and all nine smoke tests passed. The Work assertions now check the shared contribution index and continuous sections across 20 localized detail routes. Production checks used Webpack and cached Google Fonts.
- Headless Chrome checked the 20 detail routes at 390 and 1440 px, the index at 1279 and 1280 px, direct chapter links for Shopee and Trainge, and keyboard opening and focus restoration in the Wedding RSVP screenshot dialog. The template is ready for user review.

## Refactor shared portfolio code and remove unused files

- Used the working tree with the continuous Trainge article as the baseline. Shared the site frame and article links, consolidated localized URL and alternate generation, and moved footer and interests rendering to the server. Split the dictionaries by domain and verified that all four preserve the same values and ordering.
- Passed only the labels required by interactive components. Grouped certifications and indexed article images on the server. The uncompressed React Server Components payload fell from 86,008 to 64,859 bytes on `/en` (24.6%) and from 70,994 to 46,478 bytes on `/en/work/trainge` (34.5%).
- Split the homepage skills section, technology catalog, and phone display fit, materials, and render pass into focused modules. Removed the dictionary provider and the unused `public/tech-stack/zustand.svg` and `public/work-media/wedding-rsvp/gallery/wedding-hero.webp` assets. The current Wedding RSVP cover still returns HTTP 200, and the retired asset URLs return HTTP 404.
- ESLint, TypeScript, `git diff --check`, and all nine smoke tests passed. TypeScript excludes ignored copies under `build/`. Production verification used Webpack and cached Google Fonts because the sandbox could not reach the font service. The smoke tests cover four homepages, 20 localized articles, canonical links, sitemap alternates, locale redirects, and 404 responses.
- Headless Chrome matched baseline layout measurements in 14 route and viewport combinations, including 1279 and 1280 px. It verified 70 active asset URLs, loaded thumbnails, locale switching with a query and anchor, theme switching, certification expansion, Shopee tabs, and screenshot dialog keyboard focus. All five desktop phone frames matched the baseline, and reverse scroll, reload, Reduced Motion, a blocked-model fallback, and all seven development preview angles passed. Mobile requested zero GLB or Basis assets.
- Physical-device performance and deployment remain unverified. The refactor is ready for user review.

## Present Trainge as a continuous engineering case study

- Centered the Trainge article within the shared site gutters. The former left-aligned article cap and text-only tab panels left the right side unused. The new article uses a desktop contribution index, wide galleries for screenshot sections, and centered prose for text-only sections.
- Replaced Trainge's six tabs and STAR subsections with linked contributions and editorial copy in all four locales. Preserved the existing direct contribution anchors, links, screenshot files, captions, disclosure, and image dialog. The `zh-CN` route continues to use Simplified Chinese.
- Updated the localized Work route, Trainge article and navigation, the shared Work composition where its Trainge branch was removed, the four dictionaries, and the smoke suite. The copy describes build failures reaching a shared branch as a risk because the documented evidence confirms the local safeguard without recording an incident. Organic traffic and ranking impact remain unverified.
- Targeted ESLint, the production TypeScript check, and all six smoke tests passed. Build verification used an isolated copy with the cached site fonts.
- Chrome passed 28 viewport, locale, and theme checks at 375, 768, 1024, 1440, and 1920 px. Verified article centering, image layout and lazy loading, text contrast, direct links, active-section highlighting, keyboard focus, the sticky sidebar boundary, and the screenshot dialog. Reviewed desktop and mobile captures. Implementation is ready for user review.
- The public Trainge homepage was reachable. The Calendar and Self-Training URLs and new-tab targets were verified on the portfolio, and their external pages were unavailable to the browsing tool.

## Apply Trainge's Work template and rewrite the case studies in STAR

- All five Work pages use the shared Trainge article and tab layout. Trainge has six tabs, Shopee has two for Lending & Escrow and Treasure Chest, and each other project has one. Desktop galleries use the current tab's screenshots. Mobile screenshots follow the related text and open in the shared dialog.
- Rewrote the four locale dictionaries and the homepage summaries. Kept reported metrics tied to their respective systems and included the evidence available for each project.
- Updated Work article composition, media registration, the four locale dictionaries, and the smoke suite. The suite now checks all 20 localized detail routes, their tab counts, and the four STAR headings in each panel. Targeted ESLint and `git diff --check` passed.
- The production build, TypeScript check, and all six smoke tests passed in an isolated copy using the cached site fonts. The direct build could not download Google Fonts in this environment.
- Chrome checked the four homepages and 20 detail routes at 320 and 1440 px, plus the Trainge and Wedding RSVP gallery switch at 1279 and 1280 px. It verified tab keyboard navigation, screenshot dialogs, and project link destinations. A long German heading found during the mobile check now wraps. Implementation is ready for user review.

## Document formatting and validation for AI agents

- Added shared guidance to `AGENTS.md` on keeping formatting changes focused, fixing test failures, running targeted lint and smoke tests, and pushing with Husky active.
- Checked the commands against `package.json` and `.husky/pre-push`. `git diff --check` passed. No implementation blockers or follow-up tasks remain.

## Run smoke tests before pushing

- Installed Husky and activated the `pre-push` hook in the active checkout. The hook runs `npm test`, including the production build. `npm ci` installs the hook for other contributors through `prepare`.
- A push to a local test repository ran the build and all six smoke tests successfully. The same hook rejected a deliberate test failure in a disposable fixture before creating the destination ref. No implementation blockers remain.

## Run portfolio smoke tests in the active checkout

- Added `npm test` and its automatic production build to `package.json`, and brought the six HTTP smoke tests into `tests/portfolio-smoke.test.mjs`.
- Verified with Node.js 22 in the active checkout. The build and all six smoke tests passed, covering locale negotiation, the homepage and Trainge in four languages, and an unknown project returning 404. The build warned that canonical URLs fall back to localhost when `NEXT_PUBLIC_SITE_URL` is unset.
- No test implementation blockers remain. The separate tooling branch holds the combined Prettier, lint, and GitHub Actions checks.

## Explain the code review impact of Trainge's developer workflow

- Updated the Developer Experience STAR story in all four locale dictionaries. It now gives an example of AI-assisted edits introducing incidental quote changes, records the initiative to standardize checks, and explains how consistent formatting helped reviewers focus on substantive changes.
- TypeScript, targeted ESLint, and `git diff --check` passed. No implementation blockers or follow-up tasks remain.

## Document Trainge developer experience in STAR format

- Added a localized Trainge story about configuring Prettier and linting, then adding a Husky pre-push hook that ran the build locally and stopped the push if it failed. The result describes how teammates could fix build errors before changes reached a shared branch.
- Changed the four locale dictionaries and Work composition. Chrome verified the tab and all four STAR sections in each locale at 320 and 1440 px, including keyboard navigation in English. TypeScript, targeted ESLint, and `git diff --check` passed. No implementation blockers or follow-up tasks remain.

## Present Trainge Self-Training in STAR format

- Rewrote the Self-Training tab as Situation, Task & Role, Actions, and Results in all four locales. The story records the confirmed frontend ownership and describes the delivered workout flows. Both screenshots are attached to Actions.
- Chrome verified section order, the new-tab feature link, the desktop gallery, and mobile placement at 320, 390, 1280, and 1440 px across all locales. The screenshot popup passed. TypeScript, targeted ESLint, and `git diff --check` passed.
- Changed the locale dictionaries, Work composition and media types, and the Trainge media configuration. No implementation tasks remain.

## Link the Trainge Calendar feature

- Added the user-confirmed Calendar URL to the Calendar & Schedule Management tab, with labels in all four locales. Chrome verified that the link opens a new tab and keeps the article open in each locale. The external page could not be loaded by the browsing tool.
- Changed `lib/portfolio/compose-work.ts` and the four locale dictionaries. TypeScript, targeted ESLint, and `git diff --check` passed. No implementation tasks remain.

## Add the Trainge Self-Training story

- Added a localized Self-Training tab covering the body-map muscle filter, the muscles shown for each exercise, and logging sets, weight, and reps. Added the two supplied WebPs from `public/work-media/trainge/self-training/` and a new-tab feature link to `https://trainge.com/en/self-training`.
- Chrome verified the fifth tab, text, link, and both images in all four locales at 320, 390, 1280, and 1440 px. Reviewed the stacked mobile images and paired desktop gallery, and verified the screenshot popup. TypeScript, targeted ESLint, and `git diff --check` passed.
- Changed the Work article and tabs, localized dictionaries, Work content types and composition, and Trainge media registration. The public destination could not be loaded by the browsing tool. The portfolio link was verified locally. No implementation tasks remain.

## Group Trainge screenshots by feature

- Moved the legacy Course Booking screenshot from `problem/` to `course-booking/` alongside the separate `venue-booking/` and `room-calendar/` groups. Updated its media reference and added a permanent redirect from the old public asset URL.
- Verified the unchanged WebP hash, the 308 redirect, and the new asset URL on all four localized articles. Chrome loaded both booking screenshots and both calendar views. TypeScript, targeted ESLint, and `git diff --check` passed. Changed `public/work-media/trainge/`, `lib/portfolio/work-media/trainge.ts`, `next.config.ts`, and this status file. No implementation blockers remain.

## Link the Trainge case study to its official homepage

- Replaced the calendar destination with the public Trainge Taiwan homepage at `https://trainge.com/tw/home`. Updated the label and Traditional Chinese language note in all four dictionaries.
- Verified the official homepage and checked all four local Trainge pages for the new link, new-tab target, and four case-study tabs. TypeScript, targeted ESLint, and `git diff --check` passed. Changed `lib/portfolio/work-projects.ts`, the four locale dictionaries, and this status file. No implementation blockers remain.

## Open Work project links in a new tab

- Updated the shared project anchor in `components/portfolio/work-article.tsx`. Chrome confirmed that Trainge and Wedding RSVP each open a new tab and keep the case study open. Targeted ESLint and `git diff --check` passed. No implementation blockers or follow-up tasks remain.

## Restore Animus network opacity on Work

- Restored the network opacity to 0.55 in `app/globals.css`. Chrome verified Trainge and Wedding RSVP at 390 and 1920 px. No implementation blockers or follow-up tasks remain.

## Refine the Work layout on wide screens

- From 1280 px, the shared Work layout uses a 96 rem article cap and a 38 rem prose cap. Project details line up with the galleries. The original link has a subtle underline and the stack label sits above technology names that wrap as units. Smaller screens keep the single-column reading order.
- Lowered the animated network opacity to 0.35 on Work pages.
- Chrome checked all five case studies in four locales at 320, 390, 1279, 1280, 1440, and 1920 px. Verified column placement, text fit, existing link destinations, and Trainge tab and screenshot keyboard controls. Reviewed desktop and mobile screenshots in light and dark themes. TypeScript, targeted ESLint, and `git diff --check` passed.
- Changed `components/portfolio/work-article.tsx`, `app/globals.css`, and this status file. User visual review remains open. No implementation blockers remain.

## Move Work project details beside the introduction

- The shared Work header puts the tech stack and available original project link in the right column from 1280 px. Below that width, the link, preview, and stack follow the existing single-column order. Long headings can wrap on narrow screens.
- Chrome checked all five Work routes in four locales at 320, 390, 1279, 1280, and 1920 px. Verified the column switch, the existing Trainge and Wedding RSVP URLs, and text bounds. Reviewed desktop and mobile screenshots. TypeScript, targeted ESLint, and `git diff --check` passed.
- Changed `components/portfolio/work-article.tsx` and this status file. No implementation blockers or follow-up tasks remain.

## Update Engineering Expertise

- Replaced Engineering Skills with six localized expertise areas led by frontend architecture and full-stack development. The grid uses two columns at 1024 px and above and one column on smaller screens.
- Moved the portfolio case-study link below the grid and added a localized description. Both homepage links use the localized Behind the Build label and open the original article, which documents the AI-assisted workflow.
- Chrome verified all four locales at seven widths from 320 to 1920 px, including the grid transition, text fit, and keyboard navigation to each localized article. Reviewed light and dark renders with the desktop 3D scene active and the stacked mobile layout. TypeScript, targeted ESLint, and `git diff --check` passed.
- Changed `components/portfolio/home-view.tsx`, `lib/portfolio/compose-home.ts`, `lib/portfolio/types.ts`, the four locale dictionaries, and this status file. User visual review remains open. No implementation blockers or follow-up tasks remain.

## Open Work screenshots in an in-page popup

- Changed the shared screenshot trigger to open a native modal on the current page. Escape, the localized close button, and backdrop clicks dismiss it. Closing restores focus to the screenshot trigger and releases the scroll lock.
- Chrome verified desktop click and Enter, mobile tap, Escape and backdrop dismissal, unchanged URL and history, restored scroll and focus, and the selected Trainge tab. The Wedding RSVP showcase opened the image active at the current scroll position.
- TypeScript, targeted ESLint, and `git diff --check` passed. Changed the shared screenshot preview and article renderers, localized labels, Work content wiring, global styles, and this status file.

## Keep Animus animated with Reduced Motion

- Removed the Reduced Motion override from the Animus backdrop. Particle movement, cursor links, and animated grain run on the homepage and Work regardless of the system setting. Other portfolio features still honor it.
- Chrome verified moving particles, animated grain, and cursor links at three pointer positions on the homepage and Trainge with Reduced Motion enabled. TypeScript, targeted ESLint, and `git diff --check` passed.
- Changed `components/portfolio/animus-backdrop.tsx`, `app/globals.css`, and this status file. No follow-up tasks remain.

## Align Work with the homepage and make screenshots clickable

- Aligned Work articles with the shared site gutter while preserving their reading width and 40 px desktop gap. Restored the Animus network and texture behind Work content at lower intensity. Reduced Motion keeps the motif visible without particle movement or hover effects.
- Made Work screenshots native links to their original files, with a shared zoom affordance and localized accessibility labels. Kept captions independent of the links and applied the same interaction to scroll-driven showcases.
- Chrome verified alignment at 390, 1024, 1280, and 1920 px, all four visible Trainge tabs, desktop click, mobile tap, browser Back, and keyboard activation of the current Wedding RSVP image. Verified moving and static network frames and sampled body-text contrast above 11:1 in both themes with Reduced Motion.
- TypeScript, targeted ESLint, and `git diff --check` passed. Changed the backdrop and global styles, Work article and screenshot components, Work content and locale copy, and this status file.
- No remaining implementation blockers. Visual review remains open.

## Improve homepage typography

- Increased the hero role, Selected Work descriptions, and Skills text to 16 px. The hero description reaches 17 px on wide screens, and Selected Work captions now use 14 px.
- Improved certification text hierarchy and made the issuer groups use one, two, or three columns based on the space in their container. The expand and collapse button has a 44 px minimum height.
- Chrome verified all four locales at 320 px, English layout from 390 to 1920 px, certification expansion and collapse, and no horizontal clipping in the updated text. Desktop Chrome with software WebGL rendered the phone at the top of the page and while scrolling. Mobile kept the scene unloaded.
- TypeScript, targeted ESLint, and `git diff --check` passed. Changed `hero-decree.tsx`, `selected-work.tsx`, `home-view.tsx`, `certifications-section.tsx`, and this status file.
- No remaining implementation tasks for the typography plan.

## Improve case study layout and readability

- Centered the shared article layout and switched to paired text and media at 1280 px. Increased story text to 16 px on smaller screens and 17 px on desktop, promoted STAR headings to 14 px semibold, and kept the static vignette behind work articles.
- Replaced Trainge's horizontally scrolling tab strip with a wrapping layout. Moved screenshots after their related paragraphs on smaller screens and aligned the desktop gallery with the start of each story. Added localized links to the original screenshots and exposed existing Wedding RSVP and Portfolio 3D covers on smaller screens.
- Chrome verified Trainge at 320, 390, 768, 1024, 1280, 1440, and 1920 px, with a 40 px desktop gap, four visible tabs, keyboard navigation, and no duplicate visible story images. Checked all four locales, an emulated 200% reading viewport, and sampled light and dark body-text contrast above 11:1. All four full-size links returned WebP images.
- Smoke-checked the homepage and all case study routes on mobile and desktop. TypeScript, targeted ESLint, and `git diff --check` passed.
- Changed `app/globals.css`, the work article, tabs, and media components, the work content composer and type, the four locale dictionaries, and this status file.
- Remaining acceptance: user visual review of the case study layout. Next approved stage after that review is homepage typography.

## Clarify the order of the Trainge introduction

- Opened with technical SEO as the primary focus and grouped scheduling ownership and body composition charts in the product paragraph. The first paragraph also supplies the Trainge card and page metadata.
- Verified the new paragraph order in the local route for all four locales. Targeted ESLint and `git diff --check` passed.
- Changed the four dictionaries in `lib/i18n/dictionaries/` and this status file. No remaining blockers or follow-up tasks.

## Rewrite the Trainge introduction for recruiters

- Updated the four localized introductions to lead with front-end ownership and the customer-facing scheduling and tracking features, then describe the technical SEO work for service searches in Taiwan.
- Verified that both paragraphs render in the local Trainge route in all four languages. Targeted ESLint and `git diff --check` passed.
- Changed the four dictionaries in `lib/i18n/dictionaries/` and this status file. The first paragraph also supplies the Trainge card and page metadata.
- No remaining blockers or follow-up tasks.

## Clarify the Trainge role and feature tasks

- Added a localized Front End Engineer role summary below the Trainge case-study introduction. It covers body composition history, front-end performance, and the technical SEO priority.
- Focused the booking task on front-end availability, MVP iteration, and API coordination. Kept booking validation focused on screenshots and Cypress, with JSON-LD and sitemap checks in the SEO story.
- TypeScript, targeted ESLint, and `git diff --check` passed. The local route rendered the localized summary and panel copy in all four languages. Chrome confirmed the English summary appears above the tabs and the booking task appears in its panel.
- Changed `components/portfolio/work-article.tsx`, `lib/portfolio/compose-work.ts`, `lib/portfolio/types.ts`, all four dictionaries, and this status file.
- No remaining blockers or follow-up tasks.

## Refine the Trainge feature tabs

- Added the pointer cursor to all four feature tabs. Removed the duplicated Taiwan search context from Availability Before Checkout in all four locales. The Technical SEO & Localization Situation already covers discovery through searches such as yoga classes.
- Chrome rendered the four English tab buttons with the generated pointer style and confirmed that the Taiwan search context appears in the SEO panel. Targeted ESLint passed for the tab component and all four dictionaries.
- Changed `components/portfolio/work-article-tabs.tsx`, the four dictionaries in `lib/i18n/dictionaries/`, and this status file.
- No remaining blockers or follow-up tasks.

## Hide Trainge images outside their feature story

- Tied the desktop scroll-stack images to the booking and calendar article sections. The active image changes within each story, previous feature images fade out at section boundaries, and the stack stays hidden through Body Composition and Technical SEO.
- Browser verification at 1280×900 confirmed the booking and calendar images switch with their story sections and no images remain through the later stories. At 375 px, inline booking/calendar images remain visible and the page has no horizontal overflow.
- TypeScript, targeted ESLint, and `git diff --check` passed.
- Changed `components/portfolio/work-article-scroll-stack.tsx` and this status file.
- Remaining blockers: none. Next: none.

## Add STAR stories for every Trainge feature

- Replaced the one-paragraph descriptions for Calendar & Schedule Management, Body Composition Tracking, and Technical SEO & Localization with separate Situation, Task & Role, Actions, and Results sections in all four locales. Results describe the delivered feature or technical foundation without inventing adoption, ranking, or traffic metrics.
- Kept the calendar screenshots attached to its Actions section; desktop continues to use the scroll stack, and mobile displays both images inline.
- TypeScript, targeted ESLint, and `git diff --check` passed. Browser checks returned HTTP 200 for all four locales, confirmed four STAR headings in each feature story, and verified the calendar images remain visible at 375 px with no horizontal overflow.
- Changed `components/portfolio/work-article.tsx`, `lib/portfolio/compose-work.ts`, `lib/portfolio/types.ts`, the localized Trainge copy in `lib/i18n/dictionaries/`, and this status file.
- Remaining evidence gap: no retained analytics for feature adoption, ranking, or traffic. Next: none unless new evidence becomes available.

## Remove the unverified current Lighthouse score

- Removed the prominent 60 → 90 Lighthouse callout and score from all four Trainge locales after the user raised concern that readers could interpret it as the live score. Kept the concrete SEO work and the qualitative booking result without claiming search, conversion, or adoption gains.
- TypeScript, targeted ESLint, and `git diff --check` passed. Browser checks returned HTTP 200 for all four locales and confirmed that none renders the old score.
- Changed the localized Trainge project result in `lib/i18n/dictionaries/` and this status file.
- Remaining blockers: none. Next: none.

## Restructure the Trainge story around STAR

- After feedback that the page still felt too similar, reordered the booking case study into Situation, Task & Role, Actions, Results, and Validation. The story now separates the old checkout failure from the front-end ownership, shows the availability changes, and moves calendar capacity/overlap details into their own feature section.
- Promoted the reported Lighthouse SEO audit change (60 → 90) to a metric callout and kept it distinct from search ranking, conversion, adoption, and site-speed outcomes, which are not supported by retained data.
- Updated the Indonesian, English, Chinese, and German STAR labels and copy. TypeScript, targeted ESLint, and `git diff --check` passed. Browser snapshots confirmed all four locales; the metric and STAR headings render, and a 375 px viewport has no horizontal overflow.
- Changed `lib/portfolio/compose-work.ts`, the localized Trainge copy in `lib/i18n/dictionaries/`, and this status file.
- Remaining evidence gap: no retained before/after performance metrics or post-launch analytics. Next: add verified performance details if available.

## Expand the Trainge case study

- Reframed booking as classes, personal trainers, and venues, with venue booking clearly presented as an example. Expanded the STAR narrative with schedule capacity/overlap rules, body-composition history, technical SEO work, collaboration/API constraints, Cypress and staging checks, and the reported Lighthouse SEO audit change from 60 to 90. Avoided unverified search-ranking, conversion, and Merchant Center claims.
- Updated Indonesian, English, Chinese, and German content and the before/after booking captions. TypeScript, targeted ESLint, and `git diff --check` passed. Browser snapshots confirmed the updated content in all four locales; a 375 px viewport had no horizontal overflow.
- Changed the localized Trainge case-study copy in `lib/i18n/dictionaries/` and this status file.
- Remaining blockers: none. Next: none.

## Remove Ask AI and BotID

- Removed the Ask AI terminal, `POST /api/chat`, chat-specific data and helpers, BotID, and unused AI SDK and Markdown dependencies. Removed the localized chat copy, terminal CSS, sample chat environment settings, and the unused local Google AI key. No API route is present in the production build.
- TypeScript, targeted ESLint, the production build, and `git diff --check` passed. Full `npm run lint` still fails on existing lint errors in the vendored `public/basis/v1/basis_transcoder.js`.
- Changed `app/api/chat/route.ts`, the Ask AI and terminal components, `data/chatbot-prompt.ts`, `data/richard-data.ts`, `lib/chat/`, `components/portfolio/home-view.tsx`, `components/portfolio/phone-scroll.tsx`, `app/globals.css`, all locale dictionaries, `.env.example`, `package.json`, and `package-lock.json`.
- Remaining blocker: remove `GOOGLE_GENERATIVE_AI_API_KEY` from Vercel project environment variables if configured, then deploy to remove the endpoint from production. Next: deploy when ready.

## Move project links to the top of work articles

- Moved the optional product-site link and its note directly below the work title and description, before the article media and sections. This puts the Trainge calendar and Wedding RSVP invitation links near the top and applies to any work article with a product link.
- Chromium verified both external links appear before the article sections and remain visible at 390 px without horizontal overflow. TypeScript, targeted ESLint, and `git diff --check` passed.
- Changed `components/portfolio/work-article.tsx`.
- Remaining blockers: none. Next: none.

## Group certifications by publisher

- Certifications render as one masonry card per issuer. The first three publisher groups show initially; “More certifications” reveals the remaining groups in the same masonry, and “Show less” collapses them again. Supplied verification links open in a new tab. DataCamp titles are corrected to “Understanding Data Science,” “Introduction to Functions in Python,” “Python Toolbox,” “Python Data Fundamentals,” and “Data Types in Python.”
- Removed the duplicate HackerRank Software Engineer Intern entry from the English and Indonesian certification data.
- Chromium at 1440 px verified the initial three publisher groups and the expanded 8-group/21-certificate masonry, all 21 provided verification URLs, the updated titles, and no horizontal overflow. At 390 px the masonry switches to one column with no horizontal overflow.
- TypeScript, targeted ESLint, `git diff --check`, and an isolated development-server browser check passed. The temporary server/configuration were removed, and the existing server on port 3000 was left untouched.
- Changed `components/portfolio/certifications-section.tsx`, `components/portfolio/home-view.tsx`, and the localized certification data in `lib/i18n/dictionaries/`.
- Remaining blockers: none. Next: none.

## Keep Trainge desktop media in the scroll stack

- The right-side desktop stack now sequences Trainge's Before, After, Room Calendar, and Agenda screenshots as the article scrolls. The Problem, Solution, and Calendar & Scheduling copy stays in the left column; its duplicate inline screenshots are hidden only at desktop widths. Mobile retains all four inline images.
- Chromium verified the Room Calendar card while its section was in view and the Agenda card on continued scrolling at 1440×900. At 390×844, the aside is hidden, inline image counts remain 1/1/2, and there is no horizontal overflow. Wedding RSVP retains its existing showcase behavior.
- TypeScript, targeted ESLint, `git diff --check`, and an isolated production build passed. Browser checks used port 3001 and `.next-trainge-verify`; the temporary output was removed and the existing server on port 3000 was left untouched.
- Changed `components/portfolio/work-article-scroll-stack.tsx`, `components/portfolio/work-article.tsx`, `lib/portfolio/compose-work.ts`, `lib/portfolio/types.ts`, and the Trainge work-media registry and types.
- Remaining blockers: none. Next: verify the stack on the production origin after deployment.

## Add a PLB project preview

- Reused the existing 844×464 PLB market-view image as both the Selected Work preview and the case-study media, keeping its localized alt text and caption.
- TypeScript, targeted ESLint, and a production build passed. Chromium confirmed the homepage preview loaded; on the case-study page, the desktop showcase and mobile inline image display in their respective layouts without a duplicate visible image.
- The production build and browser check used a temporary `.next-plb-verify` output and port 3001. That output was removed, and the existing server on port 3000 was left running.

## Arrange Selected Work as a desktop masonry layout

- Selected Work now uses two masonry columns only when its own content area reaches 44rem; narrower split views stay in one column. Cards keep their natural heights instead of stretching to match the row.
- The project description now uses the full card text width, with a round arrow action below it and aligned to the card's right edge. Preview image sizes follow the narrower desktop cards.
- Chromium verified two columns at a 727 px content width, one column at 681 px and 390 px, correct arrow placement, and no mobile horizontal overflow. TypeScript, ESLint, and an isolated production build passed.
- The temporary `.next-selected-work-verify` output was removed after browser testing; the production server on port 3000 remains untouched.

## Reduce initial CSS and LCP delay

- The clean Lighthouse report identified `#about-heading` as the LCP element and two large global CSS chunks. Inspection found each large chunk contained about 303 `@font-face` declarations for a Chinese font family.
- Scoped Noto Sans SC and Noto Serif SC to a dynamically loaded Chinese-locale font boundary. In the isolated production build, `/en` loaded only 10.6 KB of CSS and did not request either Chinese font stylesheet; `/zh` requested both, and Chromium confirmed Noto Sans SC was available. This preserves the Chinese typography while removing roughly 204 KB of CSS transfer from non-Chinese routes.
- Removed the entrance animation from the measured LCP paragraph so it is visible immediately. Chromium reported opacity `1` and no transform on the rendered element.
- Enabled responsive Next.js image optimization for work previews. At a 375 px mobile viewport, Chromium loaded optimized previews at 10.7 KB and 3.4 KB, and observed no horizontal overflow on the English or Chinese homepage.
- TypeScript, targeted ESLint, `git diff --check`, and an isolated production build passed. Browser checks used the isolated build on port 3001; the existing server on port 3000 was left untouched.
- A new Lighthouse run has not been captured yet. After rebuilding the normal `.next` output, rerun Lighthouse in Incognito to confirm the new LCP and score; TBT was already 142 ms in the clean report.

## Keep the shared header and background across page navigation

- Moved `AnimusBackdrop` from the page-level `SiteShell` into the root layout. The background now remains mounted across localized pages and the shared header remains mounted within the locale layout while page content changes.
- Kept the page-level footer and route-specific credit content in `SiteShell`.
- TypeScript, targeted ESLint, and `git diff --check` passed. Chromium client navigation from `/en` to `/en/work/trainge` preserved the same header, vignette and particle nodes, with one header and one vignette after navigation.

## Cache heavy 3D assets

- Added one-year immutable HTTP caching for the three active GLBs and the Basis transcoder. GLB URLs carry short content hashes; the transcoder lives under `/basis/v1/` so changed assets can use a new cache key.
- Changed `next.config.ts`, the phone model loader and asset references, moved the two Basis files into `public/basis/v1/`, and documented the cache-versioning rule in `public/basis/README.md`.
- The local server returned HTTP 200 and `Cache-Control: public, max-age=31536000, immutable` for all five assets. After a second homepage reload, Chromium reported `transferSize: 0` for each asset, confirming browser-cache reuse. TypeScript, targeted ESLint, and `git diff --check` passed.
- Production cache headers remain unverified until deployment. Next: verify the same headers and repeat-load behavior on the production origin.

## Change the Wedding RSVP showcase as sections scroll

- The Wedding RSVP desktop aside now selects localized media based on the article section nearest the viewport focus: invitation for Problem, couple introduction for Role, event location for Solution, guestbook for Result, and invitation for Proof. Scrolling in reverse restores the matching image. Other case studies retain their existing static showcase.
- The sticky showcase uses a stable landscape frame for wide screenshots and a portrait frame for the phone-page screenshots. The existing mobile article flow remains unchanged; the aside is hidden below desktop and the page has no horizontal overflow.
- Used only the four Wedding assets with non-zero file data. Measured their intrinsic sizes in Chromium and updated the metadata to 1920×1032, 1904×912, 398×819, and 399×808.
- The active showcase image loads eagerly when selected; other section images are not preloaded together.
- Chromium verified all five section transitions in both scroll directions at 1440 px, and the 390 px mobile view retained a 20 px gutter with zero overflow. TypeScript, ESLint, production build, and diagnostics passed.

## Key localized project data by slug

- Changed each locale's `portfolio.projects` from an order-dependent array to a record keyed by canonical `WorkSlug`. Homepage and case-study composers now resolve project copy directly by slug.
- Added `lib/portfolio/work-projects.ts` as the typed registry for non-localized project metadata such as logos and product URLs/copy keys. Removed the product URL map from `work-slugs.ts`; project media remains in its per-project modules.
- TypeScript verifies all locale records and project metadata cover the canonical slug set. TypeScript, ESLint, production build, and searches for the old `indexOf`, logo map, and product URL map passed.

## Rebrand as a product-focused Full-Stack Engineer

- Updated the localized homepage role, introduction, SEO title/description, Open Graph image, and Person JSON-LD job title to present Richard as a Full-Stack Engineer focused on product work. The Indonesian, German, and Chinese copy is localized.
- Updated the portfolio chatbot FAQ role preference. Historical role titles and recommendation quotes remain unchanged; copy describes API integration and data-backed workflows without overstating backend ownership.
- TypeScript, ESLint, and production build passed.

## Split work media by project

- Replaced the single media data module with `lib/portfolio/work-media/`, containing one configuration file for each work slug and a shared `types.ts`. `index.ts` remains the registry/facade for localization and existing `getWorkPreview` / `getWorkArticleMedia` callers.
- Captions, section assignments, preview behavior, and intrinsic dimensions remain unchanged. Shopee has an explicit empty config until project media is available.
- TypeScript, ESLint, production build, and `git diff --check` passed.

## Organize public media by project

- Organized the public images by project and then by work section. Trainge is grouped into `problem`, `venue-booking`, and `room-calendar`; Wedding RSVP into `overview`, `gallery`, `countdown`, `location`, and `guestbook`. PLB uses `market-view`, and Portfolio 3D uses `showcase`. The per-project configs use the matching URLs.
- Kept the unreferenced `wedding-couple.webp` and existing zero-byte placeholder WebPs rather than deleting user assets. No public media currently exists for Shopee.
- A path check verified all 16 configured media references resolve to files. TypeScript, ESLint, production build, and `git diff --check` passed.

## Balance work articles with a desktop showcase

- Work article pages with available media now use a shared two-column layout: readable copy and sections on the left, with a sticky project showcase on the right. The showcase reuses the existing localized preview/media assets. At mobile widths the aside is hidden and previews that previously appeared in the article retain their original flow.
- Corrected the Wedding RSVP preview's declared dimensions to its measured intrinsic size (1904 × 912), preventing an incorrect image aspect ratio before load.
- Chromium verified Wedding RSVP, Trainge, PLB, and Portfolio 3D at 390, 1440, and 1920 px. Desktop routes displayed the image column, mobile routes hid it, the RSVP hero was not loaded at 390 px, and all sampled routes had zero horizontal overflow.
- TypeScript, ESLint, and production build passed. Visual review used the existing local assets; copy and source media were unchanged.

## Restore the shared Next.js localized layout

- Recovered the missing App Router entry points: `app/layout.tsx` now owns the required document shell and theme provider, `app/[lang]/layout.tsx` owns one localized provider/header/gutter shell, and `app/[lang]/page.tsx` plus `app/[lang]/work/[slug]/page.tsx` restore homepage and case-study content routes. Shared `SiteHeader` and `SiteShell` now wrap both route types instead of recreating layout code in each page.
- Recovered localized unmatched, 404, Open Graph, and development phone-preview routes. The old Trainge slug remains handled by the permanent redirect in `next.config.ts`.
- TypeScript, ESLint, production build, and `git diff --check` passed. The production build generated `/[lang]`, `/[lang]/work/[slug]`, `/[lang]/[...slug]`, sitemap, robots, and API routes successfully.
- HTTP verification returned `/` → 307 `/en`, `200` for `/en`, `/id`, `/zh`, `/de`, and `/en/work/trainge`, `308 /en/work/trainge-seo-i18n` → `/en/work/trainge`, and `404` for an unknown localized route.
- Chromium at 1440 px rendered the localized work route with one H1, one header, 48 px side gutters, and zero horizontal overflow. Chromium at 390 px rendered the localized homepage with 20 px content gutter, one H1, and zero horizontal overflow; unknown-route 404 verification also used the same header/footer shell with zero overflow.
- Remaining blocker: `NEXT_PUBLIC_SITE_URL` is not set in this environment, so production metadata falls back to `localhost` during build.

## Consolidate every page with the home layout

- `SiteShell` now exposes one reusable full-width layout for the homepage and every work route. Route-specific `fullWidth` props were removed, so Trainge, wedding RSVP, and future articles share the same responsive gutter and shared header/footer shell.
- Work articles and media grids now use `min-w-0`/full-width sizing to prevent intrinsic media dimensions from widening mobile articles.
- Chromium measured 20 px side gutters at 390 px, 48 px at 1440 px, and 64 px at 1920 px for `/en`, `/en/work/trainge`, and `/en/work/wedding-rsvp`. Both work routes matched the homepage heading gutter and had zero horizontal overflow at all three sizes.
- TypeScript, ESLint, production build, and browser route checks passed after the consolidation.

# Earlier status — 2026-12-07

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
- Chromium displayed the optimized model on 1440 × 900 desktop and 390 × 844 mobile. Reverse scroll reproduced the same captured pose, and blocking the GLB left Spider-Man visible over the sky gradient. The GLB was requested once and the WebP and Draco decoder received no requests. The optimized tower and roof silhouette overlapped the previous model by 97.6% to 98.4% across three matched background views. The Webpack production build with cached Google Fonts, TypeScript, targeted ESLint, and `git diff --check` passed. The production API returned 404 and its file trace excluded the private GLB. Visual approval is pending.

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
- The phone's offscreen display pass composites Spider-Man over a small generated sky gradient. The scene no longer loads Dust II. The glass mask, character fit, and scroll turn still use the existing geometry. The two active GLBs total 1,734,060 bytes.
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
- TypeScript, ESLint for the application source and proxy, the production build, and the Git whitespace check passed. Checked the raw HTML for all 20 localized pages, the sitemap, robots.txt, and the favicon. Canonical URLs were tested with a configured test domain. Deployed indexing, real-device performance, and user visual review remain pending.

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
- Chromium at 1920 × 910 and 390 × 844 verified identical display texture checksums at matching forward and reverse poses, including after a dark-to-light theme round trip while fully faded. The faded phone stayed hidden in the main view, all three callouts appeared and the projectile hid on reverse scroll. TypeScript, targeted ESLint, and `git diff --check` passed. User visual review remains pending. [Desktop before](../coverage/phone-reverse-texture-qa/before-fast-reverse-1920.png), [desktop after](../coverage/phone-reverse-texture-qa/after-fast-reverse-1920.png), [mobile after](../coverage/phone-reverse-texture-qa/after-reversed-390.png), [measurements](../coverage/phone-reverse-texture-qa/after.json)

## Cocos Creator skill

- Added Cocos Creator under Game Development in all four localized Skills sections and in the Ask AI profile data. Chromium verified the entry at widths from 320 to 1475 CSS px. TypeScript, targeted ESLint and `git diff --check` passed. User visual review remains pending.

## AI workflow and testing skills

- The four localized Skills sections describe using AI to investigate bugs and prototype changes, then reviewing the code and verifying behavior in the browser. Testing lists Cypress for end-to-end tests and Jest for unit tests. The Ask AI profile includes the same skills.
- Chromium verified the rendered copy and its horizontal bounds at 320, 390, 1024 and 1475 CSS px across all four locales with zero runtime exceptions. TypeScript, targeted ESLint and `git diff --check` passed. User visual review remains pending.

## JavaScript, HTML, SAS and AI-assisted development

- The Front-End group adds a local Devicon JavaScript logo. The stack uses a three-column icon layout on narrow screens. All four locales list semantic HTML under Front-End, SAS under Data & Systems based on the user's experience working with data, and AI-assisted development under Skills with prototyping, debugging, diff review and browser testing. The Ask AI profile data includes the same topics.
- Chromium at 320, 390, 1024 and 1475 CSS px checked all 15 icons and the Skills copy across the four locales. The desktop light and dark renders passed, and the desktop turn still ended near the top of Skills. The three case-study callouts and reverse scroll passed. TypeScript, targeted ESLint and `git diff --check` passed. User visual review remains pending. [Desktop light](../coverage/stack-web-data-ai-qa/en-1475-light.png), [mobile](../coverage/stack-web-data-ai-qa/id-320.png), [browser checks](../coverage/stack-web-data-ai-qa/verification.json)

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

- In the submitted recording, the profile text and scrollbar stop moving while the cartridge continues its departure. The previous rig could finish its eased turn and advance the cartridge from an elapsed-time catch-up after the document stopped. `phone-canvas.tsx` now reads the turn directly from the scroll position and maps the early flight to a longer portion of the scroll track. The same displayed flight drives the profile fade and achievement reveals. `phone-scroll.tsx` uses the motion preference for the intro, and `home-wheel-scroll.tsx` advances the document before Framer Motion reads it.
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
- Headless Chromium passed nine checkpoints and four reverse checks at five desktop, mobile and landscape viewport sizes. The smallest measured canvas margin was 10.2 CSS px, the scene stopped rendering once settled, and no runtime exceptions occurred. [Reference frames](../coverage/phone-choreo-qa/reference.png), [opening diagonal](../coverage/phone-choreo-qa/desktop-000.png), [screen showcase](../coverage/phone-choreo-qa/desktop-038.png), [end of the turn](../coverage/phone-choreo-qa/desktop-100.png), [measurements](../coverage/phone-choreo-qa/verification.json)
- Reloading at 52% restored the same phone orientation and emergence. TypeScript, targeted ESLint, the production build and `git diff --check` passed. Physical device frame timing remains unmeasured. The next task is user visual review of the turn and emergence timing in About.

## Continuous 225° turn with front-facing emergence — visual review pending

- The user requested a 225° total turn and asked for the character to emerge only once the phone faces the viewer. `phone-canvas.tsx` now turns 180° from the back to the front over 0–40% scroll progress, holds the front-facing yaw during emergence over 40–68%, and then turns the remaining 65°. The same MotionValue controls both transforms on forward and reverse scroll. `phone-scroll.tsx` describes the scroll sequence without the historical rotation requirement.
- `phone-oob.tsx` compresses the model depth along the screen normal and keeps the whole character behind the glass before the reveal. The existing screen pass displays it in 2D with the corridor wallpaper. During the front-facing hold, depth expands and the upper body advances through the same clipping plane. `phone-oob-character.tsx` makes a small fit adjustment to keep the screen intersections within the glass throughout the reveal. An 81-step geometry sweep checked 17,745 intersections for the selected fit and found zero outside the glass.
- Chromium measured a 225° turn at 1440 × 900, 390 × 844, 320 × 568 and 667 × 375. Twelve checkpoints and reverse checks passed at each size, with at least 8.1 CSS px of canvas margin. The foremost vertex was behind the glass at the start, during approach and at the start of the front hold. It extended 30.0 mm beyond the glass at the sampled 58% progress. Reload at that checkpoint, on-demand rendering at rest and all seven preview angle controls passed. No runtime exceptions were reported. [Approach](../coverage/phone-225-qa/desktop-026.png), [start of front hold](../coverage/phone-225-qa/desktop-040.png), [end](../coverage/phone-225-qa/desktop-100.png), [measurements](../coverage/phone-225-qa/verification.json)
- TypeScript, targeted ESLint, the production build and `git diff --check` passed. The next task is the user's visual review of the new turn and timing.

## Corridor wallpaper inside the phone — visual review pending

- The user asked for a background inside the phone. The built-in ImageGen tool generated an original stone corridor with warm amber light. The project asset is [phone-corridor.webp](../public/phone-corridor.webp), a 512 × 1111 WebP weighing 65,704 bytes.
- `phone-oob.tsx` loads the wallpaper in sRGB and uses it behind the character in the screen render pass. The previous solid color is the fallback while the image loads. The texture is disposed when the phone unmounts.
- Chromium verified the sRGB texture in the render pass, the unchanged SAS pelvis pose and restoration of the page background. About rendered at 1440 × 900 and 390 × 844, and all seven preview controls worked. With the wallpaper request blocked, the agent rendered over the solid fallback. TypeScript, targeted ESLint, the production build and `git diff --check` passed. [Chinese home in development](../coverage/next-font-fix-qa/zh-dev.png)
- The next task is the user's visual review of the wallpaper in About.

### ImageGen prompt

> Use case: stylized-concept. Create one original photorealistic wallpaper for the inside of a 3D smartphone display behind a dark navy character. Very tall portrait composition, designed for a center crop to 0.46:1. An empty, aged stone service corridor with discreet brass details, warm diffuse amber light spilling from an archway in the middle distance, and softly textured stone underfoot. A restrained espresso-brown, muted bronze and antique-gold palette matching a baroque portfolio. Subtle depth, slight atmospheric haze, soft focus, enough mid-tone light in the center and on the floor for the foreground character's head and boots to read clearly at thumbnail size. The image is the corridor alone, filling the frame edge to edge. No characters, weapons, text, signage, logos, HUD, or phone frame. Original scene design.

## Tech Stack icon contrast — implemented

- Applied dark-mode inversion to the monochrome GitHub, GitHub Copilot, Cursor, Codex and Vercel marks while leaving their light-mode logos unchanged. Replaced the small Vercel wordmark with its local triangular mark so it remains legible at the grid's icon size.
- Chromium verified all five SVGs load with `invert(1)` in dark mode and without filters in light mode. TypeScript, targeted ESLint and `git diff --check` passed.
- Next task: user visual review of Tech Stack icon contrast in both themes.

## Add Vercel Analytics

- Added the Vercel Analytics component to the root layout so it is available across routes.
- Changed `app/layout.tsx`; the Analytics dependency was already added in `package.json` and `package-lock.json`.
- TypeScript, targeted ESLint, and `git diff --check` passed.
- Remaining blockers: none. Next: deploy to Vercel to collect analytics.
