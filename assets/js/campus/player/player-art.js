const key = 'campus-player';
const frameWidth = 64;
const frameHeight = 112;
const framesPerRow = 4;
const footY = 108;
const poses = {
  down: { row: 0, idle: 0 },
  right: { row: 1, idle: 3 },
  up: { row: 2, idle: 0 },
  left: { row: 3, idle: 3 },
};

function idleFrame(direction) {
  const { row, idle } = poses[direction];
  return row * framesPerRow + idle;
}

export function preloadPlayerSprite(loader) {
  const url = new URL('../../../images/characters/player/character-sprites.png', import.meta.url);
  loader.spritesheet(key, url.href, { frameWidth, frameHeight });
}

export function createPlayerSprite(scene, { width, height, animationRate }) {
  for (const [direction, { row }] of Object.entries(poses)) {
    const start = row * framesPerRow;
    scene.anims.create({
      key: `walk-${direction}`,
      frames: scene.anims.generateFrameNumbers(key, { start, end: start + framesPerRow - 1 }),
      frameRate: animationRate,
      repeat: -1,
    });
  }

  return scene.add.sprite(0, 0, key, idleFrame('down'))
    .setDisplaySize(width, height)
    .setOrigin(0.5, footY / frameHeight);
}

export function updatePlayerSprite(sprite, player) {
  sprite.setPosition(player.x, player.y);
  if (player.moving) {
    sprite.play(`walk-${player.direction}`, true);
  } else {
    const frame = idleFrame(player.direction);
    if (sprite.anims.isPlaying || sprite.frame.name !== frame) sprite.stop().setFrame(frame);
  }
}
