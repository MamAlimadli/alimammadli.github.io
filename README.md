# ADA University Interactive Portfolio

Phase 1 is a static portfolio and a Phaser 3 campus exploration game. The four portfolio sections can be opened directly or reached through the campus.

| Campus building | Portfolio page |
| --- | --- |
| Library | About Me |
| Building A | Projects |
| Building B | Contact |
| Building C | Personal Interests |

## Run locally

From the repository root, start a static server and open [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

The project uses browser-native ES modules and has no build step. [Phaser 3.90.0](https://www.phaser.io/download/release/v3.90.0) is pinned and served from `assets/vendor/` with its MIT license. For GitHub Pages, select the repository root on your publishing branch as the source. Page and asset URLs are relative so the site works under a repository subdirectory.

## Play

Click or tap a paved path to walk there. Select a map label or a building in the campus directory to walk to that entrance. Use the **Enter** link when it appears. You can also focus the play area, move with the arrow keys or WASD, and press Enter at a doorway.

## Customize

- Set the name, photo path, introductory text, and GitHub link in `assets/js/site-config.js`. A local photo path is relative to the Home page. Update the placeholder content in the four portfolio pages.
- Set world size, player spawn, walkable areas, obstacles, building entrances, and interaction radii in `assets/js/game/map.js`. Coordinates are world pixels measured right and down from the artwork’s top-left corner. Rectangles use top-left `x/y` plus `width/height`. Ellipses use center `x/y` plus `rx/ry`.
- To replace the temporary map art, add the image to the repo and set `campusMap.background` to a page-relative path such as `./assets/campus.webp`. Set `width/height` to the artwork’s dimensions, align the terrain and entrance data to the new artwork, and verify every entrance is reachable from the spawn. With no image set, Home and Campus use the temporary artwork in `campus-art.js`.
- Tune sprite dimensions, speed, collision radius, and animation rate in `playerConfig`. Replace `player-art.js` or its texture frames for the final character. Movement and idle facing are handled independently in `player.js`.
- `terrain.js` applies world bounds and player clearance. If a path becomes too narrow for the grid, adjust its walkable bounds or decrease `gridSize` in `map.js`. `pathfinder.js` builds the grid, runs A*, and shortens routes where straight segments are walkable. Camera zoom and following are configured separately from the map geometry.
