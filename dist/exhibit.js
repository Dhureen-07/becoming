'use strict';
(() => {
  const stage = document.querySelector('.stage');
  const get = (selector) => stage.querySelector(selector);
  const gate = get('.gate'),
    rim = get('.edge'),
    mast = get('.mast');
  const gallery = get('.exhibition'),
    enter = get('.enter'),
    tracks = get('.tracks');
  const scenes = Array.from(gallery.children);
  const cuts = Array.from(tracks.querySelectorAll('button'));
  const enabled = matchMedia('(prefers-reduced-motion: no-preference) and (min-height:440px)');
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const ease = (v) => clamp(v) ** 2 * (3 - 2 * clamp(v));
  let width, height, length, horizon, axis, radius;
  let position = 0,
    goal = 0,
    lastTime = 0,
    frame = 0;
  let x = 0,
    y = 0,
    pointerX = 0,
    pointerY = 0;

  // Perspective projection of embers at different distances. No idle animation loop.
  const dust = document.createElement('canvas');
  dust.setAttribute('aria-hidden', 'true');
  get('.vista').insertBefore(dust, mast);
  const ctx = dust.getContext('2d');
  const embers = Array.from({ length: 96 }, (_, i) => ({
    x: Math.cos(i * 4.151) * (0.09 + (i % 9) * 0.065),
    y: Math.sin(i * 2.72) * 0.27 + 0.09,
    depth: 0.5 + ((i * 37) % 97) / 72,
  }));
  function projectEmbers(approach, cx, cy) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = 'round';
    for (const point of embers) {
      const z = point.depth - approach * 1.5;
      if (z < 0.14) continue;
      const u = (point.x * width + x * 12) / z,
        v = (point.y * height + y * 6) / z;
      const streak = 0.002 + (0.038 * approach) / z;
      ctx.lineWidth = Math.min(2, 1 / z);
      ctx.strokeStyle = 'rgba(255,161,74,' + Math.min(0.8, (0.29 + approach * 0.6) / z) + ')';
      ctx.beginPath();
      ctx.moveTo(cx + u, cy + v);
      ctx.lineTo(cx + u * (1 + streak), cy + v * (1 + streak));
      ctx.stroke();
    }
  }
  let focusTarget;
  function render() {
    // The portal centre is measured on the source plate, before camera transforms.
    const enterDepth = clamp(position);
    const approach = ease(enterDepth);
    const zoom = 1 + approach * approach * 2.85;
    const cameraX = (width / 2 - axis) * approach + x * width * 0.009;
    const cameraY = (height / 2 - horizon) * approach + y * height * 0.006;
    const opening = position > 0.27;
    get('.vista').style.visibility = position >= 1 ? 'hidden' : '';
    if (position < 1) {
      projectEmbers(approach, axis + cameraX, horizon + cameraY);
      gate.style.transform = 'translate3d(' + cameraX + 'px,' + cameraY + 'px,0) scale(' + zoom + ')';
      rim.style.transform = 'translateX(' + x * -0.8 + '%) scale(' + (1 + approach * 0.7) + ')';
      mast.style.transform =
        'translate3d(' +
        -x * 0.5 +
        'vw,' +
        (-enterDepth * 44 - y * 0.4) +
        'svh,0) scale(' +
        (1 + 0.58 * enterDepth) +
        ')';
      mast.style.opacity = 1 - ease(position / 0.53);
    }
    enter.style.visibility = position > 0.34 ? 'hidden' : '';
    enter.style.opacity = 1 - ease(position / 0.34);
    tracks.hidden = position < 0.8;
    gallery.style.visibility = opening ? '' : 'hidden';
    if (opening && position < 1) {
      const aperture =
        radius * zoom * ease((position - 0.27) / 0.43) +
        Math.hypot(width, height) * ease((position - 0.65) / 0.35) * 0.56;
      gallery.style.clipPath =
        'circle(' + aperture + 'px at ' + (axis + cameraX) + 'px ' + (horizon + cameraY) + 'px)';
    } else gallery.style.clipPath = 'none';
    scenes.forEach((scene, i) => {
      // Each shot has a dwell, then the next print advances from behind it.
      const arrival = i ? ease((position - i - 0.43) / 0.39) : ease((position - 0.28) / 0.55);
      const departure = i === scenes.length - 1 ? 0 : ease((position - i - 1.39) / 0.42);
      const active = opening && arrival > 0 && departure < 1;
      scene.style.visibility = active ? '' : 'hidden';
      scene.inert = !active || arrival < 0.55 || departure > 0.45;
      cuts[i].style.setProperty('--length', clamp((position - i - 0.69) / 0.7) * 100 + '%');
      if (!active) return;
      const z = (arrival - 1) * 85 + departure * 60;
      const distance = clamp(position - i - 0.65);
      scene.style.transform = 'translate3d(0,0,' + z + 'svh) rotateY(' + (arrival - 1) * 15 + 'deg)';
      scene.style.opacity = Math.min(1, arrival * 2.2) * (1 - departure ** 1.4);
      scene.firstElementChild.style.transform =
        'scale(' + (1.035 + distance * 0.11) + ') translate(' + -x * 0.95 + '%,' + -y * 0.9 + '%)';
      scene.lastElementChild.style.opacity = ease((arrival - 0.44) / 0.5) * (1 - ease(departure / 0.4));
      scene.lastElementChild.style.transform =
        'translate3d(' +
        ((1 - arrival) * 12 + x * 0.4) +
        'vw,' +
        (5 - distance * 6 - 22 * departure) +
        'svh,0)';
    });
  }
  function update(t) {
    const blend = 1 - Math.exp(-Math.min(66, t - lastTime) / 76);
    lastTime = t;
    position += (goal - position) * blend;
    x += (pointerX - x) * blend;
    y += (pointerY - y) * blend;
    const done = Math.abs(goal - position) + Math.abs(x - pointerX) + Math.abs(y - pointerY) < 0.0005;
    if (done) {
      position = goal;
      x = pointerX;
      y = pointerY;
    }
    render();
    if (done && focusTarget && Math.abs(position - focusTarget - 0.24) < 0.02) {
      scenes[focusTarget - 1].querySelector('button').focus({ preventScroll: true });
      focusTarget = 0;
    }
    frame = done ? 0 : requestAnimationFrame(update);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function read() {
    if (!enabled.matches) return;
    const next = clamp(scrollY / length) * 4;
    if (next === goal) return;
    goal = next;
    if (Math.abs(position - goal) > 1.2) position = goal;
    schedule();
  }
  function measure() {
    document.documentElement.classList.toggle('rolling', enabled.matches);
    cancelAnimationFrame(frame);
    frame = 0;
    if (!enabled.matches) {
      [gate, rim, mast, get('.vista'), gallery, enter, ...scenes].forEach((el) =>
        el.removeAttribute('style'),
      );
      dust.hidden = true;
      tracks.hidden = true;
      scenes.forEach((scene) => {
        scene.inert = false;
        for (const el of scene.children) el.removeAttribute('style');
      });
      return;
    }
    height = stage.offsetHeight;
    width = stage.offsetWidth;
    dust.hidden = false;
    dust.width = width;
    dust.height = height;
    length = stage.parentElement.offsetHeight - height;
    gate.style.transform = 'none';
    const box = gate.getBoundingClientRect();
    axis = box.left + box.width * 0.4965;
    horizon = box.top - stage.getBoundingClientRect().top + box.height * 0.696;
    radius = box.width * 0.1425;
    position = goal = clamp(scrollY / length) * 4;
    render();
  }
  function jump(cut) {
    scrollTo({ top: (length * (cut + 0.24)) / 4, behavior: 'smooth' });
  }
  enter.addEventListener('click', (e) => {
    if (!enabled.matches) return;
    e.preventDefault();
    focusTarget = e.detail === 0 ? 1 : 0;
    jump(1);
  });
  cuts.forEach(
    (button) =>
      (button.onclick = (e) => {
        focusTarget = e.detail === 0 ? +button.dataset.cut : 0;
        jump(+button.dataset.cut);
      }),
  );
  stage.addEventListener('pointermove', (e) => {
    if (!enabled.matches || e.pointerType !== 'mouse') return;
    pointerX = e.clientX / width - 0.5;
    pointerY = e.clientY / height - 0.5;
    schedule();
  });
  stage.addEventListener('pointerleave', () => {
    if (!enabled.matches) return;
    pointerX = pointerY = 0;
    schedule();
  });
  addEventListener('scroll', read, { passive: true });
  addEventListener('resize', measure);
  enabled.addEventListener('change', measure);
  measure();
})();
