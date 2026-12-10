# ADA University Interactive Portfolio

This is my Project 4 of SITE 1101 Course, here I created a 2D interactive gamified portfolio website. In this game I gave info about my previous projects, introducing them as buildings of ADA Campus. There are 4 buildings - A, L, B, and C in each of them information about myself such as Projects, About me, Personal info, and contact. I used HTML5, CSS3, and JavaScript, VS code, OpenAI Codex, and Git. I created NPCs on my map, one of them is our teacher Ismail Shahaliyev. In addition, I added environmental sounds, such as birds singing,footsteps, and water audio of fountain.\
Progress - Firstly I created my GitHub repository and set up the project in VS Code. Then, I made homepage for portfolio website. After that, designed site with HTML and CSS and added navigation menu to connect different pages. Then, created About me, Projects, Contact and Personal interest, and Contact information. I designed a pixel-art version of the ADA University campus and developed 2D campus game using JavaScript. I connected the campus buildings to different portfolio pages : Library, Building A, B, and C. I added a Start Button to enter campus. I used Git and Github to record my progress. At the end, I uptade the README.file.

## Live website and GitHub repository

[Live portfolio](https://mamalimadli.github.io/) · [GitHub repository](https://github.com/MamAlimadli/mamalimadli.github.io)

## Campus buildings and portfolio pages

| Campus building | Portfolio page |
| --- | --- |
| Library | About Me |
| Building A | Projects |
| Building B | Contact |
| Building C | Personal Interests |

## Technologies used

- HTML5, CSS3, and browser-native JavaScript modules for the static site
- Phaser 3.90.0 for the 2D campus game and Web Audio for sound
- VS Code and OpenAI Codex for development, and Git and GitHub for version control and hosting

## Game controls

| Action | Control |
| --- | --- |
| Start | Select **Start Exploring** on Home and **Let's Explore** in the campus guide. |
| Move | Click or tap a walkable path, or use the arrow keys or **WASD**. |
| Visit a building | Select its door or ground marker, or use **Portfolio → Walk**. At the entrance, press **E** or **Enter**, or select the **Enter** button. |
| Talk to security | Press **E** or tap **Talk** near the guard. Repeat the action or walk away to close the greeting. |
| Get help | Select **Help** to pause walking and reopen the guide. Use the close button or **Escape** to dismiss it. |
| Return to campus | Use **Back to campus** to resume your position in the current tab. |
| Sound | Open **Sound off** and select **Enable sound**. Use the same menu to mute sound or adjust the volume. |

The **Portfolio** menu also opens pages directly.

## Academic projects and interactive labs

| Project | Interactive lab |
| --- | --- |
| [Project 1 · Logic Gates](https://mamalimadli.github.io/projects.html#project-1) | [Logic Gate Lab](https://mamalimadli.github.io/projects.html#logic-lab). Toggle inputs to see the circuit output and truth table. |
| [Project 2 · Hour of Code](https://mamalimadli.github.io/projects.html#project-2) | [Mini BUG Arena](https://mamalimadli.github.io/projects.html#bug-lab). Build and run a sequence of directions. |
| [Project 3 · Robotics](https://mamalimadli.github.io/projects.html#project-3) | [Robot Navigation Lab](https://mamalimadli.github.io/projects.html#robot-lab). Drive the robot, adjust its speed, and track laps. |

Select a project photo to open the lightbox. Use the left and right arrow keys to browse and **Escape** to close it.

## Run locally

Run this command from the repository root, then open [localhost:8000](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

The site runs without a build step.

## Repository structure

```text
*.html           Site pages and campus entry point
favicon.ico      Site icon
assets/
  css/           Shared and page-specific styles
  js/
    campus/      World, player, NPCs, and audio
    projects/    Interactive labs
    ui/          Navigation, campus help, preview, and galleries
  images/        Portraits, campus artwork, sprites, and photographs
  audio/         Campus sound samples
  fonts/         Local fonts and licenses
  vendor/        Phaser and its license
_references/     Source artwork
docs/            Development and hosting notes
PROGRESS.md      Development and testing history
```

[Development guide](docs/DEVELOPMENT.md) · [Progress log](PROGRESS.md)

## Asset credits

- ADA University Library photograph. [Original photo](https://commons.wikimedia.org/wiki/File:ADA_University_Library_building.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- Inter, Playfair Display, and Phaser 3.90.0. [Inter OFL](assets/fonts/home/Inter-OFL.txt) · [Playfair Display OFL](assets/fonts/home/Playfair-Display-OFL.txt) · [Phaser MIT license](assets/vendor/phaser-LICENSE.txt)
- Campus artwork and environmental sound sources. [Campus artwork guide](assets/images/campus/README.md) · [Audio credits](assets/audio/README.md)
- Project and interest photo credits and publication permissions. The Project 1 team photo still requires its own approval. [Photo credits and permissions](assets/images/phase-6.md)

## SITE 1101 submission

1. Submit the public GitHub Pages URL. [Live portfolio](https://mamalimadli.github.io/)
2. Submit the public repository URL. [GitHub repository](https://github.com/MamAlimadli/mamalimadli.github.io)
3. Submit the complete AI conversation as a separate Markdown export, including the original requests and responses. Keep the export outside the public repository.
