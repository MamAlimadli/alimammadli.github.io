// Temporary artwork. Terrain and entrance coordinates live in map.js.
const palette = {
  grass: '#80945b',
  grassLight: '#91a566',
  paving: '#e4c8a0',
  pavingEdge: '#f5e4bd',
  shade: '#283f3529',
  stone: '#dfbc8a',
  wall: '#c7a375',
  roof: '#efdbb1',
  teal: '#25676a',
};

function rectangle(ctx, color, x, y, width, height) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}

function oval(ctx, color, x, y, rx, ry = rx) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function polygon(ctx, color, points) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function randomSource(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function paintGround(ctx, map) {
  const random = randomSource(1327);
  rectangle(ctx, palette.grass, 0, 0, map.width, map.height);

  for (let i = 0; i < 125; i++) {
    const x = random() * map.width;
    const y = random() * map.height;
    oval(ctx, i % 2 ? '#6b87563c' : '#aebe723a', x, y, 20 + random() * 130, 10 + random() * 60);
  }
  for (let i = 0; i < 6200; i++) {
    rectangle(ctx, i % 2 ? '#41664b35' : '#c5d28a52', random() * map.width, random() * map.height, 2, 2);
  }

  ctx.save();
  ctx.beginPath();
  for (const area of map.walkable) {
    if ('rx' in area) {
      ctx.moveTo(area.x + area.rx, area.y);
      ctx.ellipse(area.x, area.y, area.rx, area.ry, 0, 0, Math.PI * 2);
    } else {
      ctx.rect(area.x, area.y, area.width, area.height);
    }
  }
  ctx.strokeStyle = palette.pavingEdge;
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.clip();
  rectangle(ctx, palette.paving, 0, 0, map.width, map.height);
  for (let y = 0; y < map.height; y += 17) {
    rectangle(ctx, '#af987c45', 0, y, map.width, 1);
    for (let x = (y / 17) % 2 * 13; x < map.width; x += 26) {
      rectangle(ctx, '#af987c42', x, y, 1, 17);
      if (random() > 0.84) rectangle(ctx, '#ffeed342', x + 1, y + 1, 25, 16);
    }
  }
  ctx.restore();

  rectangle(ctx, '#ced0a2', 0, 935, map.width, 18);
  rectangle(ctx, '#686e64', 0, 953, map.width, map.height - 953);
  rectangle(ctx, '#b8b593', 0, 1000, map.width, 6);
  for (let x = 14; x < map.width; x += 83) rectangle(ctx, '#d4cba7', x, 978, 41, 2);
  for (let x = 790; x < 955; x += 17) rectangle(ctx, '#ede6cb', x, 949, 8, 32);
}

function paintTree(ctx, x, y, radius, colors) {
  oval(ctx, '#36504343', x + radius * 0.46, y + radius * 0.24, radius * 1.08, radius * 0.65);
  rectangle(ctx, '#695d3d', x - 3, y - 9, 6, 20);
  oval(ctx, colors[0], x, y - radius * 0.4, radius * 0.94, radius * 0.77);
  oval(ctx, colors[1], x - radius * 0.32, y - radius * 0.67, radius * 0.65, radius * 0.64);
  oval(ctx, colors[1], x + radius * 0.33, y - radius * 0.81, radius * 0.58, radius * 0.6);
  oval(ctx, colors[2], x - radius * 0.3, y - radius * 0.9, radius * 0.42, radius * 0.38);
  oval(ctx, colors[2], x + radius * 0.39, y - radius * 1.04, radius * 0.32, radius * 0.29);
}

function paintLandscaping(ctx) {
  const random = randomSource(686);
  const treeColors = [
    ['#39634c', '#538355', '#7da263'],
    ['#416b48', '#608c53', '#90a962'],
    ['#33594b', '#497b54', '#729a62'],
  ];
  const forest = [];
  for (let i = 0; i < 37; i++) {
    forest.push([random() * 1440, 26 + random() * 77, 18 + random() * 22]);
  }
  for (let y = 115; y < 916; y += 46) {
    forest.push([13 + random() * 60, y, 20 + random() * 18]);
    forest.push([1373 + random() * 59, y + 16, 24 + random() * 16]);
  }
  forest.sort((a, b) => a[1] - b[1]).forEach(([x, y, r], i) => paintTree(ctx, x, y, r, treeColors[i % 3]));

  const grove = [
    [130, 195, 28], [194, 172, 24], [248, 218, 27], [319, 154, 27], [395, 197, 34],
    [454, 247, 31], [479, 184, 23], [530, 354, 24], [628, 411, 28], [691, 416, 23],
    [953, 184, 30], [1035, 178, 28], [1122, 202, 33], [1245, 244, 24], [1311, 190, 28],
    [131, 602, 28], [274, 602, 26], [285, 660, 26], [91, 776, 36], [147, 814, 28],
    [233, 820, 34], [315, 796, 29], [428, 832, 34], [552, 821, 32], [639, 803, 28],
    [738, 775, 24], [692, 893, 27], [505, 890, 24], [350, 901, 25], [116, 901, 27],
    [1026, 838, 28], [1111, 807, 22], [1168, 856, 34], [1249, 831, 27], [1322, 874, 35],
    [1035, 914, 28], [1203, 919, 25], [1331, 657, 23], [1329, 739, 24],
  ];
  grove.forEach(([x, y, r], i) => paintTree(ctx, x, y, r, treeColors[i % treeColors.length]));

  for (const [x, y] of [[284, 797], [105, 854], [488, 800], [724, 847], [978, 890], [1149, 809], [1288, 859], [491, 239]]) {
    oval(ctx, '#587951', x, y, 26, 11);
    for (let i = 0; i < 14; i++) {
      oval(ctx, i % 3 ? '#ecc1ab' : '#b95972', x - 19 + random() * 38, y - 6 + random() * 12, 2.8);
    }
  }
}

function paintBlock(ctx, x, y, width, height, options = {}) {
  const { glass = false, tealRoof = false, solar = false } = options;
  const side = 17;
  const face = 56;
  const roofBottom = y + height - face;

  polygon(ctx, palette.shade, [[x + 9, y + 14], [x + width + 30, y + 28], [x + width + 33, y + height + 19], [x + 10, y + height + 13]]);
  rectangle(ctx, palette.wall, x, roofBottom, width, face);
  polygon(ctx, '#aa8769', [[x + width - side, y + 12], [x + width, y], [x + width, y + height - 11], [x + width - side, y + height]]);

  const front = x + width - side;
  for (let i = x + 17; i < front - 10; i += glass ? 19 : 30) {
    const pane = glass ? 16 : 14;
    rectangle(ctx, '#174c55', i, roofBottom + 7, pane, face - 17);
    rectangle(ctx, i % 3 === 0 ? '#539694' : '#347980', i + 2, roofBottom + 9, pane - 4, face - 23);
    rectangle(ctx, '#b0d5be70', i + 2, roofBottom + 10, pane - 4, 2);
  }
  rectangle(ctx, '#15515a', x + 9, roofBottom + 6, width - side - 17, 4);
  rectangle(ctx, '#b19270', x, y + height - 5, width - side, 5);

  polygon(ctx, tealRoof ? '#70aaa0' : palette.roof, [[x + side, y], [x + width, y], [front, roofBottom], [x, roofBottom]]);
  polygon(ctx, tealRoof ? '#80bcb0' : '#e4c99b', [[x + side + 8, y + 8], [x + width - 9, y + 8], [front - 7, roofBottom - 8], [x + 10, roofBottom - 8]]);
  rectangle(ctx, tealRoof ? '#afe0c5' : '#fff0cc', x + side, y, width - side, 4);
  rectangle(ctx, tealRoof ? '#aad4bb' : '#f6e1b9', x, roofBottom - 4, width - side, 4);

  if (solar) {
    for (let col = 0; col < 4; col++) {
      for (let row = 0; row < 3; row++) {
        rectangle(ctx, '#718c86', x + 33 + col * 25, y + 24 + row * 25, 21, 20);
        rectangle(ctx, '#2d4d50', x + 35 + col * 25, y + 26 + row * 25, 17, 16);
        rectangle(ctx, '#547578', x + 35 + col * 25, y + 34 + row * 25, 17, 1);
      }
    }
  } else {
    const ventY = y + 20;
    rectangle(ctx, tealRoof ? '#588e86' : '#c5ae87', x + width / 2, ventY, 36, 19);
    rectangle(ctx, tealRoof ? '#a6c8ae' : '#f4e0b4', x + width / 2, ventY - 3, 33, 16);
  }
}

function paintAtrium(ctx) {
  oval(ctx, palette.shade, 433, 468, 76, 37);
  oval(ctx, '#236961', 421, 461, 74, 41);
  rectangle(ctx, '#307f75', 347, 371, 148, 90);
  for (let i = 0; i < 8; i++) {
    const x = 354 + i * 17;
    const length = 69 + Math.sin(i / 7 * Math.PI) * 37;
    rectangle(ctx, i % 2 ? '#174f55' : '#25656a', x, 373, 12, length);
    rectangle(ctx, '#a4d6bb9c', x + 2, 394, 2, 39);
  }
  oval(ctx, '#246d65', 421, 375, 74, 35);
  oval(ctx, '#9bc9b4', 421, 365, 74, 35);
  oval(ctx, '#d8c397', 421, 364, 63, 26);
  oval(ctx, '#e9d4a5', 421, 360, 61, 21);
}

function paintArchitecture(ctx) {
  paintBlock(ctx, 530, 106, 348, 167, { glass: true });
  paintBlock(ctx, 102, 315, 296, 185, { glass: true });
  paintBlock(ctx, 159, 261, 194, 142);
  paintAtrium(ctx);
  paintBlock(ctx, 996, 260, 180, 249, { glass: true, solar: true });
  paintBlock(ctx, 1153, 326, 206, 183, { glass: true });
  paintBlock(ctx, 416, 436, 330, 218, { tealRoof: true });
  paintBlock(ctx, 433, 480, 150, 173, { glass: true });

  oval(ctx, '#b4a684', 872, 680, 46);
  oval(ctx, '#efdaa8', 872, 675, 44);
  oval(ctx, '#879951', 872, 675, 37);
  paintTree(ctx, 872, 677, 30, ['#3e694b', '#588453', '#8ca961']);

  rectangle(ctx, '#b9a884', 1040, 659, 171, 48);
  rectangle(ctx, '#f0d8ad', 1043, 660, 165, 43);
  rectangle(ctx, '#568c85', 1050, 667, 152, 30);
  rectangle(ctx, '#86b5a5', 1052, 669, 148, 6);
  for (let x = 1069; x < 1190; x += 31) rectangle(ctx, '#b2d6bf', x, 682, 11, 1);

  for (const [x, y] of [[749, 874], [981, 874], [758, 744], [974, 795], [756, 391], [983, 389], [221, 552], [1274, 562]]) {
    rectangle(ctx, '#314b40', x, y - 25, 3, 26);
    oval(ctx, '#3b5346', x + 1, y + 1, 5, 2);
    rectangle(ctx, '#304b3f', x - 3, y - 29, 9, 9);
    rectangle(ctx, '#f0d69b', x - 1, y - 27, 5, 5);
  }

  const gateY = 876;
  rectangle(ctx, '#48604731', 528, gateY + 7, 248, 45);
  rectangle(ctx, '#c6a578', 531, gateY, 240, 44);
  rectangle(ctx, '#eddbad', 535, gateY - 7, 231, 42);
  rectangle(ctx, '#f7e8c4', 535, gateY - 10, 231, 5);
  ctx.font = 'bold 23px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#663a42';
  ctx.fillText('ADA UNIVERSITY', 650, gateY + 21);
  for (const x of [532, 762, 968, 1020]) {
    rectangle(ctx, '#d3b48a', x, gateY - 13, 11, 54);
    rectangle(ctx, '#f1ddb4', x - 2, gateY - 15, 15, 6);
  }

  rectangle(ctx, '#b09b75', 936, 597, 5, 42);
  rectangle(ctx, '#00a7bd', 942, 597, 30, 6);
  rectangle(ctx, '#cf4b52', 942, 603, 30, 6);
  rectangle(ctx, '#518550', 942, 609, 30, 6);
}

export function paintCampus(ctx, map) {
  paintGround(ctx, map);
  paintLandscaping(ctx);
  paintArchitecture(ctx);
}

export function paintPreviewLabels(ctx, buildings) {
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const building of buildings) {
    const { x, y } = building.entrance;
    const width = ctx.measureText(building.name).width + 34;
    ctx.beginPath();
    ctx.roundRect(x - width / 2, y - 19, width, 38, 9);
    ctx.fillStyle = '#173e35';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#f2e9ce';
    ctx.stroke();
    ctx.fillStyle = '#fff9e9';
    ctx.fillText(building.name, x, y);
  }
}
