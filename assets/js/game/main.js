import { campusMap } from './map.js';
import { createCampusScene } from './campus-scene.js';

const gameArea = document.querySelector('#campus-game');
const status = document.querySelector('#game-status');
const enter = document.querySelector('#enter-building');
const destinations = document.querySelector('#destinations');

const buildingButtons = campusMap.buildings.map(building => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'destination';
  button.disabled = true;

  const code = document.createElement('span');
  code.className = 'building-code';
  code.setAttribute('aria-hidden', 'true');
  code.textContent = building.code;
  const label = document.createElement('span');
  const name = document.createElement('small');
  name.textContent = building.name;
  const title = document.createElement('strong');
  title.textContent = building.page;
  label.append(name, title);
  button.append(code, label);
  destinations.append(button);
  return { button, building };
});

const ui = {
  gameArea,
  status(message) {
    if (status.textContent !== message) status.textContent = message;
  },
  showEntrance(building) {
    enter.hidden = !building;
    if (building) {
      enter.href = building.href;
      enter.textContent = `Enter ${building.name}`;
    } else {
      enter.removeAttribute('href');
    }
  },
  enter() {
    if (!enter.hidden) enter.click();
  },
  ready(walkTo) {
    for (const { button, building } of buildingButtons) {
      button.addEventListener('click', () => {
        walkTo(building);
        gameArea.focus();
      });
      button.disabled = false;
    }
  },
};

const Phaser = globalThis.Phaser;
if (Phaser) {
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: gameArea,
    width: gameArea.clientWidth,
    height: gameArea.clientHeight,
    backgroundColor: '#80945b',
    scale: { mode: Phaser.Scale.RESIZE },
    input: { keyboard: false },
    scene: createCampusScene(Phaser, ui),
  });
  game.events.once(Phaser.Core.Events.READY, () => game.canvas.setAttribute('aria-hidden', 'true'));
} else {
  ui.status('The campus game could not load. Use the navigation to visit portfolio pages.');
}
