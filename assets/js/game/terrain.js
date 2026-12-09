function contains(shape, x, y, padding = 0) {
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

  function canStand(x, y) {
    return x >= radius && y >= radius && x <= map.width - radius && y <= map.height - radius &&
      !map.obstacles.some(shape => contains(shape, x, y, radius)) &&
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
