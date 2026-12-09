import { campusProps } from './campus-layout.js';

const paving = [
  { x: 752, y: 744, width: 228, height: 195 },
  { x: 770, y: 266, width: 241, height: 542 },
  { x: 492, y: 242, width: 519, height: 134 },
  { x: 483, y: 105, width: 62, height: 178 },
  { x: 496, y: 99, width: 486, height: 57 },
  { x: 947, y: 116, width: 59, height: 170 },
  { x: 940, y: 475, width: 406, height: 170 },
  { x: 1291, y: 389, width: 62, height: 163 },
  { x: 937, y: 610, width: 105, height: 184 },
  { x: 945, y: 713, width: 359, height: 81 },
  { x: 1230, y: 605, width: 74, height: 145 },
  { x: 90, y: 458, width: 355, height: 132 },
  { x: 331, y: 535, width: 102, height: 224 },
  { x: 314, y: 731, width: 526, height: 54 },
  { x: 634, y: 449, width: 187, height: 318 },
  { x: 589, y: 631, width: 218, height: 133 },
  { x: 178, y: 556, width: 75, height: 183 },
  { x: 178, y: 694, width: 189, height: 75 },
];

const buildings = [
  {
    id: 'library', name: 'Library', page: 'About Me', href: './about.html',
    entrance: { x: 697, y: 306 }, door: { x: 697, y: 238 }, radius: 32,
    sprite: { texture: 'library', x: 542, y: 284 },
    footprint: { points: [[546, 207], [660, 195], [927, 194], [935, 230], [871, 266], [772, 270], [772, 282], [649, 281], [649, 270], [548, 250]] },
  },
  {
    id: 'a', name: 'Building A', page: 'Projects', href: './projects.html',
    entrance: { x: 1155, y: 549 }, door: { x: 1155, y: 484 }, radius: 32,
    sprite: { texture: 'building-a', x: 923, y: 526 },
    footprint: { points: [[924, 446], [1056, 438], [1262, 421], [1340, 402], [1338, 451], [1288, 490], [1223, 513], [1217, 524], [1089, 523], [1088, 509], [993, 495], [924, 479]] },
  },
  {
    id: 'b', name: 'Building B', page: 'Contact', href: './contact.html',
    entrance: { x: 303, y: 530 }, door: { x: 303, y: 463 }, radius: 32,
    sprite: { texture: 'building-b', x: 67, y: 507 },
    footprint: { points: [[73, 428], [126, 416], [302, 413], [449, 397], [454, 427], [416, 458], [377, 477], [374, 500], [253, 505], [242, 491], [185, 500], [145, 494], [107, 478], [74, 458]] },
  },
  {
    id: 'c', name: 'Building C', page: 'Personal Interests', href: './interests.html',
    entrance: { x: 704, y: 604 }, radius: 32,
    door: { x: 625, y: 584, bounds: { left: 601, top: 548, right: 650, bottom: 606 } },
    sprite: { texture: 'building-c', x: 448, y: 699 },
    footprint: {
      points: [
        [554, 502], [675, 502], [646, 549], [668, 562], [682, 586],
        [641, 634], [603, 635], [547, 698], [449, 698],
      ],
    },
  },
];

const fountainGarden = { x: 875, y: 680, rx: 42, ry: 38 };
const pool = { x: 1052, y: 657, width: 172, height: 47 };

export const campusMap = {
  width: 1440,
  height: 1008,
  gridSize: 16,
  spawn: { x: 864, y: 906 },
  buildings,
  props: campusProps,
  paving,
  fountainGarden,
  pool,
  walkable: [
    ...paving,
    // Grass on either side of the approach and the southern plaza is explorable.
    { x: 441, y: 746, width: 333, height: 180 },
    { x: 949, y: 787, width: 373, height: 139 },
  ],
  obstacles: [
    ...buildings.map(building => building.footprint),
    ...campusProps.map(prop => prop.footprint),
    fountainGarden,
    pool,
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
  minZoom: 0.82,
  maxZoom: 1.66,
  followSmoothing: 0.12,
};
