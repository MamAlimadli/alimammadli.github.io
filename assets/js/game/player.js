export class Player {
  constructor(spawn, config, terrain) {
    this.x = spawn.x;
    this.y = spawn.y;
    this.config = config;
    this.terrain = terrain;
    this.direction = 'down';
    this.moving = false;
    this.route = [];
  }

  follow(route) {
    this.route = route;
  }

  face(dx, dy) {
    if (Math.abs(dx) > Math.abs(dy)) {
      this.direction = dx > 0 ? 'right' : 'left';
    } else {
      this.direction = dy > 0 ? 'down' : 'up';
    }
  }

  moveTo(x, y) {
    if (x === this.x && y === this.y) return;
    this.face(x - this.x, y - this.y);
    this.x = x;
    this.y = y;
    this.moving = true;
  }

  update(delta, inputX = 0, inputY = 0) {
    this.moving = false;
    let remaining = this.config.speed * Math.min(delta, 50) / 1000;

    if (inputX || inputY) {
      this.route = [];
      const step = remaining / Math.hypot(inputX, inputY);
      const target = { x: this.x + inputX * step, y: this.y + inputY * step };
      const horizontal = { x: target.x, y: this.y };
      const vertical = { x: this.x, y: target.y };
      for (const point of [target, horizontal, vertical]) {
        if (this.terrain.canTravel(this, point) && (point.x !== this.x || point.y !== this.y)) {
          this.moveTo(point.x, point.y);
          return;
        }
      }
      this.face(inputX, inputY);
      return;
    }

    while (remaining > 0 && this.route.length) {
      const target = this.route[0];
      const dx = target.x - this.x;
      const dy = target.y - this.y;
      const distance = Math.hypot(dx, dy);
      if (distance <= remaining) {
        this.moveTo(target.x, target.y);
        this.route.shift();
        remaining -= distance;
      } else {
        const progress = remaining / distance;
        this.moveTo(this.x + dx * progress, this.y + dy * progress);
        break;
      }
    }
  }
}
