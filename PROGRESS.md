# Campus Phase 2

## Completed

- Recorded the playable Phase 1 baseline and original reference files in local commit `e5e3fdc`.
- Integrated four transparent HD pixel-art buildings, seven terrain textures, and fourteen environment sprites. Building B retains its cylindrical atrium. Building C uses an ImageGen adaptation of the photograph and separate outdoor seating.
- Cached ground textures and directional shadows as one Phaser texture. Buildings, trees, furnishings, and the player are drawn by ground-contact depth. Authored collision footprints follow bases and doorway steps.
- Replaced the embedded game layout with a full-viewport campus, compact navigation, and contextual entrance controls for E, Enter, and touch. Tab-scoped position restores on return. Home's Start action resets to the main entrance.

## Verified locally

- Desktop Chrome and touch emulation passed all four entrances, portfolio routes, and return-position checks. Mouse, keyboard, and touch movement passed. Canvas resize passed at desktop, narrow phone, and landscape sizes.
- All 25 ordered routes between the spawn and entrances were collision-free. Building bases, outdoor seating, water, and world boundaries blocked correctly. Walkable grass and the Library perimeter stayed reachable.
- All 25 runtime assets loaded successfully. Visual checks covered all four building approaches, transparent edges, ground layers, and the entrance overlay.
- In a 150-frame Chrome route sample, the median frame interval was 16.7 ms on desktop and in phone emulation, consistent with Phase 1. Grouping shadow draws fixed an initial loading slowdown. Campus art transfers about 200 KiB. The local readiness sample measured 192 ms on desktop and 185 ms in phone emulation.
- Physical phone and other browser checks remain pending.

## Asset limitations and remaining work

- The five available source files are preserved. The chat illustration informed the layout. A standalone `campus-map.png` is still missing.
- Some landscaping remains painted into the traced facades. The Library and other buildings are approximations of the real campus. The [artwork guide](assets/images/campus/README.md) records the crops, anchors, and Building C generation prompt for future refinement.

## Personalized character · Phase 3

- Replaced the temporary artwork with sixteen transparent poses extracted from the reference. The portrait is preserved separately for a later Home update.
- Integrated four directional idle poses and four 7 FPS walking loops. The render scale and foot anchor align the character to the existing collision and depth coordinates.
- Traced footwear edges where the source shadows touched the shoes. Directional idle poses reuse the closest standing frames in the supplied walking rows.
- Local Chrome checks passed for all four walking loops and idle poses, transparent frame edges, mouse and keyboard movement, camera tracking, all four entrances, and restoration of position and facing. The 25 ordered entrance-route checks passed.
- Verified front and back depth order at an oak and the Library. Keyboard movement stopped at the Building C steps with the existing collision radius.
- Mobile touch emulation passed tap-to-move, contextual entrance, return restoration, and landscape resizing. The game loaded from a repository subdirectory without console or asset errors. Physical phones and other browser engines remain untested.
