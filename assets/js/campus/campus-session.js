const url = new URL(location.href);
const storageKey = `ada-campus-position:${url.pathname}`;
const startingFresh = url.searchParams.has('start');

if (startingFresh) {
  url.searchParams.delete('start');
  history.replaceState(history.state, '', url);
}

export function restoreCampusPosition(terrain) {
  try {
    if (startingFresh) {
      sessionStorage.removeItem(storageKey);
      return null;
    }
    const position = JSON.parse(sessionStorage.getItem(storageKey));
    if (position && Number.isFinite(position.x) && Number.isFinite(position.y) && terrain.canStand(position.x, position.y)) {
      return position;
    }
  } catch {
    // Storage can be disabled. The campus can always use its main entrance.
  }
  return null;
}

export function saveCampusPosition({ x, y, direction }) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify({ x, y, direction }));
  } catch {
    // The current visit is still playable when storage is unavailable.
  }
}
