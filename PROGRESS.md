# ADA University Portfolio Progress

## Campus · Phase 2

### Completed

- Recorded the playable Phase 1 baseline and original reference files in local commit `e5e3fdc`.
- Integrated four transparent HD pixel-art buildings, seven terrain textures, and fourteen environment sprites. Building B retains its cylindrical atrium. Building C uses an ImageGen adaptation of the photograph and separate outdoor seating.
- Cached ground textures and directional shadows as one Phaser texture. Buildings, trees, furnishings, and the player are drawn by ground-contact depth. Authored collision footprints follow bases and doorway steps.
- Replaced the embedded game layout with a full-viewport campus, compact navigation, and contextual entrance controls for E, Enter, and touch. Tab-scoped position restores on return. Home's Start action resets to the main entrance.

### Verified locally

- Desktop Chrome and touch emulation passed all four entrances, portfolio routes, and return-position checks. Mouse, keyboard, and touch movement passed. Canvas resize passed at desktop, narrow phone, and landscape sizes.
- All 25 ordered routes between the spawn and entrances were collision-free. Building bases, outdoor seating, water, and world boundaries blocked correctly. Walkable grass and the Library perimeter stayed reachable.
- All 25 runtime assets loaded successfully. Visual checks covered all four building approaches, transparent edges, ground layers, and the entrance overlay.
- In a 150-frame Chrome route sample, the median frame interval was 16.7 ms on desktop and in phone emulation, consistent with Phase 1. Grouping shadow draws fixed an initial loading slowdown. Campus art transfers about 200 KiB. The local readiness sample measured 192 ms on desktop and 185 ms in phone emulation.
- Physical phone and other browser checks remain pending.

### Asset limitations and remaining work

- The five available source files are preserved. The chat illustration informed the layout. A standalone `campus-map.png` is still missing.
- Some landscaping remains painted into the traced facades. The Library and other buildings are approximations of the real campus. The [artwork guide](assets/images/campus/README.md) records the crops, anchors, and Building C generation prompt for future refinement.

## Personalized character · Phase 3

- Replaced the temporary artwork with sixteen transparent poses extracted from the reference. The portrait is preserved separately for a later Home update.
- Integrated four directional idle poses and four 7 FPS walking loops. The render scale and foot anchor align the character to the existing collision and depth coordinates.
- Traced footwear edges where the source shadows touched the shoes. Directional idle poses reuse the closest standing frames in the supplied walking rows.
- Local Chrome checks passed for all four walking loops and idle poses, transparent frame edges, mouse and keyboard movement, camera tracking, all four entrances, and restoration of position and facing. The 25 ordered entrance-route checks passed.
- Verified front and back depth order at an oak and the Library. Keyboard movement stopped at the Building C steps with the existing collision radius.
- Mobile touch emulation passed tap-to-move, contextual entrance, return restoration, and landscape resizing. The game loaded from a repository subdirectory without console or asset errors. Physical phones and other browser engines remain untested.

## Premium dark portfolio · Phase 4

- Captured the playable campus for the Home preview. Reused the existing transparent portrait as the temporary profile image and the gameplay sprite sheet for a CSS-only character animation.
- Applied shared charcoal and emerald styling to Home and the four portfolio pages. Added semantic navigation with mobile enhancement and static links for browsing without JavaScript.
- Centralized replaceable initials, name, introduction, biography, photo, email, social links, and the repository URL. The pixel-art portrait, project details, and interests are still placeholders for the final content.
- Verified nine desktop, laptop, tablet, and phone viewport sizes in Chrome, plus every portfolio page at 320 px. Keyboard focus, the mobile menu, reduced motion, script-free content and navigation, and automated axe checks passed.
- Verified the existing game under a repository subdirectory. All four entrances, 25 path checks, character animations, collisions, mobile tap-to-move, camera tracking, and position restoration passed. Home’s Start Exploring resets the session, while the campus preview resumes it.
- No app console or asset errors were observed in Chrome. Physical phones and other browser engines were outside this verification run.

## Campus immersion · Phase 5

- Added four locally synthesized sounds and an opt-in, campus-only Web Audio mixer. The fountain follows distance, footsteps follow walking frames, and master volume is remembered.
- Added water movement, a flag animation with stationary pole and intact symbols, and small canopy motion on four trees. Batched ground shadows and brief status messages keep the existing scene readable.
- Verified opt-in loading, decoded output and headroom, volume, mute and unmute, distance attenuation, footsteps during click, key, and tap movement, and occasional birds. Simulated tab visibility and real page navigation stopped the mix. Revisiting the campus reused the saved volume without duplicate loops.
- Verified the animated water, flag and fixed emblem pixels, stationary trunks and pole, and entrance halos. Reduced-motion and hidden-page guards held environmental effects still.
- Chrome desktop and mobile emulation passed all four entrances and all 25 routes, collisions, walking and idle directions, camera tracking, position restoration, and a fresh session reset. The Home and portfolio files match the Phase 4 commit. The browser checks reported no app console or asset errors.
- In 150-frame local walking samples, Phase 4 and Phase 5 both had a 16.7 ms median frame interval. The Phase 5 samples held that interval with sound enabled and disabled, with no frame above 30 ms. Audio assets total about 333 KiB and load only after opt-in.
- Sounds are procedural, with source notes in [the audio guide](assets/audio/README.md). Physical phones, other browser engines, and speaker listening were outside this verification run.

## Personal portfolio and project labs · Phase 6

- Personalized the Home, About Me, and contact pages. Added the three SITE 1101 project writeups, interactive labs, and nine interests. Kept Instagram and email unpublished.
- Prepared web copies of the portrait, six project photographs, and two interest photographs, totaling about 501 KiB. Masked pupils, certificates, plates, and spectators as appropriate. Original images and files awaiting permission or attribution stay in Downloads. [Phase 6 asset record](assets/images/phase-6.md)
- Chrome browser checks passed at desktop, tablet, and phone viewport sizes, including 320 px wide. Tested direct navigation, photo loading, keyboard and touch galleries, focus restoration, the contact cards, reduced motion, and a simulated GitHub Pages repository path. Automated axe checks found no violations on the five portfolio pages. The browser reported no application errors or missing assets.
- Verified all 14 logic-gate input combinations and reset, both BUG Arena levels and blocked moves, and the robot's pause, resume, reset, speed, lap counter, and offscreen pause. Repeated speed changes kept one animation frame scheduled at a time. Project photos and direct navigation also worked with JavaScript disabled.
- Campus regression checks passed all 25 routes, four collision footprints, four walking and idle directions, camera tracking, all entrances, position restoration, and mobile taps. Web Audio checks confirmed opt-in birdsong, movement-triggered footsteps, 3% wind, and an 8% fountain cap with a 153-world-pixel radius. Fountain gain changed smoothly, with one loop through mute, tab visibility changes, and campus reentry.
- Before Phase 7, review the anonymized photo copies and confirm contact and photo publication permissions. Physical phones, other browser engines, and listening on speakers or headphones still need manual review. Project videos can be linked when their URLs are available.

### Final Phase 6 content corrections

- Added drawing medals and certificates, the Green Youth environmental initiative Keep the World Clean, and Qələbə Qaçışı to About Me with matching icons.
- Enabled the approved Instagram and email links. The three contact cards activate across their full area. GitHub and Instagram open in new tabs, and email uses a `mailto:` link.
- Restored the Hour of Code team photo and the four approved faces in the certificate presentation photo. The presentation and group photos use localized redactions for pupils and certificate text. Verified the lossless outdoor photo against the original and reviewed the redactions at full size. [Photo copies and permissions](assets/images/phase-6.md)
- Restored the supplied tennis photo, cinema photo, Real Madrid crest, and uncropped black-car photo. The featured car card shows the approved registration plates. The Project 1 team photo still requires permission specific to that photo.
- Chrome verification passed at 1440, 820, 390, and 320 px, including contact navigation, image loading, keyboard and touch lightbox controls, and the BUG Arena smoke test. The runs reported no broken assets or browser console errors. The campus regression passed its 25 routes, four entrances, camera, and position restoration. Audio checks confirmed 3% wind and the 8% fountain cap with the 153-world-pixel radius.

### Hour of Code photograph correction

- Restored the classroom and certificate presentation photos from the originals after Ali confirmed publication permission for every pupil shown. The lossless 1600 × 1200 WebP copies preserve the original pixels outside the areas that obscure personal certificate information. [Photo copies and permissions](assets/images/phase-6.md)
- Verified in Chrome at 1440, 390, and 320 px that all three Hour of Code photographs open from the gallery into the lightbox with the same source files and original proportions. Keyboard navigation, touch controls, and focus return passed. Chrome reported no image loading or console errors.

### Remaining Personal Interests images

- Added the supplied Counter-Strike 2, swimming, cycling, and chess images and descriptions to their existing cards. The complete CS2 logo retains its exact source colors. The pool fills its wide image area, and the cycling framing keeps the bicycle and illuminated Flame Towers visible.
- Converted the Downloads files from JPEG to local WebP copies totaling about 207 KiB and checked for source metadata. Ali confirmed permission for all four images. The chess card credits Alan Light under CC BY-SA 3.0. [Asset sources and permissions](assets/images/phase-6.md)
- Verified all nine cards and images in Chrome at 1440, 820, 390, and 320 px from a simulated GitHub Pages subdirectory. The layouts used three, two, and one columns as expected. Hover motion, reduced motion, and desktop accessibility checks passed. The browser reported no broken requests or console errors.

### ADA-inspired homepage

- Recreated the approved reference's burgundy and navy composition with local Playfair Display and Inter, a transparent navigation bar, and a viewport-height hero. Used Ali's real photograph with a refined transparency mask and a CSS fade. The background is an adapted ADA University Library photograph licensed CC BY 3.0. [Photograph and license](https://commons.wikimedia.org/wiki/File:ADA_University_Library_building.jpg)
- Moved the playable campus preview and animated sprite below the hero. Verified its scroll link, five navigation links, both main buttons, campus startup, and the stacked mobile layout in Chrome at 1600, 1280, 820, 390, and 320 px. The browser reported no console or missing asset errors.

## Phase 6.5 · Campus NPCs

| NPC | Campus behavior | Walking speed |
| --- | --- | --- |
| Campus security | Stays beside the main entrance path and occasionally looks around. Nearby visitors can press E or tap **Talk**. Press E again, tap Talk again, or walk away to dismiss the greeting. | Stationary |
| Student 1 | Beige jacket and backpack. Walks between the Library and Building A, with occasional 3–7 second pauses. | 75% |
| Student 2 | Burgundy hoodie and backpack. Walks from Building B to the central plaza and sometimes reverses direction. | 80% |
| Laptop student | Sits at the existing upper outdoor table beside Building C and occasionally types. | Seated |
| Ismail M. | Navy suit and burgundy tie. Loops continuously around the Library and central plaza. His label appears within 110 world pixels. | 60% |
| Headphones student 1 | Green hoodie and dark headphones. Circles the fountain and pauses briefly. | 70% |
| Headphones student 2 | White jacket and headphones. Walks independently between Buildings C and B. | 75% |

Walking speeds are relative to the player's speed. The five routes use the existing pathfinder once during scene creation and randomize starting points along the resulting paths. Characters slow near walkers in front of them. Brief crossings are possible on shared paths, since the characters use no hard collision. The guard panel gives the building entrance action priority.

The copied source sheet is `_references/characters/npc-reference.png.jpeg`. The 640 × 420 transparent runtime atlas, `assets/images/characters/npcs/npc-sprites.png`, contains 96 directional poses and eight seated poses in 40 × 60 cells with a shared foot baseline. Walk cycles use 7 FPS. The original concept has oblique front views and a limited set of seated poses, so those animations use the closest supplied frames. The seated extraction removes the illustrated furniture and uses the campus table and chair. Ali confirmed permission for the professor's name and likeness.

Desktop Chrome and phone emulation verified seven actors, directional animation and feet-based depth, the guard's keyboard and touch controls, seated typing, the professor label, and the hidden-page movement pause. All walking routes passed terrain and entrance clearance checks. Entering and returning from each of the four buildings preserved the player position and seven-actor count. Verified 3% wind and the fountain's 8% cap, 153-world-pixel radius, smooth fade, and single loop. Local frame samples measured 16.7 ms median intervals and 16.7–16.8 ms at the 95th percentile in desktop Chrome and phone emulation. Physical device performance remains unmeasured.

## Phase 7.1 · Repository organization

- Grouped campus modules under `assets/js/campus/`, with world, player, NPC, and audio folders. Shared navigation and configuration, the homepage preview, and the project lightbox now live under `assets/js/ui/`. The three labs remain under `assets/js/projects/`.
- Unified the runtime player and NPC sheets under `assets/images/characters/`. Preserved the source artwork and unused pixel-art portrait under `_references/`. Added ignore rules for local outputs and private submission files.
- Updated page script tags, module imports, the preview sprite URL, and game URLs for scenery, sprites, and audio. Checked exact capitalization for 152 static references and byte identity for 61 media files.
- Before-and-after Chrome screenshots of all six pages were pixel-identical at 1440, 820, and 390 px with motion stabilized. Browser checks at the local root and simulated repository subdirectory covered navigation, fonts, photographs, contact links, the three labs and galleries, player controls and camera, entrances and position restoration, seven NPCs and guard dialogue, and environmental audio. The browser reported no broken assets or console errors.
- Updated the README with assignment context, project structure, controls, local serving, hosting, and credits. The complete AI conversation still needs a separate Markdown export for private submission.

## Campus welcome guide

- Added a first-visit welcome panel with movement, entrance, and security instructions. The directory reads from the campus building configuration. **Help** reopens the guide, and **Let's Explore**, the close button, and **Escape** dismiss it.
- The guide stores only a shown flag in `sessionStorage`. Player input is suspended while the modal is open. Existing walk routes resume after dismissal, and the guide leaves campus position restoration to the existing session module.
- Chrome checks covered first visits, reloads, returning from Building C, keyboard focus, backdrop taps, pausing and resuming a route, reduced motion, and portrait and landscape sizes. Regression checks passed for 25 player routes, all four entrances, camera tracking, seven NPCs, guard dialogue, and the existing audio levels. Tests reported no console errors. When tab storage is disabled, the guide can appear again on a later page load.
