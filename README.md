# ADA University Interactive Portfolio

A static portfolio with a full-screen Phaser 3 campus. Visitors can walk to the four buildings or use the Portfolio menu to open pages directly.

| Campus building | Portfolio page |
| --- | --- |
| Library | About Me |
| Building A | Projects |
| Building B | Contact |
| Building C | Personal Interests |

## Run locally

Start a static server from the repository root and open [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

The project uses browser-native ES modules and has no build step. [Phaser 3.90.0](https://www.phaser.io/download/release/v3.90.0) is pinned and served from `assets/vendor/` with its MIT license. For GitHub Pages, select the repository root on your publishing branch as the source. Page and asset URLs are relative so the site works under a repository subdirectory.

## Play

Click or tap a path to walk. Select a door or its ground marker to go to the entrance. The Portfolio menu has direct page links and **Walk** buttons. The arrow keys and WASD move the player when the play area is active.

At a doorway, use the contextual **Enter** button or press **E** or **Enter**. **Back to campus** restores the position saved in the current browser tab. **Start Exploring** from Home begins at the main entrance. The campus preview and navigation links resume the saved position.

## Campus ambience

Open **Sound off** in the lower-right corner and choose **Enable sound**. The same panel contains **Mute sound** and the master-volume slider. The campus loads its four audio samples on request and remembers the volume. Browser tab visibility and navigation stop the soundscape. [Sample sources](assets/audio/README.md)

The fountain and pool have small pixel-art water effects. The flag, selected canopies, and entrance markers animate while visible. The ground and shadow layers remain cached. Reduced-motion preferences keep the ambient visuals still.

## Customize

- Set the display name, initials, contact links, and repository URL in `assets/js/site-config.js`. Approved contact links use `{ label, href }`. Instagram and email remain `null` until publication is approved. The HTML holds the personal writeups, photo paths, fallback navigation, and the public GitHub link.
- Set the campus dimensions, spawn, walkable areas, building anchors, door coordinates, and entrance radii in `assets/js/game/map.js`. Coordinates are world pixels measured from the top-left. Rectangles use top-left `x/y` and `width/height`, ellipses use center `x/y` and `rx/ry`, and polygon obstacles use ordered `[x, y]` points around the ground footprint.
- Place trees and other props in `assets/js/game/campus-layout.js`. Keep visual scale and collision-base dimensions independent. The asset paths, source crops, dimensions, and anchors are documented in [the campus artwork guide](assets/images/campus/README.md).
- `campus-art.js` draws the base terrain, pavement, landscaping beds, road, and shadows into one cached Phaser texture. Buildings and props are separate images. Their ground anchors set depth so the character can pass behind or in front of the artwork. The Home preview uses a browser capture of the running game at `assets/images/campus/preview.webp`.
- `terrain.js` checks world bounds and player clearance. If a path is too narrow for the grid, adjust the walkable bounds or lower `gridSize` in `map.js`. `pathfinder.js` uses the grid to find and shorten routes. The player controller in `player.js` handles movement independently of the character artwork.

## Character artwork

- `assets/images/character/character-reference.png` is the original source. `character-sprites.png` contains only the sixteen extracted gameplay poses. `character-portrait.png` is a separate transparent pixel-art crop at 596 × 717. Home uses the prepared project copy of the supplied personal photograph.
- The runtime sheet uses 64 × 112 pixel cells. Rows run down, right, up, and left. Each cell shares the same ground anchor at `(32, 108)`. The sprite renderer in `assets/js/game/player-art.js` plays each walking row at 7 FPS and uses the closest standing pose for each idle direction.
- Color masking removed the paper background. Traced masks separated the shoes from the painted shadows. The reference supplies walking poses, so some idle stances keep a slight stride. The campus renders a separate ground shadow.
- In `assets/js/game/map.js`, `playerConfig.width` and `height` control visual size. `radius` controls collision clearance.

## Portfolio interface

- `assets/css/site.css` contains the shared dark palette, typography, buttons, cards, responsive navigation, and form-field styles. The campus page loads its own stylesheet.
- Home uses the existing right-facing sprite row for a short CSS animation. Reduced-motion preferences disable the sprite loop, glow, reveals, and hover motion.

## Phase 6 portfolio and labs

- Home uses the transparent photo in `assets/images/profile/`. About Me includes the education timeline, skills, languages, achievements, and volunteering. The interests page uses a responsive bento layout with photos from `assets/images/interests/` and original icons.
- [Projects](projects.html) contains the three Team 42 writeups for SITE 1101. Open any project photo for the lightbox. Left and Right switch photos, and Escape closes the lightbox and restores focus. The optimized project photos are in `assets/images/projects/`.
- [Logic Gate Lab](projects.html#logic-lab) lets visitors select a gate and toggle its inputs. The circuit, output LED, expression, and selected truth-table row update together.
- [Mini BUG Arena](projects.html#bug-lab) runs a sequence of direction blocks in either of two original levels. Use Undo or Clear to edit the sequence and Reset to restart.
- [Robot Navigation Lab](projects.html#robot-lab) follows a rectangular route. Start or pause the simulation, adjust speed, and watch the lap and motor readouts. It pauses while the track is out of view.

[Phase 6 verification results](PROGRESS.md#personal-portfolio-and-project-labs--phase-6) cover the portfolio pages, labs, and campus regression checks.

## Before Phase 7

Review the anonymized site photographs and the withheld images in the [asset record](assets/images/phase-6.md). Approve any additional photographs, attribution, and contact details before enabling them. Project videos can be added when their real URLs are supplied. Confirm the public repository and GitHub Pages path during release verification.
