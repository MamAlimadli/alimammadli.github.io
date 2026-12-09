export function createGuardInteraction(gameArea) {
  const panel = document.querySelector('#guard-interaction');
  const button = panel.querySelector('button');
  const bubble = panel.querySelector('#guard-dialogue');
  const listeners = new AbortController();

  function close() {
    bubble.hidden = true;
    button.setAttribute('aria-expanded', 'false');
  }

  function toggle() {
    if (panel.hidden) return false;
    bubble.hidden = !bubble.hidden;
    button.setAttribute('aria-expanded', String(!bubble.hidden));
    return true;
  }

  button.addEventListener('click', toggle, { signal: listeners.signal });
  button.addEventListener('keydown', event => {
    if (event.key.toLowerCase() !== 'e') return;
    event.preventDefault();
    if (!event.repeat) toggle();
  }, { signal: listeners.signal });

  return {
    toggle,
    update(nearby) {
      if (panel.hidden === !nearby) return;
      if (!nearby) {
        if (panel.contains(document.activeElement)) gameArea.focus({ preventScroll: true });
        close();
      }
      panel.hidden = !nearby;
    },
    destroy() {
      listeners.abort();
      close();
      panel.hidden = true;
    },
  };
}
