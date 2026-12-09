export function initRobotLab(root) {
  if (!root) return;
  const get = selector => root.querySelector(selector);
  const field = get('[data-field]');
  const route = get('[data-route]');
  const robot = get('[data-robot]');
  const drive = get('[data-drive]');
  const speed = get('#robot-speed');
  const speedValue = get('[data-speed-value]');
  const left = get('[data-left]');
  const right = get('[data-right]');
  const sensor = get('[data-sensor]');
  const laps = get('[data-laps]');
  const status = get('[data-status]');
  get('[data-lab-content]').hidden = false;
  const lapLength = route.getTotalLength();
  const nominalSpeed = 118;

  let mode = 'ready';
  let inView = false;
  let progress = 0;
  let lapCount = 0;
  let frame = null;
  let lastTime = null;

  function setText(element, value) {
    if (element.textContent !== value) element.textContent = value;
  }

  function pointAt(distance) {
    return route.getPointAtLength((distance + lapLength) % lapLength);
  }

  function draw(active) {
    const point = pointAt(progress);
    const before = pointAt(progress - 2);
    const after = pointAt(progress + 2);
    const angle = Math.atan2(after.y - before.y, after.x - before.x);
    robot.style.left = `${point.x / 6}%`;
    robot.style.top = `${point.y / 3.3}%`;
    robot.style.setProperty('--heading', `${angle}rad`);
    const corner = Math.abs(Math.sin(2 * angle)) > 0.065;
    const forward = active ? 'Forward' : 'Stopped';
    setText(left, forward);
    setText(right, active && corner ? 'Turning' : forward);
    const reading = active ? (corner ? 'Corner detected' : 'Track edge detected') : (mode === 'ready' ? 'Ready' : 'On hold');
    setText(sensor, reading);
  }

  function animate(time) {
    frame = null;
    if (lastTime !== null) {
      const delta = Math.min((time - lastTime) / 1000, 0.06);
      progress += delta * nominalSpeed * Number(speed.value);
      if (progress >= lapLength) {
        progress -= lapLength;
        lapCount++;
        laps.textContent = lapCount;
        status.textContent = `Lap ${lapCount} complete.`;
      }
    }
    lastTime = time;
    draw(true);
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    const active = mode === 'running' && inView && !document.hidden;
    field.toggleAttribute('data-moving', active);
    if (active) {
      if (frame === null) frame = requestAnimationFrame(animate);
    } else {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = lastTime = null;
      draw(false);
    }
  }

  drive.addEventListener('click', () => {
    const pause = mode === 'running';
    mode = pause ? 'paused' : 'running';
    drive.textContent = pause ? 'Resume' : 'Pause';
    status.textContent = pause ? 'Simulation paused.' : 'Robot following the track.';
    sync();
  });

  get('[data-reset]').addEventListener('click', () => {
    mode = 'ready';
    progress = lapCount = 0;
    laps.textContent = '0';
    speed.value = '1';
    speedValue.value = '1×';
    drive.textContent = 'Start';
    status.textContent = 'Ready at the start line.';
    sync();
  });

  speed.addEventListener('input', () => {
    speedValue.value = `${speed.value}×`;
  });

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  }, { threshold: 0.1 });

  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pagehide', () => {
    inView = false;
    observer.disconnect();
    sync();
  });
  window.addEventListener('pageshow', () => observer.observe(field));

  get('[data-lab-fallback]').hidden = true;
  draw(false);
  observer.observe(field);
}
