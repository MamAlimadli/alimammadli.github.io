const texture = 'campus-npcs';
const frameWidth = 40;
const frameHeight = 60;
const frameColumns = 16;
const directions = { down: 0, right: 1, up: 2, left: 3 };
const idlePoses = { down: 1, right: 2, up: 1, left: 2 };
const guardLooks = [1, 1, 1, 4, 1, 1, 14, 1, 1, 1];

export function preloadNpcSprites(loader) {
  const url = new URL('../../../images/characters/npcs/npc-sprites.png', import.meta.url);
  loader.spritesheet(texture, url.href, { frameWidth, frameHeight });
}

export function createNpcSprite(scene, spec) {
  for (const [direction, offset] of Object.entries(directions)) {
    if (!spec.speed) break;
    const key = `npc-${spec.id}-${direction}`;
    if (scene.anims.exists(key)) continue;
    const start = spec.row * frameColumns + offset * 4;
    scene.anims.create({
      key,
      frames: scene.anims.generateFrameNumbers(texture, { start, end: start + 3 }),
      frameRate: 7,
      repeat: -1,
    });
  }
  return scene.add.sprite(0, 0, texture, spec.row * frameColumns)
    .setOrigin(spec.id === 'laptop' ? 0.62 : 0.5, 56 / frameHeight)
    .setScale(spec.id === 'laptop' ? 0.81 : 0.93);
}

export function poseNpc(sprite, spec, body, time, reducedMotion) {
  if (spec.speed && body.moving) {
    sprite.play(`npc-${spec.id}-${body.direction}`, true);
    return;
  }

  let frame = 0;
  if (spec.id === 'guard') {
    frame = reducedMotion ? 1 : guardLooks[Math.floor(time / 980) % guardLooks.length];
  } else if (spec.id === 'laptop') {
    const typingTime = time % 6100;
    frame = !reducedMotion && typingTime < 2400 ? Math.floor(typingTime * 0.007) % 8 : 1;
  } else {
    frame = directions[body.direction] * 4 + idlePoses[body.direction];
  }
  frame += spec.row * frameColumns;
  if (sprite.anims.isPlaying || sprite.frame.name !== frame) sprite.stop().setFrame(frame);
}
