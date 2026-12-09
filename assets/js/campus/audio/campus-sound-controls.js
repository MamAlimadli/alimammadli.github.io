const volumeKey = 'ada-campus-volume';

function readVolume() {
  try {
    const saved = localStorage.getItem(volumeKey);
    if (saved !== null && /^\d{1,3}$/.test(saved)) return Math.min(100, Number(saved));
  } catch {
    // Sound also works when preferences cannot be saved.
  }
  return 65;
}

export function bindSoundControls(audio, panel) {
  const toggle = panel.querySelector('#sound-toggle');
  const status = panel.querySelector('#sound-status');
  const volume = panel.querySelector('#sound-volume');
  const amount = panel.querySelector('#sound-volume-value');
  const message = panel.querySelector('#sound-message');
  const lifecycle = new AbortController();
  const { signal } = lifecycle;

  function renderVolume(value) {
    amount.value = `${value}%`;
    volume.setAttribute('aria-valuetext', `${value} percent`);
    audio.setVolume(value / 100);
  }

  function renderSound() {
    status.textContent = audio.enabled ? 'Sound on' : 'Sound off';
    toggle.textContent = audio.enabled ? 'Mute sound' : 'Enable sound';
  }

  volume.value = readVolume();
  renderVolume(Number(volume.value));
  volume.addEventListener('input', () => {
    const value = Number(volume.value);
    renderVolume(value);
    try {
      localStorage.setItem(volumeKey, String(value));
    } catch {
      // Use the new volume for the current visit.
    }
  }, { signal });

  toggle.addEventListener('click', async () => {
    // aria-disabled keeps the user's keyboard focus on the control during loading.
    if (toggle.getAttribute('aria-disabled') === 'true') return;
    toggle.setAttribute('aria-disabled', 'true');
    message.hidden = true;

    const enable = !audio.enabled;
    if (enable) status.textContent = 'Loading sound…';
    try {
      await audio.setEnabled(enable);
    } catch {
      message.textContent = 'Sound couldn’t start. Try again.';
      message.hidden = false;
    } finally {
      renderSound();
      toggle.removeAttribute('aria-disabled');
    }
  }, { signal });

  document.addEventListener('visibilitychange', () => audio.setForeground(!document.hidden), { signal });
  window.addEventListener('pagehide', () => audio.setForeground(false, true), { signal });
  window.addEventListener('pageshow', () => audio.setForeground(!document.hidden), { signal });

  return () => {
    lifecycle.abort();
    audio.dispose();
  };
}
