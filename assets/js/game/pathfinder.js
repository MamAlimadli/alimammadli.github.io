const directions = [
  [1, 0], [-1, 0], [0, 1], [0, -1],
  [1, 1], [1, -1], [-1, 1], [-1, -1],
];

class MinHeap {
  entries = [];

  push(entry) {
    const entries = this.entries;
    let index = entries.length;
    entries.push(entry);
    while (index > 0) {
      const parent = (index - 1) >> 1;
      if (entries[parent].priority <= entry.priority) break;
      entries[index] = entries[parent];
      index = parent;
    }
    entries[index] = entry;
  }

  pop() {
    const entries = this.entries;
    const first = entries[0];
    const last = entries.pop();
    if (entries.length === 0) return first;

    let index = 0;
    while (index * 2 + 1 < entries.length) {
      const left = index * 2 + 1;
      const right = left + 1;
      const child = right < entries.length && entries[right].priority < entries[left].priority ? right : left;
      if (entries[child].priority >= last.priority) break;
      entries[index] = entries[child];
      index = child;
    }
    entries[index] = last;
    return first;
  }
}

export function createPathfinder(map, terrain) {
  const size = map.gridSize;
  const columns = Math.ceil(map.width / size);
  const rows = Math.ceil(map.height / size);
  const count = columns * rows;
  const indexAt = (column, row) => row * columns + column;
  const inGrid = (column, row) => column >= 0 && column < columns && row >= 0 && row < rows;
  const cells = Array.from({ length: count }, (_, index) => ({
    x: (index % columns + 0.5) * size,
    y: (Math.floor(index / columns) + 0.5) * size,
  }));
  const walkable = cells.map(({ x, y }) => terrain.canStand(x, y));

  // Build and validate neighbor connections once. Diagonals cannot cut corners.
  const edges = cells.map((cell, index) => {
    if (!walkable[index]) return [];
    const column = index % columns;
    const row = Math.floor(index / columns);
    return directions.flatMap(([dx, dy]) => {
      const x = column + dx;
      const y = row + dy;
      const next = indexAt(x, y);
      if (!inGrid(x, y) || !walkable[next]) return [];
      if (dx && dy && (!walkable[indexAt(x, row)] || !walkable[indexAt(column, y)])) return [];
      if (!terrain.canTravel(cell, cells[next])) return [];
      return [{ index: next, cost: Math.hypot(dx, dy) * size }];
    });
  });

  function connectors(point) {
    const column = Math.floor(point.x / size);
    const row = Math.floor(point.y / size);
    const connections = new Map();
    for (let y = row - 1; y <= row + 1; y++) {
      for (let x = column - 1; x <= column + 1; x++) {
        const index = indexAt(x, y);
        if (!inGrid(x, y) || !walkable[index] || !terrain.canTravel(point, cells[index])) continue;
        connections.set(index, Math.hypot(point.x - cells[index].x, point.y - cells[index].y));
      }
    }
    return connections;
  }

  function simplify(start, route) {
    const result = [];
    let from = start;
    let cursor = 0;
    while (cursor < route.length) {
      let furthest = route.length - 1;
      while (furthest > cursor && !terrain.canTravel(from, route[furthest])) furthest--;
      from = route[furthest];
      result.push(from);
      cursor = furthest + 1;
    }
    return result;
  }

  return function findPath(start, goal) {
    if (!terrain.canStand(start.x, start.y) || !terrain.canStand(goal.x, goal.y)) return null;
    if (terrain.canTravel(start, goal)) return [goal];

    // Exact endpoints connect to all nearby visible cells, even near a cell edge.
    const starts = connectors(start);
    const finishes = connectors(goal);
    if (!starts.size || !finishes.size) return null;

    const frontier = new MinHeap();
    const distance = new Float64Array(count + 1).fill(Infinity);
    const previous = new Int32Array(count + 1).fill(-1);
    const goalIndex = count;

    function queue(index, parent, cost) {
      if (cost >= distance[index]) return;
      distance[index] = cost;
      previous[index] = parent;
      const point = index === goalIndex ? goal : cells[index];
      const heuristic = Math.hypot(goal.x - point.x, goal.y - point.y);
      frontier.push({ index, cost, priority: cost + heuristic });
    }

    for (const [index, cost] of starts) queue(index, -1, cost);
    while (frontier.entries.length) {
      const { index, cost } = frontier.pop();
      if (distance[index] !== cost) continue;
      if (index === goalIndex) {
        const route = [goal];
        for (let cell = previous[index]; cell !== -1; cell = previous[cell]) route.push(cells[cell]);
        return simplify(start, route.reverse());
      }
      if (finishes.has(index)) queue(goalIndex, index, cost + finishes.get(index));
      for (const next of edges[index]) queue(next.index, index, cost + next.cost);
    }

    return null;
  };
}
