const waypoints = {
  student1: [
    [756, 308], [836, 306], [930, 325], [904, 488], [1032, 520],
    [1100, 582], [1178, 589], [1100, 608], [1032, 520], [904, 507], [824, 328],
  ],
  student2: [
    [351, 560], [384, 609], [395, 749], [550, 752], [738, 754], [809, 752],
    [818, 722], [806, 771], [706, 769], [528, 771], [416, 766], [409, 618],
  ],
  professor: [
    [794, 313], [890, 300], [973, 334], [953, 410], [908, 463],
    [923, 539], [866, 527], [816, 437], [835, 382],
  ],
  headphones1: [
    [810, 620], [830, 613], [910, 613], [947, 666], [945, 745],
    [900, 756], [818, 749], [801, 714],
  ],
  headphones2: [
    [743, 655], [744, 729], [666, 749], [474, 768], [360, 750],
    [348, 690], [356, 605], [351, 570],
  ],
};

export function prepareNpcRoute(key, findPath) {
  const points = waypoints[key].map(([x, y]) => ({ x, y }));
  return points.map((start, index) => {
    const end = points[(index + 1) % points.length];
    const route = findPath(start, end);
    if (!route) throw new Error(`NPC route ${key} has an unreachable waypoint`);
    return [start, ...route];
  });
}
