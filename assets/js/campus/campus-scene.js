import { campusMap, cameraConfig, playerConfig } from './world/map.js';
import { paintCampusGround } from './world/campus-art.js';
import { createCampusEffects } from './world/campus-effects.js';
import { campusImages, spritesInDepthOrder } from './world/campus-assets.js';
import { restoreCampusPosition, saveCampusPosition } from './campus-session.js';
import { createTerrain } from './world/terrain.js';
import { createPathfinder } from './world/pathfinder.js';
import { Player } from './player/player.js';
import { preloadPlayerSprite, createPlayerSprite, updatePlayerSprite } from './player/player-art.js';
import { preloadNpcSprites } from './npcs/art.js';
import { createNpcController } from './npcs/controller.js';

const controls = {
  arrowleft: [-1, 0], a: [-1, 0],
  arrowright: [1, 0], d: [1, 0],
  arrowup: [0, -1], w: [0, -1],
  arrowdown: [0, 1], s: [0, 1],
};

function distance(from, to) {
  return Math.hypot(from.x - to.x, from.y - to.y);
}

export function createCampusScene(Phaser, ui, audio) {
  return class CampusScene extends Phaser.Scene {
    keys = new Set();
    activeBuilding = null;
    target = null;
    targetBuilding = null;

    preload() {
      for (const { key, url } of campusImages) this.load.image(key, url);
      preloadPlayerSprite(this.load);
      preloadNpcSprites(this.load);
    }

    create() {
      const scenery = this.createEnvironment();
      const terrain = createTerrain(campusMap, playerConfig.radius);
      this.findPath = createPathfinder(campusMap, terrain);
      const restored = restoreCampusPosition(terrain);
      this.player = new Player(restored ?? campusMap.spawn, playerConfig, terrain);
      if (['down', 'up', 'left', 'right'].includes(restored?.direction)) this.player.direction = restored.direction;

      this.routeVisual = this.add.graphics().setDepth(-2);
      const markers = this.createMarkers();
      this.effects = createCampusEffects(this, campusMap, scenery, markers);
      this.shadow = this.add.ellipse(this.player.x, this.player.y, 22, 7, 0x253a2a, 0.36);
      this.sprite = createPlayerSprite(this, playerConfig);
      const footContact = (_, frame) => {
        if (this.player.moving && (frame.index === 1 || frame.index === 3)) audio.footstep();
      };
      this.sprite.on(Phaser.Animations.Events.ANIMATION_START, footContact);
      this.sprite.on(Phaser.Animations.Events.ANIMATION_UPDATE, footContact);
      this.syncPlayerView();
      this.npcs = createNpcController(this, terrain, this.findPath, ui.gameArea);
      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.npcs.destroy());
      this.configureCamera();
      this.configureControls();

      const checkpoint = () => saveCampusPosition(this.player);
      window.addEventListener('pagehide', checkpoint);
      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => window.removeEventListener('pagehide', checkpoint));
      ui.ready(building => this.walkTo(building.entrance, building), checkpoint);
      ui.status(restored ? 'Back on campus' : 'Click or tap a path to walk');
    }

    createEnvironment() {
      const ground = this.textures.createCanvas('campus-ground', campusMap.width, campusMap.height);
      const imageFor = key => this.textures.exists(key) ? this.textures.get(key).getSourceImage() : null;
      paintCampusGround(ground.getContext(), campusMap, imageFor);
      ground.refresh();
      this.add.image(0, 0, 'campus-ground').setOrigin(0).setDepth(-3);
      const scenery = [];
      for (const { texture, x, y, originX, scale } of spritesInDepthOrder(campusMap)) {
        if (!imageFor(texture)) continue;
        scenery.push(this.add.image(x, y, texture).setOrigin(originX, 1).setScale(scale).setDepth(y));
      }
      return scenery;
    }

    syncPlayerView() {
      this.shadow.setPosition(this.player.x, this.player.y);
      updatePlayerSprite(this.sprite, this.player);
      if (this.sprite.depth !== this.player.y + 0.2) {
        this.shadow.setDepth(this.player.y + 0.1);
        this.sprite.setDepth(this.player.y + 0.2);
      }
    }

    configureCamera() {
      const camera = this.cameras.main;
      camera.setBounds(0, 0, campusMap.width, campusMap.height);
      const fit = ({ width, height }) => {
        const zoom = Phaser.Math.Clamp(Math.max(width / 1170, height / 930), cameraConfig.minZoom, cameraConfig.maxZoom);
        const cover = Math.max(width / campusMap.width, height / campusMap.height);
        camera.setZoom(Math.max(zoom, cover));
        camera.centerOn(this.player.x, this.player.y);
      };
      fit(this.scale.gameSize);
      camera.startFollow(this.sprite, false, cameraConfig.followSmoothing, cameraConfig.followSmoothing);
      this.scale.on(Phaser.Scale.Events.RESIZE, fit);
      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.scale.off(Phaser.Scale.Events.RESIZE, fit));
    }

    createMarkers() {
      return campusMap.buildings.map(building => {
        const { x, y } = building.entrance;
        const halo = this.add.ellipse(x, y, 34, 17, 0xf6dc92, 0.64)
          .setStrokeStyle(1, 0xffecc2, 0.58).setDepth(-1.1).setAlpha(0.16);
        this.add.ellipse(x, y, 24, 12, 0x394b37, 0.75).setStrokeStyle(2, 0xffebae).setDepth(-1);
        this.add.rectangle(x, y, 4, 4, 0xffebae).setAngle(45).setDepth(-1);
        return { building, halo, bounds: halo.getBounds() };
      });
    }

    configureControls() {
      const { gameArea } = ui;
      const keyDown = event => {
        if (ui.isHelpOpen()) return;
        const key = event.key.toLowerCase();
        if (event.target !== gameArea && event.target !== document.body) return;
        if ((key === 'e' || key === 'enter') && this.activeBuilding) {
          event.preventDefault();
          if (!event.repeat) ui.enter();
          return;
        }
        if (key === 'e' && !event.repeat && this.npcs.talk(this.player, this.activeBuilding)) {
          event.preventDefault();
          return;
        }
        if (!Object.hasOwn(controls, key)) return;
        event.preventDefault();
        this.keys.add(key);
      };
      const keyUp = event => this.keys.delete(event.key.toLowerCase());
      const clearKeys = () => this.keys.clear();

      document.addEventListener('keydown', keyDown);
      document.addEventListener('keyup', keyUp);
      gameArea.addEventListener('blur', clearKeys);
      window.addEventListener('blur', clearKeys);

      this.input.on(Phaser.Input.Events.POINTER_DOWN, pointer => {
        if (ui.isHelpOpen() || pointer.rightButtonDown() || pointer.middleButtonDown()) return;
        gameArea.focus({ preventScroll: true });
        const point = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        const building = campusMap.buildings.find(({ door, entrance }) => {
          if (distance(entrance, point) <= 15) return true;
          if (door.bounds) {
            const { left, top, right, bottom } = door.bounds;
            return point.x >= left && point.x <= right && point.y >= top && point.y <= bottom;
          }
          return Math.abs(door.x - point.x) <= 30 && point.y >= door.y - 24 && point.y <= entrance.y;
        });
        this.walkTo(building ? building.entrance : point, building);
      });

      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
        document.removeEventListener('keydown', keyDown);
        document.removeEventListener('keyup', keyUp);
        gameArea.removeEventListener('blur', clearKeys);
        window.removeEventListener('blur', clearKeys);
      });
    }

    walkTo(point, building) {
      if (ui.isHelpOpen()) return;
      const route = this.findPath(this.player, point);
      if (!route) {
        ui.status('That spot is out of reach. Choose a campus path.');
        return;
      }

      this.player.follow(route);
      this.target = point;
      this.targetBuilding = building ?? null;
      this.activeBuilding = null;
      ui.showEntrance(null);
      ui.status(building ? 'Walking to the entrance' : 'Walking to your destination');
    }

    drawRoute() {
      this.routeVisual.clear();
      if (!this.target) return;
      this.routeVisual.fillStyle(0x204c3d, 0.65);
      let from = this.player;
      let nextDot = 20;
      for (const waypoint of this.player.route) {
        const length = distance(from, waypoint);
        while (nextDot < length) {
          const progress = nextDot / length;
          this.routeVisual.fillCircle(
            Phaser.Math.Linear(from.x, waypoint.x, progress),
            Phaser.Math.Linear(from.y, waypoint.y, progress),
            2.5,
          );
          nextDot += 19;
        }
        nextDot -= length;
        from = waypoint;
      }
      this.routeVisual.lineStyle(2, 0xfdf2d0, 0.95);
      this.routeVisual.strokeCircle(this.target.x, this.target.y, 10);
    }

    update(time, delta) {
      const helpOpen = ui.isHelpOpen();
      if (helpOpen) this.keys.clear();
      let inputX = 0;
      let inputY = 0;
      for (const key of this.keys) {
        inputX += controls[key][0];
        inputY += controls[key][1];
      }
      if (helpOpen) this.player.moving = false;
      else this.player.update(delta, Math.sign(inputX), Math.sign(inputY));

      if (this.target && !this.player.route.length) {
        const interrupted = inputX || inputY;
        this.target = null;
        this.targetBuilding = null;
        this.routeVisual.clear();
        ui.status(interrupted ? 'Exploring the campus' : 'Destination reached');
      }

      const nearby = this.targetBuilding ? null : campusMap.buildings.find(
        building => distance(this.player, building.entrance) <= building.radius
      ) ?? null;
      if (nearby !== this.activeBuilding) {
        this.activeBuilding = nearby;
        ui.showEntrance(nearby);
        if (!this.target) ui.status(nearby ? 'At an entrance' : 'Exploring the campus');
      }

      this.syncPlayerView();
      this.npcs.update(delta, this.player, this.activeBuilding);
      audio.update(this.player, time);
      this.effects.update(time, this.cameras.main.worldView, this.activeBuilding);
      if (this.target) this.drawRoute();
    }
  };
}
