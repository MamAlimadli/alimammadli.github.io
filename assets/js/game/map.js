// Coordinates use world pixels measured from the top-left corner.
export const campusMap = {
  width: 1440,
  height: 1008,
  gridSize: 16,
  background: null,
  spawn: { x: 864, y: 906 },
  walkable: [
    { x: 776, y: 751, width: 190, height: 186 },
    { x: 772, y: 273, width: 204, height: 536 },
    { x: 566, y: 274, width: 434, height: 108 },
    { x: 936, y: 510, width: 377, height: 125 },
    { x: 934, y: 615, width: 88, height: 174 },
    { x: 950, y: 723, width: 341, height: 66 },
    { x: 1230, y: 606, width: 61, height: 150 },
    { x: 150, y: 490, width: 276, height: 88 },
    { x: 326, y: 524, width: 96, height: 198 },
    { x: 326, y: 651, width: 490, height: 89 },
    { x: 214, y: 694, width: 147, height: 72 },
    { x: 176, y: 554, width: 76, height: 196 },
    { x: 112, y: 638, width: 119, height: 73 },
  ],
  obstacles: [
    // Buildings, including the circular atrium of Building B.
    { x: 530, y: 106, width: 348, height: 167 },
    { x: 102, y: 261, width: 296, height: 239 },
    { x: 346, y: 333, width: 129, height: 147 },
    { x: 421, y: 411, rx: 75, ry: 92 },
    { x: 416, y: 436, width: 330, height: 218 },
    { x: 996, y: 260, width: 180, height: 249 },
    { x: 1166, y: 326, width: 193, height: 183 },
    // A planted island and the reflecting pool.
    { x: 872, y: 675, rx: 45, ry: 45 },
    { x: 1040, y: 659, width: 171, height: 48 },
  ],
  buildings: [
    { id: 'library', code: 'L', name: 'Library', page: 'About Me', href: './about.html', entrance: { x: 704, y: 308 }, radius: 26 },
    { id: 'a', code: 'A', name: 'Building A', page: 'Projects', href: './projects.html', entrance: { x: 1102, y: 549 }, radius: 26 },
    { id: 'b', code: 'B', name: 'Building B', page: 'Contact', href: './contact.html', entrance: { x: 273, y: 537 }, radius: 26 },
    { id: 'c', code: 'C', name: 'Building C', page: 'Personal Interests', href: './interests.html', entrance: { x: 595, y: 687 }, radius: 26 },
  ],
};

export const playerConfig = {
  speed: 218,
  radius: 9,
  width: 28,
  height: 42,
  animationRate: 8,
};

export const cameraConfig = {
  minZoom: 0.85,
  maxZoom: 1.12,
  followSmoothing: 0.12,
};
