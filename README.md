# ADA University Interactive Portfolio

This is my Project 4 of SITE 1101 Course, here I created a 2D interactive gamified portfolio website. In this game I gave info about my previous projects, introducing them as buildings of ADA Campus. There are 4 buildings - A, L, B, and C in each of them information about myself such as Projects, About me, Personal info, and contact. I used HTML5, CSS3, and JavaScript, VS code, OpenAI Codex, and Git. I created NPCs on my map, one of them is our teacher Ismail Shahaliyev. In addition, I added environmental sounds, such as birds singing,footsteps, and water audio of fountain.\
Progress - Firstly I created my GitHub repository and set up the project in VS Code. Then, I made homepage for portfolio website. After that, designed site with HTML and CSS and added navigation menu to connect different pages. Then, created About me, Projects, Contact and Personal interest, and Contact information. I designed a pixel-art version of the ADA University campus and developed 2D campus game using JavaScript. I connected the campus buildings to different portfolio pages : Library, Building A, B, and C. I added a Start Button to enter campus. I used Git and Github to record my progress. At the end, I uptade the README.file.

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

The site uses HTML, CSS, browser-native JavaScript modules, and Web Audio, with no build step. The campus uses Phaser 3.90.0, served locally with its [MIT license](assets/vendor/phaser-LICENSE.txt).

## Repository structure

```text
index.html, about.html, projects.html, contact.html, interests.html, campus.html
favicon.ico
assets/
  css/                   Shared site, homepage, campus, portfolio, and lab styles
  js/
    ui/                  Site navigation and configuration, Home preview, project gallery
    campus/              Game entry point, scene, and position restoration
      world/             Map, art, scenery, collision, and pathfinding
      player/            Player movement and animation
      npcs/              NPC routes, movement, animation, and guard dialogue
      audio/             Soundscape and sound controls
    projects/            Logic Gate, Mini BUG Arena, and Robot Navigation labs
  images/
    profile/             Transparent homepage portrait
    home/                Homepage library photograph
    campus/              Buildings, terrain, scenery, and campus preview
    characters/         Player and NPC runtime sprite sheets
    projects/           Photographs grouped by assignment
    interests/          Personal Interests images
  audio/                 Ambient samples and footsteps
  fonts/                 Local Inter and Playfair Display files and licenses
  vendor/                Phaser and its license
_references/             Artwork sources and unused character portrait
README.md, PROGRESS.md, .gitignore
```

## GitHub Pages

For branch-based hosting, use **Settings → Pages**, select **Deploy from a branch**, and choose `main` and **/(root)**, where `index.html` lives. Once publishing succeeds, use the URL shown in Pages settings and check it in a signed-out browser. The site uses relative paths and also works under a repository subdirectory. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Play

The campus guide opens on the first visit in a browser tab session. Select **Let's Explore** to take control. Use **Help** to reopen the guide and campus directory. The close button and **Escape** dismiss it. Opening the guide pauses player movement, and any route already in progress resumes when the guide closes.

Click or tap a path to walk. Select a door or its ground marker to go to the entrance. The Portfolio menu has direct page links and **Walk** buttons. The arrow keys and WASD move the player when the play area is active.

At a doorway, use the contextual **Enter** button or press **E** or **Enter**. **Back to campus** restores the position saved in the current browser tab. **Start Exploring** from Home begins at the main entrance. The campus preview and campus navigation links resume the saved position. Approach the security guard near the main gate and press **E** or tap **Talk**. Repeat the action or walk away to close the greeting.

## Campus ambience

Open **Sound off** in the lower-right corner and choose **Enable sound**. The same panel contains **Mute sound** and the master-volume slider. The campus loads its four audio samples on request and remembers the volume. Browser tab visibility and navigation stop the soundscape. [Sample sources](assets/audio/README.md)

The fountain and pool have small pixel-art water effects. The flag, selected canopies, and entrance markers animate while visible. The ground and shadow layers remain cached. Reduced-motion preferences keep the ambient visuals still.

## Customize

- Set the display name, initials, contact links, and repository URL in `assets/js/ui/site-config.js`. GitHub, LinkedIn, Instagram, and email links use `{ label, href }`. Update the corresponding fallback links in `contact.html` for visitors browsing without JavaScript. The HTML also holds the personal writeups and photo paths.
- Set the campus dimensions, spawn, walkable areas, building anchors, door coordinates, and entrance radii in `assets/js/campus/world/map.js`. Coordinates are world pixels measured from the top-left. Rectangles use top-left `x/y` and `width/height`, ellipses use center `x/y` and `rx/ry`, and polygon obstacles use ordered `[x, y]` points around the ground footprint.
- Place trees and other props in `assets/js/campus/world/campus-layout.js`. Keep visual scale and collision-base dimensions independent. The asset paths, source crops, dimensions, and anchors are documented in [the campus artwork guide](assets/images/campus/README.md).
- `campus-art.js` draws the base terrain, pavement, landscaping beds, road, and shadows into one cached Phaser texture. Buildings and props are separate images. Their ground anchors set depth so the character can pass behind or in front of the artwork. The Home preview uses a browser capture of the running game at `assets/images/campus/preview.webp`.
- `terrain.js` checks world bounds and player clearance. If a path is too narrow for the grid, adjust the walkable bounds or lower `gridSize` in `map.js`. `pathfinder.js` uses the grid to find and shorten routes. The player controller in `player.js` handles movement independently of the character artwork.

## Character artwork

- The player and NPC sources and the unused pixel-art portrait are in `_references/characters/`. The playable sprite sheet is `assets/images/characters/player/character-sprites.png`. The NPC atlas is `assets/images/characters/npcs/npc-sprites.png`. Home uses the supplied personal photograph from `assets/images/profile/`.
- The runtime sheet uses 64 × 112 pixel cells. Rows run down, right, up, and left. Each cell shares the same ground anchor at `(32, 108)`. The sprite renderer in `assets/js/campus/player/player-art.js` plays each walking row at 7 FPS and uses the closest standing pose for each idle direction.
- Color masking removed the paper background. Traced masks separated the shoes from the painted shadows. The reference supplies walking poses, so some idle stances keep a slight stride. The campus renders a separate ground shadow.
- In `assets/js/campus/world/map.js`, `playerConfig.width` and `height` control visual size. `radius` controls collision clearance.

## Portfolio interface

- `assets/css/site.css` contains the shared dark palette, typography, buttons, cards, responsive navigation, and form-field styles. The campus page loads its own stylesheet.
- Home loads `assets/css/home.css` after the shared stylesheet for its burgundy and navy theme. The campus preview uses the player sheet’s right-facing row for a short animation. Reduced-motion preferences disable the preview animation and homepage entrance effects.

## Phase 6 portfolio and labs

- Home uses the transparent photo in `assets/images/profile/`. About Me includes the education timeline, skills, languages, achievements, and volunteering. The interests page uses a responsive bento layout with images from `assets/images/interests/`.
- [Projects](projects.html) contains the three Team 42 writeups for SITE 1101. Open any project photo for the lightbox. Left and Right switch photos, and Escape closes the lightbox and restores focus. The optimized project photos are in `assets/images/projects/`.
- [Logic Gate Lab](projects.html#logic-lab) lets visitors select a gate and toggle its inputs. The circuit, output LED, expression, and selected truth-table row update together.
- [Mini BUG Arena](projects.html#bug-lab) runs a sequence of direction blocks in either of two original levels. Use Undo or Clear to edit the sequence and Reset to restart.
- [Robot Navigation Lab](projects.html#robot-lab) follows a rectangular route. Start or pause the simulation, adjust speed, and watch the lap and motor readouts. It pauses while the track is out of view.

[Phase 6 verification results](PROGRESS.md#personal-portfolio-and-project-labs--phase-6) cover the portfolio pages, labs, and campus regression checks.

## Asset credits

- The homepage uses the ADA University Library photograph under CC BY 3.0. The repository includes the OFL licenses for Inter and Playfair Display. [Library photograph](https://commons.wikimedia.org/wiki/File:ADA_University_Library_building.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) · [Photo credits and permissions](assets/images/phase-6.md)
- The campus source artwork is kept in `_references/`. The playable site loads the optimized assets under `assets/images/`. [Campus artwork guide](assets/images/campus/README.md)
- The Project 1 team photo still requires its own approval.

## SITE 1101 submission

1. Submit the public GitHub Pages URL. [Live portfolio](https://mamalimadli.github.io/)
2. Submit the public repository URL. [Portfolio repository](https://github.com/MamAlimadli/mamalimadli.github.io)
3. Submit a separate Markdown export containing the original AI conversation from the entire development process, including requests and responses. Keep the export outside the public repository.
