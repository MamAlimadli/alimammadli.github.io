const directions = {
  Up: [0, -1],
  Down: [0, 1],
  Left: [-1, 0],
  Right: [1, 0],
};

const layouts = {
  beginner: {
    width: 6, height: 5, start: [0, 4], goal: [5, 0],
    walls: [[1, 1], [1, 2], [3, 3], [4, 1], [4, 2]],
  },
  intermediate: {
    width: 7, height: 6, start: [0, 5], goal: [6, 0],
    walls: [[1, 1], [1, 2], [1, 3], [1, 4], [3, 2], [3, 3], [3, 4], [5, 1], [5, 2], [5, 4]],
  },
};

const limit = 28;
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
const cellName = ([x, y]) => `column ${x + 1}, row ${y + 1}`;

export function initBugArena(root) {
  if (!root) return;
  const get = selector => root.querySelector(selector);
  const board = get('[data-board]');
  const level = get('#bug-level');
  const sequence = get('[data-sequence]');
  const empty = get('[data-empty]');
  const status = get('[data-status]');
  const run = get('[data-run]');
  const undo = get('[data-undo]');
  const clear = get('[data-clear]');
  const reset = get('[data-reset]');
  const directionButtons = [...root.querySelectorAll('[data-command]')];

  const marker = document.createElement('span');
  marker.className = 'bug-piece';
  marker.setAttribute('aria-hidden', 'true');

  let layout;
  let position;
  let program = [];
  let running = false;
  let timer;
  let step = 0;

  function describeBoard() {
    board.setAttribute('aria-label', `${layout.width} columns by ${layout.height} rows. Start at ${cellName(layout.start)}. Bug at ${cellName(position)}. Star at ${cellName(layout.goal)}. Obstacles at ${layout.walls.map(cellName).join(' / ')}.`);
  }

  function place(point) {
    position = point;
    marker.style.setProperty('--bug-x', point[0]);
    marker.style.setProperty('--bug-y', point[1]);
    describeBoard();
  }

  function drawBoard() {
    board.style.setProperty('--columns', layout.width);
    board.style.setProperty('--rows', layout.height);
    const tiles = [];
    for (let y = 0; y < layout.height; y++) {
      for (let x = 0; x < layout.width; x++) {
        const tile = document.createElement('span');
        tile.className = 'bug-tile';
        tile.setAttribute('aria-hidden', 'true');
        if (layout.walls.some(wall => same(wall, [x, y]))) tile.classList.add('bug-wall');
        if (same(layout.goal, [x, y])) {
          tile.classList.add('bug-goal');
          tile.textContent = '★';
        }
        tiles.push(tile);
      }
    }
    board.replaceChildren(...tiles, marker);
    place(layout.start);
  }

  function controls() {
    for (const button of directionButtons) button.disabled = running || program.length >= limit;
    level.disabled = running;
    run.disabled = undo.disabled = clear.disabled = running || !program.length;
    board.toggleAttribute('data-running', running);
  }

  function list() {
    sequence.replaceChildren(...program.map(command => {
      const item = document.createElement('li');
      item.textContent = command;
      item.dataset.direction = command;
      return item;
    }));
    empty.hidden = !!program.length;
    controls();
  }

  function stop(message, outcome) {
    clearTimeout(timer);
    running = false;
    controls();
    status.textContent = message;
    status.dataset.outcome = outcome;
  }

  function execute() {
    const command = program[step];
    const [dx, dy] = directions[command];
    const target = [position[0] + dx, position[1] + dy];
    const current = sequence.children[step];
    sequence.querySelector('[aria-current]')?.removeAttribute('aria-current');
    current.setAttribute('aria-current', 'step');

    if (target[0] < 0 || target[1] < 0 || target[0] >= layout.width || target[1] >= layout.height ||
        layout.walls.some(wall => same(wall, target))) {
      stop(`Step ${step + 1} (${command}) is blocked. Edit the program and try again.`, 'failure');
      return;
    }

    place(target);
    step++;
    timer = setTimeout(() => {
      if (same(layout.goal, position)) stop(`Success! The bug reached the star in ${step} steps.`, 'success');
      else if (step === program.length) stop('The program ended before the star. Add more directions and try again.', 'failure');
      else execute();
    }, 290);
  }

  function resetBoard(message) {
    stop(message, 'neutral');
    layout = layouts[level.value];
    program = [];
    drawBoard();
    list();
  }

  for (const button of directionButtons) {
    button.addEventListener('click', () => {
      if (running || program.length >= limit) return;
      program.push(button.dataset.command);
      list();
    });
  }
  undo.addEventListener('click', () => { program.pop(); list(); });
  clear.addEventListener('click', () => { program = []; list(); });
  level.addEventListener('change', () => resetBoard('Level changed. Build a program for this route.'));
  reset.addEventListener('click', () => resetBoard('Reset complete. Add directions to start a new program.'));
  run.addEventListener('click', () => {
    if (running || !program.length) return;
    place(layout.start);
    running = true;
    step = 0;
    list();
    status.textContent = 'Running the program…';
    status.dataset.outcome = 'neutral';
    timer = setTimeout(execute, 240);
  });
  window.addEventListener('pagehide', () => {
    if (running) stop('Program paused. Run it again to start from the beginning.', 'neutral');
  });

  resetBoard('Build a program to reach the star.');
  get('[data-lab-fallback]').hidden = true;
  get('[data-lab-content]').hidden = false;
}
