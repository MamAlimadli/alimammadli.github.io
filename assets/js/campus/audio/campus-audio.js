const assets = {
  wind: 'ambient/wind.wav',
  fountain: 'ambient/fountain.wav',
  bird: 'ambient/bird.wav',
  footstep: 'effects/footstep.wav',
};

const levels = { wind: 0.03, fountain: 0.08, bird: 0.18, footstep: 0.15 };
const fountainRange = 153;
const fadeOutMs = 180;

function approach(param, value, context, seconds = 0.05) {
  const now = context.currentTime;
  param.cancelScheduledValues(now);
  param.setTargetAtTime(value, now, seconds);
}

export class CampusAudio {
  context = null;
  enabled = false;
  foreground = !document.hidden;
  volume = 0.65;
  lastFootstep = -Infinity;
  lastPositionUpdate = -Infinity;

  constructor(fountain) {
    this.fountain = fountain;
  }

  async setEnabled(enabled) {
    this.enabled = enabled;
    if (!enabled) {
      this.refresh();
      return;
    }

    try {
      if (!this.context) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.context = new AudioContext();
        this.master = this.context.createGain();
        this.master.gain.value = 0;
        this.master.connect(this.context.destination);
      }
      clearTimeout(this.pauseTimer);
      // Request playback inside the button handler before loading any files.
      await Promise.all([this.context.resume(), this.load()]);
      this.refresh();
    } catch (error) {
      this.enabled = false;
      this.refresh();
      throw error;
    }
  }

  load() {
    this.loading ??= Promise.all(Object.entries(assets).map(async ([key, file]) => {
      const url = new URL(`../../../audio/${file}`, import.meta.url);
      const response = await fetch(url);
      if (!response.ok) throw new Error('Campus audio could not load');
      return [key, await this.context.decodeAudioData(await response.arrayBuffer())];
    })).then(entries => {
      this.buffers = Object.fromEntries(entries);
    }).catch(error => {
      this.loading = null;
      throw error;
    });
    return this.loading;
  }

  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.isPlaying()) approach(this.master.gain, this.volume, this.context);
  }

  setForeground(visible, immediate = false) {
    this.foreground = visible;
    if (!this.context) return;

    if (!visible && immediate) {
      this.stopNow();
    } else if (visible && this.enabled) {
      clearTimeout(this.pauseTimer);
      this.context.resume().then(() => this.refresh(), () => {});
    } else {
      this.refresh();
    }
  }

  isPlaying() {
    return this.enabled && this.foreground && !!this.ambience && this.context.state === 'running';
  }

  refresh() {
    if (!this.context) return;
    clearTimeout(this.pauseTimer);
    if (this.enabled && this.foreground && this.context.state === 'running') {
      if (!this.buffers) return;
      this.ambience ??= {
        wind: this.play('wind', levels.wind, true),
        fountain: this.play('fountain', 0, true),
      };
      this.setFountainLevel();
      approach(this.master.gain, this.volume, this.context);
      if (!this.birdTimer) this.scheduleBird(3 + Math.random() * 3);
      return;
    }

    clearTimeout(this.birdTimer);
    this.birdTimer = null;
    this.stopFootstep();
    const gain = this.master.gain;
    const now = this.context.currentTime;
    const current = gain.value;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(current, now);
    gain.linearRampToValueAtTime(0, now + 0.13);
    this.pauseTimer = setTimeout(() => this.stopNow(), fadeOutMs);
  }

  play(key, level, loop = false, rate = 1) {
    const source = this.context.createBufferSource();
    const gain = this.context.createGain();
    source.buffer = this.buffers[key];
    source.loop = loop;
    source.playbackRate.value = rate;
    gain.gain.value = level;
    source.connect(gain);
    gain.connect(this.master);
    source.addEventListener('ended', () => {
      source.disconnect();
      gain.disconnect();
    }, { once: true });
    source.start();
    return { source, gain };
  }

  scheduleBird(seconds) {
    this.birdTimer = setTimeout(() => {
      this.birdTimer = null;
      if (!this.isPlaying()) return;
      const bird = this.play('bird', levels.bird * (0.84 + Math.random() * 0.16), false, 0.9 + Math.random() * 0.18);
      this.bird = bird;
      bird.source.addEventListener('ended', () => {
        if (this.bird === bird) this.bird = null;
      }, { once: true });
      this.scheduleBird(9 + Math.random() * 12);
    }, seconds * 1000);
  }

  setFountainLevel() {
    if (!this.position || !this.ambience) return;
    const distance = Math.hypot(this.position.x - this.fountain.x, this.position.y - this.fountain.y);
    const proximity = Math.max(0, 1 - distance / fountainRange);
    const level = levels.fountain * proximity * proximity * (3 - 2 * proximity);
    approach(this.ambience.fountain.gain.gain, level, this.context, 0.12);
  }

  update(player, time) {
    this.position = player;
    if (!player.moving) this.stopFootstep();
    if (!this.isPlaying() || time - this.lastPositionUpdate < 70) return;
    this.lastPositionUpdate = time;
    this.setFountainLevel();
  }

  footstep() {
    if (!this.isPlaying() || this.step) return;
    const now = this.context.currentTime;
    if (now - this.lastFootstep < 0.19) return;
    this.lastFootstep = now;
    const step = this.play('footstep', levels.footstep * (0.88 + Math.random() * 0.15), false, 0.93 + Math.random() * 0.14);
    this.step = step;
    step.source.addEventListener('ended', () => {
      if (this.step === step) this.step = null;
    }, { once: true });
  }

  stopFootstep() {
    if (!this.step) return;
    const { source, gain } = this.step;
    this.step = null;
    approach(gain.gain, 0, this.context, 0.003);
    source.stop(this.context.currentTime + 0.012);
  }

  stopNow() {
    if (!this.context) return;
    clearTimeout(this.pauseTimer);
    clearTimeout(this.birdTimer);
    this.birdTimer = null;
    const now = this.context.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(0, now);
    for (const voice of [this.ambience?.wind, this.ambience?.fountain, this.bird, this.step]) {
      voice?.source.stop();
    }
    this.ambience = null;
    this.bird = null;
    this.step = null;
    this.lastFootstep = -Infinity;
    if (this.context.state === 'running') this.context.suspend().catch(() => {});
  }

  dispose() {
    this.enabled = false;
    this.foreground = false;
    this.stopNow();
    this.context?.close().catch(() => {});
  }
}
