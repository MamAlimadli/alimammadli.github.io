// Additional textures are built once from existing art and share the world sprites' depth.
const treeAnchors = new Set(['603,838', '730,445', '657,444', '1265,836']);
const motionInterval = 80;

function createFrames(scene, key, width, height, count, draw) {
  if (scene.textures.exists(key)) return;
  const texture = scene.textures.createCanvas(key, width * count, height);
  const context = texture.getContext();
  context.imageSmoothingEnabled = false;
  for (let index = 0; index < count; index++) {
    context.save();
    context.translate(width * index, 0);
    draw(context, index);
    context.restore();
    texture.add(index, 0, index * width, 0, width, height);
  }
  texture.refresh();
}

function flagEffect(scene, sprite) {
  const image = sprite.texture.getSourceImage();
  const count = 16;
  const cloth = { x: 4, y: 3, width: 48, height: 24, padding: 3 };

  createFrames(scene, 'campus-flag-pole', image.width, image.height, 1, context => {
    context.drawImage(image, 0, 0);
    context.clearRect(cloth.x, cloth.y, cloth.width, cloth.height);
  });
  createFrames(scene, 'campus-flag-cloth', cloth.width, cloth.height + cloth.padding * 2, count, (context, frame) => {
    const phase = frame / count * Math.PI * 2;
    // Translate the crescent and star as a single span, leaving their pixels intact.
    const emblem = Math.sin(phase) * 0.65;
    for (let x = 0; x < cloth.width; x++) {
      let offset = emblem;
      if (x < 16) offset *= x / 16;
      if (x > 35) offset += Math.sin(phase * 2) * 1.15 * (x - 35) / 12;
      context.drawImage(image, cloth.x + x, cloth.y, 1, cloth.height, x, cloth.padding + Math.round(offset), 1, cloth.height);
    }
  });
  const left = sprite.x - image.width * sprite.originX;
  const top = sprite.y - image.height;
  sprite.setTexture('campus-flag-pole', 0);
  const fabric = scene.add.image(left + cloth.x, top + cloth.y - cloth.padding, 'campus-flag-cloth', 0)
    .setOrigin(0).setDepth(sprite.depth + 0.01);

  return {
    bounds: fabric.getBounds(),
    animate: time => fabric.setFrame(Math.floor(time / 245) % count),
    still: () => fabric.setFrame(0),
  };
}

function treeEffect(scene, sprite) {
  const image = sprite.texture.getSourceImage();
  const key = `campus-canopy-${sprite.texture.key}`;
  const count = 12;
  const taper = Math.floor(image.height * 0.63);

  createFrames(scene, key, image.width + 4, image.height, count, (context, frame) => {
    const phase = frame / count * Math.PI * 2;
    // Resample only the canopy so the smaller sway stays below one pixel.
    context.imageSmoothingEnabled = true;
    for (let y = 0; y < taper; y++) {
      const sway = Math.sin(phase) * 0.32 * (1 - y / taper);
      context.drawImage(image, 0, y, image.width, 1, 2 + sway, y, image.width, 1);
    }
    context.drawImage(image, 0, taper, image.width, image.height - taper, 2, taper, image.width, image.height - taper);
  });

  sprite.setTexture(key, 0);
  return {
    bounds: sprite.getBounds(),
    animate: time => sprite.setFrame((Math.floor(time / 190) + Math.floor(sprite.x / 50)) % count),
    still: () => sprite.setFrame(0),
  };
}

function fountainEffect(scene, sprite) {
  const bounds = sprite.getBounds();
  const water = scene.add.graphics({ x: bounds.x, y: bounds.y }).setDepth(sprite.depth + 0.01);

  return {
    bounds,
    animate(time) {
      water.clear();
      for (const [i, x] of [19, 22, 52, 55].entries()) {
        const fall = Math.floor(time / 45 + i * 3);
        water.fillStyle(0xb7eff1, i % 2 ? 0.4 : 0.6);
        water.fillRect(x, 20 + fall % 14, 1, 2);
        water.fillRect(x + (i < 2 ? -2 : 2), 34 - fall % 4, 1, 1);
      }
      const step = Math.floor(time / 110);
      for (const [i, x] of [15, 56].entries()) {
        const radius = (step + i * 4) % 8;
        water.lineStyle(1, 0xc9f4eb, 0.28 * (1 - radius / 8));
        water.strokeEllipse(x, 35, 3 + radius, 1 + radius / 3);
      }
      water.fillStyle(0xe0fff5, 0.36);
      water.fillRect(26 + (step % 11), 14, 5, 1);
    },
    still: () => water.clear(),
  };
}

function poolEffect(scene, pool) {
  const water = scene.add.graphics({ x: pool.x, y: pool.y }).setDepth(-2.5);

  return {
    bounds: pool,
    animate(time) {
      water.clear();
      const phase = time / 520;
      for (let index = 0; index < 11; index++) {
        const wave = Math.sin(phase + index * 1.7);
        const x = 14 + index * 13 + Math.round(wave * 4);
        const y = 12 + (index * 11) % 22;
        water.fillStyle(0xc1e9d5, 0.15 + 0.22 * (wave + 1) / 2);
        water.fillRect(x, y, 6 + (index * 5) % 12, 1);
      }
    },
    still: () => water.clear(),
  };
}

function inView(bounds, view) {
  return bounds.x < view.right && bounds.x + bounds.width > view.x &&
    bounds.y < view.bottom && bounds.y + bounds.height > view.y;
}

export function createCampusEffects(scene, map, scenery, markers) {
  const effects = [poolEffect(scene, map.pool)];
  for (const sprite of scenery) {
    switch (sprite.texture.key) {
      case 'flag':
        effects.push(flagEffect(scene, sprite));
        break;
      case 'fountain':
        effects.push(fountainEffect(scene, sprite));
        break;
      case 'oak':
      case 'pink-tree':
        if (treeAnchors.has(`${sprite.x},${sprite.y}`)) effects.push(treeEffect(scene, sprite));
        break;
    }
  }

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let still = false;
  let lastTime = -Infinity;
  let lastBuilding = null;

  return {
    update(time, view, building) {
      if (document.hidden) return;
      const reduced = motion.matches;
      if (reduced) {
        if (!still) effects.forEach(effect => effect.still());
        if (!still || building !== lastBuilding) {
          for (const marker of markers) {
            marker.halo.setAlpha(marker.building === building ? 0.55 : 0.16).setScale(1);
          }
        }
      } else if (still || time - lastTime >= motionInterval || building !== lastBuilding) {
        for (const effect of effects) {
          if (inView(effect.bounds, view)) effect.animate(time);
        }
        for (const [index, marker] of markers.entries()) {
          if (!inView(marker.bounds, view)) continue;
          const wave = (1 + Math.sin(time / 490 + index * 0.85)) / 2;
          const nearby = marker.building === building;
          marker.halo.setAlpha((nearby ? 0.4 : 0.15) + wave * 0.19).setScale(1 + wave * 0.14);
        }
        lastTime = time;
      }
      lastBuilding = building;
      still = reduced;
    },
  };
}
