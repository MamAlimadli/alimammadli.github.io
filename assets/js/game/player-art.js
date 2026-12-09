const facings = ['down', 'up', 'left', 'right'];
const walkOffsets = [0, 2, 0, -2];

function frame(context, width, height, direction, stride, walking) {
  context.save();
  context.translate(width / 2, height - 2);
  context.scale(width / 28, height / 42);
  if (direction === 'left') context.scale(-1, 1);

  const side = direction === 'left' || direction === 'right';
  const back = direction === 'up';
  const bob = walking && stride === 0 ? 1 : 0;
  const legOffset = side ? stride : 0;
  const rect = (color, x, y, w, h) => {
    context.fillStyle = color;
    context.fillRect(x, y, w, h);
  };

  rect('#172e35', -7 - legOffset, -12, 6, 11 - (side ? 0 : stride));
  rect('#243e44', 1 + legOffset, -12, 6, 11 + (side ? 0 : stride));
  rect('#111e26', -8 - legOffset, -3 - (side ? 0 : stride), 7, 3);
  rect('#111e26', 1 + legOffset, -3 + (side ? 0 : stride), 7, 3);

  context.translate(0, bob);
  rect('#293c3a', -9, -24, 18, 14);
  rect('#efe0ba', -8, -23, 16, 11);
  rect('#bb514d', -8, -23, 4, 11);
  rect('#bb514d', 4, -23, 4, 11);
  rect('#cf7760', -10 - legOffset, -22, 3, 9);
  rect('#cf7760', 7 + legOffset, -22, 3, 9);

  rect('#373c36', -8, -37, 16, 13);
  rect(back ? '#514739' : '#d9a070', -7, -35, 14, 11);
  rect('#624938', -7, -35, side ? 7 : 14, 3);
  if (!back) {
    rect('#243631', side ? 5 : -5, -30, 2, 2);
    if (!side) rect('#243631', 3, -30, 2, 2);
  }
  rect('#a94946', -9, -38, 18, 4);
  rect('#da7d64', -7, -39, 13, 3);
  if (back || side) rect('#793f3d', -5, -23, side ? 6 : 10, 10);

  context.restore();
}

export function createPlayerSprite(scene, config) {
  const { width, height } = config;
  const frameCount = walkOffsets.length + 1;
  const key = 'campus-player';
  const texture = scene.textures.createCanvas(key, width * frameCount, height * facings.length);
  const context = texture.getContext();

  facings.forEach((direction, row) => {
    for (let index = 0; index < frameCount; index++) {
      const name = index === 0 ? `${direction}-idle` : `${direction}-${index}`;
      context.save();
      context.translate(index * width, row * height);
      frame(context, width, height, direction, walkOffsets[index - 1] ?? 0, index !== 0);
      context.restore();
      texture.add(name, 0, index * width, row * height, width, height);
    }

    scene.anims.create({
      key: `walk-${direction}`,
      frames: walkOffsets.map((_, index) => ({ key, frame: `${direction}-${index + 1}` })),
      frameRate: config.animationRate,
      repeat: -1,
    });
  });
  texture.refresh();

  return scene.add.sprite(0, 0, key, 'down-idle').setOrigin(0.5, 1).setDepth(5);
}

export function updatePlayerSprite(sprite, player) {
  sprite.setPosition(player.x, player.y);
  if (player.moving) {
    sprite.play(`walk-${player.direction}`, true);
  } else {
    sprite.stop().setFrame(`${player.direction}-idle`);
  }
}
