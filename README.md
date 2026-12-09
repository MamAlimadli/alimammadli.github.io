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

At a doorway, use the contextual **Enter** button or press **E** or **Enter**. **Back to campus** restores the position saved in the current browser tab. **Start exploring** from Home begins at the main entrance.

## Customize

- Set the name, photo path, introduction, and GitHub link in `assets/js/site-config.js`. A local photo path is relative to Home. Update personal content in the four portfolio pages.
- Set the campus dimensions, spawn, walkable areas, building anchors, door coordinates, and entrance radii in `assets/js/game/map.js`. Coordinates are world pixels measured from the top-left. Rectangles use top-left `x/y` and `width/height`, ellipses use center `x/y` and `rx/ry`, and polygon obstacles use ordered `[x, y]` points around the ground footprint.
- Place trees and other props in `assets/js/game/campus-layout.js`. Keep visual scale and collision-base dimensions independent. The asset paths, source crops, dimensions, and anchors are documented in [the campus artwork guide](assets/images/campus/README.md).
- `campus-art.js` draws the base terrain, pavement, landscaping beds, road, and shadows into one cached Phaser texture. Buildings and props are separate images. Their ground anchors set depth so the character can pass behind or in front of the artwork. The Home preview uses the same asset layout.
- `terrain.js` checks world bounds and player clearance. If a path is too narrow for the grid, adjust the walkable bounds or lower `gridSize` in `map.js`. `pathfinder.js` uses the grid to find and shorten routes. The player controller in `player.js` handles movement independently of the character artwork.

## Character artwork

- `assets/images/character/character-reference.png` is the original source. `character-sprites.png` contains only the sixteen extracted gameplay poses. `character-portrait.png` is a separate transparent crop at 596 × 717 for later use.
- The runtime sheet uses 64 × 112 pixel cells. Rows run down, right, up, and left. Each cell shares the same ground anchor at `(32, 108)`. The sprite renderer in `assets/js/game/player-art.js` plays each walking row at 7 FPS and uses the closest standing pose for each idle direction.
- Color masking removed the paper background. Traced masks separated the shoes from the painted shadows. The reference supplies walking poses, so some idle stances keep a slight stride. The campus renders a separate ground shadow.
- In `assets/js/game/map.js`, `playerConfig.width` and `height` control visual size. `radius` controls collision clearance.
