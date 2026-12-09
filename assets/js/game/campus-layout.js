// Positions are ground anchors in world pixels. Only a solid base blocks walking.
const propTypes = {
  oak: { base: [10, 7], shadow: [29, 13] },
  'pink-tree': { base: [9, 7], shadow: [29, 12] },
  pine: { base: [9, 7], shadow: [23, 11] },
  shrub: { base: [14, 8], shadow: [15, 7] },
  flowers: { base: [14, 8], shadow: [15, 7] },
  'gold-shrub': { base: [13, 8], shadow: [13, 7] },
  planter: { base: [21, 9], shadow: [22, 8] },
  bench: { base: [19, 8], shadow: [20, 6] },
  table: { base: [26, 15], shadow: [27, 11] },
  bin: { base: [7, 5], shadow: [7, 4] },
  lamp: { base: [5, 4], shadow: [8, 4] },
  sign: { base: [60, 10], shadow: [58, 10] },
  'building-c-sign': { base: [36, 6], shadow: [37, 6] },
  fountain: { base: [35, 13], shadow: [33, 10] },
  flag: { base: [5, 4], shadow: [8, 3], originX: 4 / 52 },
};

const trees = [
  ['pine', 26, 75, 1.14], ['oak', 99, 95, 1.12], ['oak', 175, 63, 1.02],
  ['pine', 242, 72, 1.23], ['oak', 300, 91, 1.11], ['pink-tree', 370, 84, 0.93],
  ['oak', 436, 105, 1.08], ['pine', 513, 71, 1.05], ['oak', 580, 75, 0.92],
  ['oak', 650, 54, 0.81], ['pine', 736, 81, 1.24], ['oak', 811, 75, 1.09],
  ['oak', 880, 71, 0.86], ['pine', 947, 84, 1.19], ['oak', 1039, 115, 1.22],
  ['pink-tree', 1123, 96, 1.08], ['pine', 1207, 108, 1.1], ['oak', 1272, 83, 0.98],
  ['oak', 1350, 91, 1.18], ['pine', 1420, 106, 1.12],
  ['oak', 29, 218, 1.17], ['pink-tree', 78, 232, 0.83], ['pine', 105, 158, 0.87],
  ['oak', 170, 208, 1.09], ['oak', 242, 170, 0.91], ['pine', 314, 213, 1.12],
  ['oak', 398, 189, 0.99], ['pink-tree', 468, 239, 0.82], ['oak', 415, 301, 0.92],
  ['pine', 41, 365, 1.06], ['oak', 26, 493, 1.08], ['oak', 58, 576, 0.95],
  ['pine', 36, 668, 1.1], ['oak', 85, 745, 1.08], ['pink-tree', 134, 806, 0.99],
  ['oak', 266, 696, 0.92], ['oak', 287, 770, 1.07], ['pine', 233, 848, 1.2],
  ['oak', 34, 885, 1.12], ['oak', 115, 905, 0.93], ['oak', 320, 916, 1.16],
  ['pink-tree', 424, 814, 0.92], ['oak', 488, 868, 1.1], ['pine', 537, 928, 0.95],
  ['oak', 603, 838, 1.13], ['oak', 683, 798, 0.85], ['oak', 710, 902, 0.87],
  ['pine', 1416, 227, 1.12], ['oak', 1384, 318, 0.97], ['oak', 1420, 407, 1.07],
  ['pink-tree', 1400, 503, 1.10], ['oak', 1404, 619, 0.94], ['pine', 1422, 701, 1.2],
  ['oak', 1369, 768, 1.12], ['pink-tree', 1265, 836, 1.03], ['oak', 1364, 880, 0.96],
  ['oak', 1415, 925, 1.14], ['oak', 1172, 889, 1.24], ['pine', 1090, 879, 0.94],
  ['oak', 1028, 915, 1.05], ['pink-tree', 1023, 230, 0.95], ['oak', 1138, 221, 0.95],
  ['pine', 1277, 242, 1.09], ['oak', 1332, 260, 0.96],
  ['oak', 573, 404, 0.86], ['pink-tree', 657, 444, 0.90], ['oak', 730, 445, 0.92],
];

const plantings = [
  ['shrub', 72, 530], ['flowers', 84, 602], ['gold-shrub', 123, 624], ['flowers', 153, 624],
  ['planter', 226, 577], ['planter', 383, 566], ['shrub', 276, 652], ['flowers', 296, 668],
  ['flowers', 352, 806, 1.2], ['shrub', 390, 804], ['gold-shrub', 393, 834], ['flowers', 460, 821],
  ['shrub', 478, 863], ['flowers', 563, 897], ['gold-shrub', 579, 869],
  ['flowers', 625, 866, 1.1], ['shrub', 718, 828], ['flowers', 719, 925], ['shrub', 744, 927],
  ['planter', 687, 480], ['planter', 754, 514], ['planter', 634, 688], ['planter', 746, 686],
  ['shrub', 527, 375], ['flowers', 551, 382], ['flowers', 737, 382], ['shrub', 771, 387],
  ['planter', 628, 336], ['planter', 771, 336], ['flowers', 948, 829], ['gold-shrub', 989, 847],
  ['planter', 1007, 682, 0.84], ['planter', 1272, 687, 0.84],
  ['flowers', 1080, 641, 1.05], ['flowers', 1131, 640], ['flowers', 1194, 638, 1.05],
  ['planter', 1051, 574], ['planter', 1268, 568], ['shrub', 1358, 564],
  ['shrub', 1049, 817], ['flowers', 1090, 818, 1.1], ['gold-shrub', 1173, 816],
  ['flowers', 1241, 813], ['flowers', 1311, 837], ['shrub', 1191, 926], ['flowers', 1292, 912],
];

const furniture = [
  ['sign', 650, 923, 1.16], ['flag', 974, 588],
  ['fountain', 875, 697],
  ['bench', 837, 713, 0.92], ['bench', 913, 713, 0.92],
  ['bench', 1101, 738, 0.94], ['bench', 1189, 738, 0.94],
  ['bench', 144, 553, 0.92], ['bench', 587, 362, 0.92], ['bench', 806, 354, 0.92],
  ['table', 718, 529], ['table', 684, 673], ['building-c-sign', 757, 642],
  ['bin', 754, 542], ['bin', 723, 675], ['bin', 1299, 568], ['bin', 206, 559],
  ['lamp', 752, 883], ['lamp', 980, 883], ['lamp', 777, 752], ['lamp', 971, 752],
  ['lamp', 771, 590], ['lamp', 998, 554], ['lamp', 763, 372], ['lamp', 980, 366],
  ['lamp', 232, 529], ['lamp', 391, 529], ['lamp', 683, 548], ['lamp', 655, 643],
  ['lamp', 1050, 549], ['lamp', 1250, 547], ['lamp', 1262, 750], ['lamp', 1055, 750],
];

export const campusProps = [...trees, ...plantings, ...furniture].map(([texture, x, y, scale = 1]) => {
  const { base, shadow, originX = 0.5 } = propTypes[texture];
  return {
    texture, x, y, scale, originX, shadow,
    footprint: { x, y: y - base[1] * scale * 0.5, rx: base[0] * scale, ry: base[1] * scale },
  };
});
