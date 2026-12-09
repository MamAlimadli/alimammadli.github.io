const files = {
  buildings: ['building-a', 'building-b', 'building-c', 'library'],
  terrain: ['grass', 'grass-detail', 'grass-flowers', 'stone', 'concrete', 'asphalt', 'curb'],
  environment: [
    'oak', 'pink-tree', 'pine', 'shrub', 'flowers', 'gold-shrub', 'planter',
    'bench', 'table', 'bin', 'lamp', 'sign', 'building-c-sign', 'fountain', 'flag',
  ],
};

export const campusImages = Object.entries(files).flatMap(([folder, names]) =>
  names.map(key => ({
    key,
    url: new URL(`../../../images/campus/${folder}/${key}.webp`, import.meta.url).href,
  }))
);

export function spritesInDepthOrder(map) {
  return [
    ...map.buildings.map(({ sprite }) => ({ ...sprite, originX: 0, scale: 1 })),
    ...map.props,
  ].sort((a, b) => a.y - b.y);
}
