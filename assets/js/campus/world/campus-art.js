function oval(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function pattern(ctx, image, xScale = 1, yScale = xScale) {
  if (!image) return null;
  const tiled = ctx.createPattern(image, 'repeat');
  tiled?.setTransform(new DOMMatrix().scale(xScale, yScale));
  return tiled;
}

function turf(ctx, map, imageFor) {
  const { width, height } = map;
  ctx.fillStyle = pattern(ctx, imageFor('grass'), 0.85) ?? '#789450';
  ctx.fillRect(0, 0, width, height);

  const grassDetail = pattern(ctx, imageFor('grass-detail'), 0.95);
  const grassFlowers = pattern(ctx, imageFor('grass-flowers'), 0.8);
  const light = ctx.createLinearGradient(0, 0, width, height);
  light.addColorStop(0, '#cccb8738');
  light.addColorStop(0.55, '#d0ca6910');
  light.addColorStop(1, '#335c392c');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, width, height);

  const patches = [
    [152, 156, 185, 99], [396, 143, 114, 89], [1134, 132, 134, 78],
    [1388, 361, 114, 178], [94, 404, 98, 237], [94, 781, 112, 152],
    [385, 880, 154, 62], [599, 841, 154, 92], [1125, 859, 151, 85],
    [1311, 900, 109, 74], [618, 438, 151, 63],
  ];
  ctx.save();
  ctx.globalAlpha = 0.35;
  for (const [x, y, rx, ry] of patches) {
    const shade = ctx.createRadialGradient(x, y, 10, x, y, Math.max(rx, ry));
    shade.addColorStop(0, '#214a24d9');
    shade.addColorStop(1, '#214a2400');
    oval(ctx, x, y, rx, ry, shade);
  }
  ctx.globalAlpha = 0.24;
  if (grassDetail) {
    for (const [x, y, rx, ry] of patches) oval(ctx, x + 12, y + 4, rx * 0.54, ry * 0.42, grassDetail);
  }
  ctx.globalAlpha = 0.48;
  if (grassFlowers) {
    for (const [x, y] of [[112, 840], [410, 857], [574, 900], [709, 835], [1192, 831], [1290, 886], [663, 441], [377, 196]]) {
      oval(ctx, x, y, 29, 14, grassFlowers);
    }
  }
  ctx.restore();
}

function pavedShape(ctx, zones, expansion) {
  ctx.beginPath();
  for (const { x, y, width, height } of zones) {
    ctx.roundRect(x - expansion, y - expansion, width + expansion * 2, height + expansion * 2, 11 + expansion);
  }
}

function paving(ctx, map, imageFor) {
  pavedShape(ctx, map.paving, 7);
  ctx.fillStyle = '#37552e99';
  ctx.fill();
  pavedShape(ctx, map.paving, 4);
  ctx.fillStyle = pattern(ctx, imageFor('concrete'), 0.8) ?? '#d1ba8c';
  ctx.fill();

  ctx.save();
  pavedShape(ctx, map.paving, 0);
  ctx.clip();
  ctx.fillStyle = '#b19778';
  ctx.fillRect(0, 0, map.width, map.height);

  const stone = pattern(ctx, imageFor('stone'), 1.2);
  const shades = ['#ffebbc25', '#f3c5851c', '#795d5334', '#fff3ce43', '#a5866e16', '#68483b18'];
  for (let row = 0; row * 15 < map.height; row++) {
    for (let column = -1; column * 27 < map.width; column++) {
      const x = column * 27 + (row % 2) * 13;
      const y = row * 15;
      const tint = (Math.imul(row + 17, 79) ^ Math.imul(column + 3, 173)) >>> 0;
      ctx.fillStyle = stone ?? '#d4bc97';
      ctx.fillRect(x, y, 26, 14);
      ctx.fillStyle = shades[tint % shades.length];
      ctx.fillRect(x, y, 26, 14);
      ctx.fillStyle = '#fff1c344';
      ctx.fillRect(x, y, 26, 1);
    }
  }
  ctx.restore();
}

function paintGardens(ctx, map, imageFor) {
  const { x, y, rx, ry } = map.fountainGarden;
  oval(ctx, x + 3, y + 5, rx + 2, ry + 1, '#83745892');
  oval(ctx, x, y, rx, ry, pattern(ctx, imageFor('concrete'), 1) ?? '#cdb68d');
  oval(ctx, x, y, rx - 4, ry - 4, '#596840');
  oval(ctx, x, y, rx - 7, ry - 7, pattern(ctx, imageFor('grass-detail')) ?? '#708745');

  const pool = map.pool;
  ctx.fillStyle = '#3953387a';
  ctx.fillRect(pool.x + 5, pool.y + 7, pool.width, pool.height);
  ctx.fillStyle = pattern(ctx, imageFor('concrete')) ?? '#cbb48f';
  ctx.fillRect(pool.x, pool.y, pool.width, pool.height);
  ctx.fillStyle = '#4d7774';
  ctx.fillRect(pool.x + 5, pool.y + 5, pool.width - 10, pool.height - 10);
  ctx.fillStyle = '#649994';
  ctx.fillRect(pool.x + 8, pool.y + 9, pool.width - 16, pool.height - 15);
  ctx.fillStyle = '#bde4c453';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(pool.x + 13 + i * 29, pool.y + 12 + (i * 7) % 22, 7 + (i * 3) % 11, 1);
  }
}

function road(ctx, map, imageFor) {
  ctx.fillStyle = pattern(ctx, imageFor('concrete')) ?? '#d0bc95';
  ctx.fillRect(0, 939, map.width, 14);
  ctx.fillStyle = pattern(ctx, imageFor('asphalt'), 1.24) ?? '#63655f';
  ctx.fillRect(0, 951, map.width, map.height - 951);
  ctx.fillStyle = pattern(ctx, imageFor('curb'), 0.85, 0.2) ?? '#aaa08b';
  ctx.fillRect(0, 947, map.width, 5);
  ctx.fillRect(0, map.height - 5, map.width, 5);
  ctx.fillStyle = '#eee4ce';
  for (let x = 773; x < 960; x += 16) ctx.fillRect(x, 952, 8, 44);
  ctx.fillStyle = '#e7d3a78a';
  for (let x = 14; x < map.width; x += 82) {
    if (x < 722 || x > 980) ctx.fillRect(x, 977, 45, 2);
  }

  ctx.fillStyle = '#4f623d33';
  ctx.fillRect(0, 938, 752, 2);
  ctx.fillRect(981, 938, map.width - 981, 2);
}

function buildingShadows(ctx, buildings, dx, dy, color, blur) {
  ctx.fillStyle = color;
  ctx.filter = `blur(${blur}px)`;
  ctx.beginPath();
  for (const { footprint: { points } } of buildings) {
    const [[x, y], ...rest] = points;
    ctx.moveTo(x + dx, y + dy);
    for (const [px, py] of rest) ctx.lineTo(px + dx, py + dy);
    ctx.closePath();
  }
  ctx.fill();
}

function shadows(ctx, map) {
  ctx.save();
  buildingShadows(ctx, map.buildings, 17, 11, '#26392e49', 7);
  buildingShadows(ctx, map.buildings, 3, 3, '#2432294f', 2);

  ctx.fillStyle = '#20382a4d';
  ctx.filter = 'blur(2px)';
  ctx.beginPath();
  for (const { x, y, scale, shadow: [rx, ry] } of map.props) {
    const width = rx * scale * 0.92;
    const height = ry * scale * 0.86;
    const centerX = x + width * 0.54;
    const centerY = y + height * 0.23;
    ctx.moveTo(centerX + width, centerY);
    ctx.ellipse(centerX, centerY, width, height, 0, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.restore();
}

export function paintCampusGround(ctx, map, imageFor) {
  ctx.imageSmoothingEnabled = false;
  turf(ctx, map, imageFor);
  paving(ctx, map, imageFor);
  paintGardens(ctx, map, imageFor);
  road(ctx, map, imageFor);
  shadows(ctx, map);
}
