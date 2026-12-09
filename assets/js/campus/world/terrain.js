function containsPolygon(points, x, y, padding) {
  let inside = false;
  let previous = points.at(-1);
  for (const current of points) {
    const [ax, ay] = previous;
    const [bx, by] = current;
    if ((ay > y) !== (by > y) && x < ax + (bx - ax) * (y - ay) / (by - ay)) inside = !inside;

    if (padding > 0) {
      const dx = bx - ax;
      const dy = by - ay;
      const lengthSquared = dx * dx + dy * dy;
      const progress = lengthSquared === 0 ? 0 : Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / lengthSquared));
      if ((x - ax - progress * dx) ** 2 + (y - ay - progress * dy) ** 2 <= padding ** 2) return true;
    }
    previous = current;
  }
  return inside;
}

function contains(shape, x, y, padding = 0) {
  if ('points' in shape) return containsPolygon(shape.points, x, y, padding);
  if ('rx' in shape) {
    const dx = (x - shape.x) / (shape.rx + padding);
    const dy = (y - shape.y) / (shape.ry + padding);
    return dx * dx + dy * dy <= 1;
  }
  return x >= shape.x - padding && x <= shape.x + shape.width + padding &&
    y >= shape.y - padding && y <= shape.y + shape.height + padding;
}

export function createTerrain(map, radius) {
  const diagonal = radius * Math.SQRT1_2;
  const offsets = [
    [0, 0], [radius, 0], [-radius, 0], [0, radius], [0, -radius],
    [diagonal, diagonal], [diagonal, -diagonal], [-diagonal, diagonal], [-diagonal, -diagonal],
  ];

  const obstacles = map.obstacles.map(shape => {
    if ('points' in shape) {
      const xs = shape.points.map(point => point[0]);
      const ys = shape.points.map(point => point[1]);
      return { shape, left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) };
    }
    if ('rx' in shape) {
      return { shape, left: shape.x - shape.rx, right: shape.x + shape.rx, top: shape.y - shape.ry, bottom: shape.y + shape.ry };
    }
    return { shape, left: shape.x, right: shape.x + shape.width, top: shape.y, bottom: shape.y + shape.height };
  });

  function canStand(x, y) {
    return x >= radius && y >= radius && x <= map.width - radius && y <= map.height - radius &&
      map.walkable.some(shape => contains(shape, x, y)) &&
      !obstacles.some(({ shape, left, right, top, bottom }) =>
        x >= left - radius && x <= right + radius && y >= top - radius && y <= bottom + radius && contains(shape, x, y, radius)
      ) &&
      offsets.every(([dx, dy]) => map.walkable.some(shape => contains(shape, x + dx, y + dy)));
  }

  // Use the same clearance along a route segment as at its endpoints.
  function canTravel(from, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / (map.gridSize / 4)));
    for (let step = 0; step <= steps; step++) {
      const progress = step / steps;
      if (!canStand(from.x + dx * progress, from.y + dy * progress)) return false;
    }
    return true;
  }

  return { canStand, canTravel };
}
