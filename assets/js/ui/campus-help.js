const storageKey = 'ada-campus-guide-shown';

export function bindCampusHelp(buildings, gameArea) {
  const dialog = document.querySelector('#campus-guide');
  const help = document.querySelector('#campus-help');
  const directory = document.querySelector('#guide-destinations');
  let reopened = false;

  for (const { name, page } of buildings) {
    const item = document.createElement('div');
    const building = document.createElement('dt');
    const destination = document.createElement('dd');
    building.textContent = name;
    destination.textContent = page;
    item.append(building, destination);
    directory.append(item);
  }

  function open(fromHelp) {
    if (dialog.open) return;
    reopened = fromHelp;
    dialog.returnValue = '';
    dialog.showModal();
    dialog.scrollTop = 0;
    try {
      sessionStorage.setItem(storageKey, '1');
    } catch {
      // The controls remain available when browser storage is disabled.
    }
  }

  help.addEventListener('click', () => open(true));
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    const target = reopened && dialog.returnValue !== 'explore' ? help : gameArea;
    target.focus({ preventScroll: true });
  });

  return {
    get open() { return dialog.open; },
    showWelcome() {
      try {
        if (sessionStorage.getItem(storageKey)) return;
      } catch {
        // Show the guide when the browser cannot remember earlier visits.
      }
      open(false);
    },
  };
}
