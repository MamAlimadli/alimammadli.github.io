import { campusMap } from './world/map.js';
import { createCampusScene } from './campus-scene.js';
import { CampusAudio } from './audio/campus-audio.js';
import { bindSoundControls } from './audio/campus-sound-controls.js';
import { bindCampusHelp } from '../ui/campus-help.js';

const gameArea = document.querySelector('#campus-game');
const helpPanel = bindCampusHelp(campusMap.buildings, gameArea);
const status = document.querySelector('#game-status');
const statusPanel = status.closest('.campus-hud');
let statusTimer;
const enter = document.querySelector('#enter-building');
const entrancePanel = document.querySelector('#entrance-panel');
const entranceName = document.querySelector('#entrance-name');
const entrancePage = document.querySelector('#entrance-page');
const menu = document.querySelector('.portfolio-menu');
const soundMenu = document.querySelector('.sound-menu');
const destinations = document.querySelector('#destinations');

const walkButtons = campusMap.buildings.map(building => {
  const row = document.createElement('div');
  row.className = 'menu-row';
  const link = document.createElement('a');
  link.className = 'page-link';
  link.href = building.href;
  link.textContent = building.page;
  const walk = document.createElement('button');
  walk.type = 'button';
  walk.className = 'walk-button';
  walk.textContent = 'Walk';
  walk.setAttribute('aria-label', `Walk to ${building.name}`);
  walk.disabled = true;
  row.append(link, walk);
  destinations.append(row);
  return { walk, building };
});

const menus = [menu, soundMenu];
document.addEventListener('pointerdown', event => {
  for (const panel of menus) {
    if (panel.open && !panel.contains(event.target)) panel.open = false;
  }
});
for (const panel of menus) {
  panel.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !panel.open) return;
    panel.open = false;
    panel.querySelector('summary').focus();
  });
}

const ui = {
  gameArea,
  isHelpOpen: () => helpPanel.open,
  status(message, persistent = false) {
    if (status.textContent !== message) status.textContent = message;
    clearTimeout(statusTimer);
    statusPanel.dataset.visible = 'true';
    if (!persistent) {
      statusTimer = setTimeout(() => { statusPanel.dataset.visible = 'false'; }, 3600);
    }
  },
  showEntrance(building) {
    if (building) {
      entranceName.textContent = building.name;
      entrancePage.textContent = building.page;
      enter.href = building.href;
      enter.setAttribute('aria-label', `Enter ${building.name}`);
    } else {
      enter.removeAttribute('href');
    }
    entrancePanel.hidden = !building;
  },
  enter() {
    if (!entrancePanel.hidden) enter.click();
  },
  ready(walkTo, savePosition) {
    enter.addEventListener('click', savePosition);
    for (const { walk, building } of walkButtons) {
      walk.addEventListener('click', () => {
        menu.open = false;
        walkTo(building);
        gameArea.focus({ preventScroll: true });
      });
      walk.disabled = false;
    }
    helpPanel.showWelcome();
  },
};

const Phaser = globalThis.Phaser;
if (Phaser) {
  const fountain = campusMap.props.find(prop => prop.texture === 'fountain');
  const audio = new CampusAudio(fountain);
  const disposeAudio = bindSoundControls(audio, soundMenu);
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: gameArea,
    width: gameArea.clientWidth,
    height: gameArea.clientHeight,
    backgroundColor: '#455e33',
    pixelArt: true,
    scale: { mode: Phaser.Scale.NONE },
    input: { keyboard: false },
    audio: { noAudio: true },
    scene: createCampusScene(Phaser, ui, audio),
  });
  game.events.once(Phaser.Core.Events.READY, () => {
    game.canvas.setAttribute('aria-hidden', 'true');
    const sizeObserver = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = gameArea;
      if (width > 0 && height > 0 && (width !== game.scale.width || height !== game.scale.height)) {
        game.scale.resize(width, height);
      }
    });
    sizeObserver.observe(gameArea);
    game.events.once(Phaser.Core.Events.DESTROY, () => {
      sizeObserver.disconnect();
      clearTimeout(statusTimer);
      disposeAudio();
    });
  });
} else {
  soundMenu.hidden = true;
  ui.status('The campus game could not load. The Portfolio menu is available.', true);
}
