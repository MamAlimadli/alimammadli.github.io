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

- Set the initials, name, introduction, biography, approved photo path, email, social links, and repository URL in `assets/js/site-config.js`. Photo paths are relative to Home. Social links use `{ label, url }` entries. The HTML supplies fallback copy and navigation for browsers with scripts disabled. Mirror any final public copy in the corresponding HTML if it should also appear without scripts.
- Set the campus dimensions, spawn, walkable areas, building anchors, door coordinates, and entrance radii in `assets/js/game/map.js`. Coordinates are world pixels measured from the top-left. Rectangles use top-left `x/y` and `width/height`, ellipses use center `x/y` and `rx/ry`, and polygon obstacles use ordered `[x, y]` points around the ground footprint.
- Place trees and other props in `assets/js/game/campus-layout.js`. Keep visual scale and collision-base dimensions independent. The asset paths, source crops, dimensions, and anchors are documented in [the campus artwork guide](assets/images/campus/README.md).
- `campus-art.js` draws the base terrain, pavement, landscaping beds, road, and shadows into one cached Phaser texture. Buildings and props are separate images. Their ground anchors set depth so the character can pass behind or in front of the artwork. The Home preview uses a browser capture of the running game at `assets/images/campus/preview.webp`.
- `terrain.js` checks world bounds and player clearance. If a path is too narrow for the grid, adjust the walkable bounds or lower `gridSize` in `map.js`. `pathfinder.js` uses the grid to find and shorten routes. The player controller in `player.js` handles movement independently of the character artwork.

## Character artwork

- `assets/images/character/character-reference.png` is the original source. `character-sprites.png` contains only the sixteen extracted gameplay poses. `character-portrait.png` is a separate transparent crop at 596 × 717 used as the temporary Home portrait.
- The runtime sheet uses 64 × 112 pixel cells. Rows run down, right, up, and left. Each cell shares the same ground anchor at `(32, 108)`. The sprite renderer in `assets/js/game/player-art.js` plays each walking row at 7 FPS and uses the closest standing pose for each idle direction.
- Color masking removed the paper background. Traced masks separated the shoes from the painted shadows. The reference supplies walking poses, so some idle stances keep a slight stride. The campus renders a separate ground shadow.
- In `assets/js/game/map.js`, `playerConfig.width` and `height` control visual size. `radius` controls collision clearance.

## Portfolio interface

- `assets/css/site.css` contains the shared dark palette, typography, buttons, cards, responsive navigation, and form-field styles. The campus page loads its own stylesheet.
- Home uses the existing right-facing sprite row for a short CSS animation. Reduced-motion preferences disable the sprite loop, glow, reveals, and hover motion.
