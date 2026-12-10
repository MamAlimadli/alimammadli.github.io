# Development guide

## GitHub Pages hosting

For branch-based hosting, use **Settings → Pages**, select **Deploy from a branch**, and choose `main` and **/(root)**, where `index.html` lives. Once publishing succeeds, use the URL shown in Pages settings and check it in a signed-out browser. The site uses relative paths and also works under a repository subdirectory. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Campus ambience and rendering

The campus loads four audio samples on request and remembers the volume. Browser tab visibility and navigation stop the soundscape. [Sample sources](../assets/audio/README.md)

The fountain and pool have small pixel-art water effects. The flag, selected canopies, and entrance markers animate while visible. The ground and shadow layers remain cached. Reduced-motion preferences keep the ambient visuals still.

## Site and campus configuration

- Set the display name, initials, contact links, and repository URL in `assets/js/ui/site-config.js`. GitHub, LinkedIn, Instagram, and email links use `{ label, href }`. Update the corresponding fallback links in `contact.html` for visitors browsing without JavaScript. The HTML also holds the personal writeups and photo paths.
- Set the campus dimensions, spawn, walkable areas, building anchors, door coordinates, and entrance radii in `assets/js/campus/world/map.js`. Coordinates are world pixels measured from the top-left. Rectangles use top-left `x/y` and `width/height`, ellipses use center `x/y` and `rx/ry`, and polygon obstacles use ordered `[x, y]` points around the ground footprint.
- Place trees and other props in `assets/js/campus/world/campus-layout.js`. Keep visual scale and collision-base dimensions independent. The asset paths, source crops, dimensions, and anchors are documented in [the campus artwork guide](../assets/images/campus/README.md).
- `campus-art.js` draws the base terrain, pavement, landscaping beds, road, and shadows into one cached Phaser texture. Buildings and props are separate images. Their ground anchors set depth so the character can pass behind or in front of the artwork. The Home preview uses a browser capture of the running game at `assets/images/campus/preview.webp`.
- `terrain.js` checks world bounds and player clearance. If a path is too narrow for the grid, adjust the walkable bounds or lower `gridSize` in `map.js`. `pathfinder.js` uses the grid to find and shorten routes. The player controller in `player.js` handles movement independently of the character artwork.

The welcome guide opens on the first campus visit in a browser tab session. It pauses the current route until the guide closes. **Start Exploring** on Home starts at the main entrance. The campus preview and campus navigation links resume the saved position.

## Character artwork

- The player and NPC sources and the unused pixel-art portrait are in `_references/characters/`. The playable sprite sheet is `assets/images/characters/player/character-sprites.png`. The NPC atlas is `assets/images/characters/npcs/npc-sprites.png`. Home uses the supplied personal photograph from `assets/images/profile/`.
- The runtime sheet uses 64 × 112 pixel cells. Rows run down, right, up, and left. Each cell shares the same ground anchor at `(32, 108)`. The sprite renderer in `assets/js/campus/player/player-art.js` plays each walking row at 7 FPS and uses the closest standing pose for each idle direction.
- Color masking removed the paper background. Traced masks separated the shoes from the painted shadows. The reference supplies walking poses, so some idle stances keep a slight stride. The campus renders a separate ground shadow.
- In `assets/js/campus/world/map.js`, `playerConfig.width` and `height` control visual size. `radius` controls collision clearance.

## Portfolio styles

- `assets/css/site.css` contains the shared dark palette, typography, buttons, cards, responsive navigation, and form-field styles. The campus page loads its own stylesheet.
- Home loads `assets/css/home.css` after the shared stylesheet for its burgundy and navy theme. The campus preview uses the player sheet’s right-facing row for a short animation. Reduced-motion preferences disable the preview animation and homepage entrance effects.

## Portfolio pages and galleries

- Home uses the transparent photo in `assets/images/profile/`. About Me includes the education timeline, skills, languages, achievements, and volunteering. The interests page uses a responsive bento layout with images from `assets/images/interests/`.
- [Projects](../projects.html) contains the three Team 42 writeups for SITE 1101. Open any project photo for the lightbox. Left and Right switch photos, and Escape closes the lightbox and restores focus. The optimized project photos are in `assets/images/projects/`.

## Lab behavior

- The Logic Gate Lab updates the circuit, output LED, expression, and selected truth-table row together.
- Mini BUG Arena has two levels. Use **Undo** or **Clear** to edit the sequence and **Reset** to restart.
- The Robot Navigation Lab follows a rectangular route. Use **Start** or **Pause**, adjust the speed, and watch the lap and motor readouts. It pauses while the track is out of view.

[Phase 6 verification results](../PROGRESS.md#personal-portfolio-and-project-labs--phase-6) cover the portfolio pages, labs, and campus regression checks.
