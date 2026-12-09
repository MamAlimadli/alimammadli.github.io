import { playerConfig } from '../world/map.js';
import { Player } from '../player/player.js';
import { npcConfigs, guardDistance, professorDistance } from './config.js';
import { prepareNpcRoute } from './routes.js';
import { createNpcSprite, poseNpc } from './art.js';
import { createGuardInteraction } from './interaction.js';

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function motionState(spec, findPath, terrain) {
  if (!spec.speed) return { body: { ...spec.position } };
  const legs = prepareNpcRoute(spec.id, findPath);
  const leg = Math.floor(Math.random() * legs.length);
  const segment = Math.floor(Math.random() * (legs[leg].length - 1));
  const [from, to] = legs[leg].slice(segment, segment + 2);
  const mix = Math.random();
  const body = new Player(
    { x: from.x + (to.x - from.x) * mix, y: from.y + (to.y - from.y) * mix },
    { speed: playerConfig.speed * spec.speed }, terrain,
  );
  body.face(to.x - from.x, to.y - from.y);
  body.follow(legs[leg].slice(segment + 1));
  return { body, legs, leg, step: 1, pauseUntil: 0 };
}

function followNextLeg(actor, time) {
  if (time < actor.pauseUntil) return false;
  if (actor.pauseUntil === 0 && actor.spec.pause && Math.random() < actor.spec.pauseChance) {
    const [min, max] = actor.spec.pause;
    actor.pauseUntil = time + min + Math.random() * (max - min);
    return false;
  }

  actor.pauseUntil = 0;
  if (actor.spec.mayReverse && Math.random() < 0.13) {
    actor.step *= -1;
  } else {
    actor.leg = (actor.leg + actor.step + actor.legs.length) % actor.legs.length;
  }
  const points = actor.legs[actor.leg];
  actor.body.follow(actor.step === 1 ? points.slice(1) : points.slice(0, -1).reverse());
  return true;
}

function pace(actor, walkers) {
  const { body } = actor;
  const next = body.route[0];
  if (!next) return 1;
  const dx = next.x - body.x;
  const dy = next.y - body.y;
  return walkers.some(other => {
    if (other === actor || distance(body, other.body) >= 24) return false;
    return (other.body.x - body.x) * dx + (other.body.y - body.y) * dy > 0;
  }) ? 0.55 : 1;
}

function placeActor(actor) {
  const { body, sprite, shadow, label } = actor;
  const depth = body.y + 0.24;
  sprite.setPosition(body.x, body.y - (actor.spec.seatHeight ?? 0)).setDepth(depth);
  shadow?.setPosition(body.x, body.y).setDepth(depth - 0.12);
  label?.setPosition(body.x, body.y - 58);
}

export function createNpcController(scene, terrain, findPath, gameArea) {
  const interaction = createGuardInteraction(gameArea);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let time = 0;
  const actors = npcConfigs.map(spec => {
    const sprite = createNpcSprite(scene, spec).setName(`npc-${spec.id}`);
    const shadow = spec.id === 'laptop' ? null : scene.add.ellipse(0, 0, 21, 7, 0x253a2a, 0.32);
    const label = spec.label ? scene.add.text(0, 0, spec.label, {
      fontFamily: 'system-ui, sans-serif', fontSize: '12px', color: '#fff7ef',
      backgroundColor: '#262029', padding: { x: 5, y: 3 },
    }).setOrigin(0.5, 1).setDepth(2000).setVisible(false) : null;
    const actor = { spec, sprite, shadow, label, ...motionState(spec, findPath, terrain) };
    placeActor(actor);
    poseNpc(sprite, spec, actor.body, time, motion.matches);
    return actor;
  });
  const walkers = actors.filter(actor => actor.spec.speed);
  const guard = actors.find(actor => actor.spec.id === 'guard');

  return {
    actors,
    talk(player, hasEntrance) {
      if (hasEntrance || distance(guard.body, player) > guardDistance) return false;
      return interaction.toggle();
    },
    update(delta, player, hasEntrance) {
      if (document.hidden) return;
      time += Math.min(delta, 50);
      for (const actor of walkers) {
        const { body } = actor;
        body.moving = false;
        if (body.route.length || followNextLeg(actor, time)) body.update(delta * pace(actor, walkers));
        if (body.moving) placeActor(actor);
        if (actor.label) actor.label.setVisible(distance(body, player) <= professorDistance);
      }
      for (const { sprite, spec, body } of actors) poseNpc(sprite, spec, body, time, motion.matches);
      interaction.update(!hasEntrance && distance(guard.body, player) <= guardDistance);
    },
    destroy() {
      interaction.destroy();
      for (const { sprite, shadow, label } of actors) {
        sprite.destroy();
        shadow?.destroy();
        label?.destroy();
      }
    },
  };
}
