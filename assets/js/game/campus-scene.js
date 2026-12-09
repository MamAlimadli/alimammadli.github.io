import { campusMap, cameraConfig, playerConfig } from './map.js';
import { paintCampus } from './campus-art.js';
import { createTerrain } from './terrain.js';
import { createPathfinder } from './pathfinder.js';
import { Player } from './player.js';
import { createPlayerSprite, updatePlayerSprite } from './player-art.js';

const controls = {
  arrowleft: [-1, 0], a: [-1, 0],
  arrowright: [1, 0], d: [1, 0],
  arrowup: [0, -1], w: [0, -1],
  arrowdown: [0, 1], s: [0, 1],
};

function distance(from, to) {
  return Math.hypot(from.x - to.x, from.y - to.y);
}

export function createCampusScene(Phaser, ui) {
  return class CampusScene extends Phaser.Scene {
    keys = new Set();
    activeBuilding = null;
    target = null;
    targetBuilding = null;

    preload() {
      if (campusMap.background) this.load.image('campus-photo', campusMap.background);
    }

    create() {
      if (this.textures.exists('campus-photo')) {
        this.add.image(0, 0, 'campus-photo').setOrigin(0).setDisplaySize(campusMap.width, campusMap.height);
      } else {
        const texture = this.textures.createCanvas('campus-environment', campusMap.width, campusMap.height);
        paintCampus(texture.getContext(), campusMap);
        texture.refresh();
        this.add.image(0, 0, 'campus-environment').setOrigin(0);
      }

      const terrain = createTerrain(campusMap, playerConfig.radius);
      this.findPath = createPathfinder(campusMap, terrain);
      this.player = new Player(campusMap.spawn, playerConfig, terrain);
      this.routeVisual = this.add.graphics().setDepth(1);
      this.createMarkers();
      this.shadow = this.add.ellipse(this.player.x, this.player.y, 25, 10, 0x213c33, 0.45).setDepth(4);
      this.sprite = createPlayerSprite(this, playerConfig).setPosition(this.player.x, this.player.y);
      this.configureCamera();
      this.configureControls();

      ui.ready(building => this.walkTo(building.entrance, building));
      ui.status('Main entrance');
    }

    configureCamera() {
      const camera = this.cameras.main;
      camera.setBounds(0, 0, campusMap.width, campusMap.height);
      const fit = ({ width, height }) => {
        // Leave some campus beyond the camera at both narrow and wide sizes.
        const zoom = Phaser.Math.Clamp(Math.max(width / 1110, height / 740), cameraConfig.minZoom, cameraConfig.maxZoom);
        camera.setZoom(zoom);
        camera.centerOn(this.player.x, this.player.y);
      };
      fit(this.scale.gameSize);
      camera.startFollow(this.sprite, false, cameraConfig.followSmoothing, cameraConfig.followSmoothing);
      this.scale.on(Phaser.Scale.Events.RESIZE, fit);
      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.scale.off(Phaser.Scale.Events.RESIZE, fit));
    }

    createMarkers() {
      this.markers = campusMap.buildings.map(building => {
        const { x, y } = building.entrance;
        this.add.circle(x, y, 11, 0x204c3d).setStrokeStyle(2, 0xffeccc).setDepth(2);
        this.add.circle(x, y, 3, 0xf9e9ba).setDepth(2);
        const label = this.add.text(x, y - 19, building.name, {
          color: '#fff9e8',
          backgroundColor: '#1a4439',
          fontFamily: 'system-ui, sans-serif',
          fontSize: '16px',
          fontStyle: 'bold',
          padding: { x: 9, y: 5 },
        }).setOrigin(0.5, 1).setDepth(3);

        return { building, label };
      });
    }

    configureControls() {
      const { gameArea } = ui;
      const keyDown = event => {
        const key = event.key.toLowerCase();
        if (key === 'enter' && !event.repeat && this.activeBuilding) {
          event.preventDefault();
          ui.enter();
        }
        if (!Object.hasOwn(controls, key)) return;
        event.preventDefault();
        this.keys.add(key);
      };
      const keyUp = event => this.keys.delete(event.key.toLowerCase());
      const clearKeys = () => this.keys.clear();

      gameArea.addEventListener('keydown', keyDown);
      gameArea.addEventListener('keyup', keyUp);
      gameArea.addEventListener('blur', clearKeys);
      window.addEventListener('blur', clearKeys);

      this.input.on(Phaser.Input.Events.POINTER_DOWN, pointer => {
        if (pointer.rightButtonDown() || pointer.middleButtonDown()) return;
        gameArea.focus({ preventScroll: true });
        const point = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        const marker = this.markers.find(({ building, label }) =>
          label.getBounds().contains(point.x, point.y) || distance(building.entrance, point) <= 13
        );
        this.walkTo(marker ? marker.building.entrance : point, marker?.building);
      });

      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
        gameArea.removeEventListener('keydown', keyDown);
        gameArea.removeEventListener('keyup', keyUp);
        gameArea.removeEventListener('blur', clearKeys);
        window.removeEventListener('blur', clearKeys);
      });
    }

    walkTo(point, building) {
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
      ui.status(building ? `Walking to ${building.name}` : 'Walking to your destination');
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

    update(_, delta) {
      let inputX = 0;
      let inputY = 0;
      for (const key of this.keys) {
        inputX += controls[key][0];
        inputY += controls[key][1];
      }
      this.player.update(delta, Math.sign(inputX), Math.sign(inputY));

      if (this.target && !this.player.route.length) {
        const interrupted = inputX || inputY;
        this.target = null;
        this.targetBuilding = null;
        ui.status(interrupted ? 'Exploring the campus' : 'Destination reached');
      }

      const nearby = this.targetBuilding ? null : campusMap.buildings.find(
        building => distance(this.player, building.entrance) <= building.radius
      ) ?? null;
      if (nearby !== this.activeBuilding) {
        this.activeBuilding = nearby;
        ui.showEntrance(nearby);
        if (!this.target) ui.status(nearby ? `${nearby.name} entrance` : 'Exploring the campus');
      }

      this.shadow.setPosition(this.player.x, this.player.y);
      updatePlayerSprite(this.sprite, this.player);
      this.drawRoute();
    }
  };
}
