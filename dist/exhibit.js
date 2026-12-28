'use strict';
(() => {
  const stage = document.querySelector('.stage');
  const get = (selector) => stage.querySelector(selector);
  const gate = get('.gate'),
    mast = get('.mast');
  const gallery = get('.exhibition'),
    enter = get('.enter'),
    tracks = get('.tracks');
  const scenes = Array.from(gallery.children);
  const cuts = Array.from(tracks.querySelectorAll('[data-cut]'));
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

  let dusk = Number(document.documentElement.dataset.theme === 'dark'),
    desired = dusk;
  addEventListener('atelierlight', () => {
    desired = Number(document.documentElement.dataset.theme === 'dark');
    if (!renderer) dusk = desired;
    else schedule();
  });
  const models = Array.from(stage.querySelectorAll('.model'));
  const inspection = [0, 0, 0, 0];
  const targets = inspection.slice();
  const notes = [
    [
      'Separate sheets',
      'TrOCR reads handwriting. NLLB translates the text. A person checks the draft.',
    ],
    [
      'Pull a book',
      'The camera moves through simulated shelves. Selecting a book brings it closer for inspection.',
    ],
    [
      'Trace the signal',
      'A common-source stage inverts the input. The orange curve illustrates a signal, not measured data.',
    ],
  ];
  let focusTarget,
    renderer,
    loading,
    unavailable,
    activeModel = -1,
    angle = 0,
    targetAngle = 0;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  function retire() {
    canvas.remove();
    renderer?.dispose();
    renderer = null;
    activeModel = -1;
  }
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    retire();
  });
  function paint(index) {
    if (!enabled.matches || document.hidden || index < 0 || scrollY > length + height * 0.5) {
      if (renderer) retire();
      return;
    }
    if (!renderer || !models[index]) return;
    if (activeModel !== index) {
      activeModel = index;
      models[index].append(canvas);
    }
    const moving =
      frame &&
      (position !== goal ||
        x !== pointerX ||
        y !== pointerY ||
        angle !== targetAngle ||
        dusk !== desired ||
        inspection[index] !== targets[index]);
    const size = Math.min(
      moving ? (innerWidth < 700 ? 350 : index === 2 ? 400 : 540) : Infinity,
      innerWidth < 700 ? 460 : 820,
      Math.ceil(models[index].offsetWidth * Math.min(1.4, devicePixelRatio)),
    );

    renderer.draw(
      index,
      (index === 0 ? angle : 0) + x * 0.76 + (position - index) * 0.42,
      y * 0.6,
      size,
      inspection[index],
      dusk,
    );
  }
  async function activate() {
    if (unavailable || renderer || loading || !enabled.matches || navigator.connection?.saveData)
      return;
    loading = true;
    try {
      if (
        !canvas.getContext('webgl2', { alpha: true, antialias: true, preserveDrawingBuffer: false })
      ) {
        unavailable = true;
        return;
      }
      const lib = await import('./studio.js');
      if (enabled.matches && scrollY < length + height * 0.5 && !document.hidden) {
        renderer = lib.studio(canvas);
        schedule();
      }
    } catch {
      retire();
    } finally {
      loading = false;
    }
  }
  models.forEach((model, i) => {
    model.onclick = () => {
      if (i) scenes[i - 1].querySelector('.legend button').click();
      else {
        targetAngle += 0.62;
        model.style.setProperty('--turn', targetAngle + 'rad');
        activate();
        schedule();
      }
    };
    model.onpointerenter = activate;
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      retire();
      lastTime = 0;
    }
  });
  enabled.addEventListener('change', retire);
  const stops = ['kaaval', 'library', 'lic'];
  function openStop(i) {
    if (enabled.matches) {
      activate();
      jump(i + 1);
    } else scenes[i].scrollIntoView();
  }
  stops.forEach((name, i) => {
    const legend = scenes[i].lastElementChild;
    const description = legend.querySelector('p:not(.caption)');
    const original = description.textContent.trim();
    description.setAttribute('aria-live', 'polite');
    const inspect = document.createElement('button');
    inspect.className = 'inspect';
    inspect.setAttribute('aria-pressed', 'false');
    inspect.textContent = notes[i][0] + ' +';
    inspect.onclick = () => {
      const show = !targets[i + 1];
      targets[i + 1] = Number(show);
      description.textContent = show ? notes[i][1] : original;
      inspect.textContent = show ? 'Back to overview −' : notes[i][0] + ' +';
      inspect.setAttribute('aria-pressed', show);
      activate();
      schedule();
    };
    scenes[i].id = 'tour-' + name;
    const link = document.createElement('a');
    link.href = '#tour-' + name;
    link.textContent = 'Link to stop';
    link.className = 'permalink';
    scenes[i].lastElementChild.append(link, inspect);
  });
  function follow() {
    const index = stops.findIndex((s) => location.hash === '#tour-' + s);
    if (index >= 0) openStop(index);
  }
  addEventListener('hashchange', follow);
  get('#prev').onclick = () =>
    position < 1.65 ? scrollTo({ top: 0, behavior: 'smooth' }) : jump(Math.floor(position - 0.6));
  get('#next').onclick = () =>
    position > 2.65
      ? document.querySelector('#work').scrollIntoView()
      : jump(Math.floor(position + 1.4));
  let start;
  gallery.addEventListener('touchstart', (e) => (start = e.touches[0]), { passive: true });
  gallery.addEventListener(
    'touchend',
    (e) => {
      if (!start || !enabled.matches) return;
      const end = e.changedTouches[0],
        dx = end.clientX - start.clientX;
      if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 2)
        get(dx < 0 ? '#next' : '#prev').click();
      start = null;
    },
    { passive: true },
  );
  let paintedPosition = -1;
  function render() {
    paintedPosition = position;
    // The aperture follows the niche as it moves to centre.
    const enterDepth = clamp(position);
    const approach = ease(enterDepth);
    const zoom = 1 + approach * approach * 2.85;
    const cameraX = (width / 2 - axis) * approach;
    const cameraY = (height / 2 - horizon) * approach;
    const opening = position > 0.27;
    mast.inert = position > 0.34;
    gate.inert = position > 0.34;
    get('.vista').style.visibility = position >= 1 ? 'hidden' : '';
    if (position < 1) {
      gate.style.transform =
        'translate3d(' + cameraX + 'px,' + cameraY + 'px,0) scale(' + zoom + ')';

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
    document.body.classList.toggle('in-tour', !tracks.hidden && scrollY < length + height * 0.55);
    const activeIndex = Math.min(3, Math.floor(position + 0.4));
    stage.style.setProperty('--sun', 58 + approach * 10 + '%');
    paint(activeIndex);
    cuts.forEach((cut, i) => cut.setAttribute('aria-pressed', activeIndex === i + 1));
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
      scene.style.setProperty('--drift', x * 1.2 + (arrival - 1) * 10 + '%');
      const z = (arrival - 1) * 85 + departure * 60;
      const distance = clamp(position - i - 0.65);
      scene.style.transform =
        'translate3d(0,0,' + z + 'svh) rotateY(' + (arrival - 1) * 15 + 'deg)';
      scene.style.opacity = Math.min(1, arrival * 2.2) * (1 - departure ** 1.4);
      scene.firstElementChild.style.transform =
        'scale(' + (1.035 + distance * 0.11) + ') translate(' + -x * 0.95 + '%,' + -y * 0.9 + '%)';
      scene.lastElementChild.style.opacity =
        ease((arrival - 0.44) / 0.5) * (1 - ease(departure / 0.4));
      scene.lastElementChild.style.transform =
        'translate3d(' +
        ((1 - arrival) * 12 + x * 0.4) +
        'vw,' +
        (5 - distance * 6 - 22 * departure) +
        'svh,0)';
    });
  }
  // Exact critically damped response. Carry velocity through reversals on any refresh rate.
  function spring(ms) {
    let speed = 0;
    return (value, target, dt) => {
      const offset = value - target;
      const decay = Math.exp(-dt / ms);
      const travel = (speed + offset / ms) * dt;
      speed = (speed - travel / ms) * decay;
      const next = (offset + travel) * decay;
      if (Math.abs(next) + Math.abs(speed * ms) < 0.0002) {
        speed = 0;
        return target;
      }
      return target + next;
    };
  }
  const turn = spring(68);
  const followX = spring(34);
  const followY = spring(34);
  const inspectMotion = inspection.map(() => spring(46));
  function update(t) {
    const dt = lastTime ? Math.min(40, t - lastTime) : 16;
    const blend = 1 - Math.exp(-dt / 70);
    const previous = position;
    angle = turn(angle, targetAngle, dt);
    lastTime = t;
    position += (goal - position) * blend;
    x = followX(x, pointerX, dt);
    y = followY(y, pointerY, dt);
    for (let i = 1; i < 4; i++) {
      inspection[i] = inspectMotion[i](inspection[i], targets[i], dt);
    }
    dusk += (desired - dusk) * blend;
    if (Math.abs(dusk - desired) < 0.002) dusk = desired;
    const done =
      angle === targetAngle &&
      dusk === desired &&
      inspection.every((v, i) => v === targets[i]) &&
      x === pointerX &&
      y === pointerY &&
      Math.abs(goal - position) < 0.0005;
    if (done) {
      position = goal;
      x = pointerX;
      y = pointerY;
    }
    // Pointer-only frames update the light and mesh without repainting the entire gallery.
    if (
      renderer &&
      paintedPosition === position &&
      previous === position &&
      goal === position &&
      activeModel >= 0
    )
      paint(activeModel);
    else render();
    if (done) lastTime = 0;
    if (done && focusTarget && Math.abs(position - focusTarget - 0.24) < 0.02) {
      scenes[focusTarget - 1].querySelector('button').focus({ preventScroll: true });
      focusTarget = 0;
    }
    frame = done ? 0 : requestAnimationFrame(update);
  }
  function schedule() {
    if (enabled.matches && !frame) frame = requestAnimationFrame(update);
  }
  function read() {
    if (!enabled.matches) return;
    const next = clamp(scrollY / length) * 4;
    if (scrollY > length + height * 0.5) {
      document.body.classList.remove('in-tour');
      if (renderer) retire();
    }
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
      [gate, mast, get('.vista'), gallery, enter, ...scenes].forEach((el) =>
        el.removeAttribute('style'),
      );
      retire();
      mast.inert = gate.inert = false;
      tracks.hidden = true;
      document.body.classList.remove('in-tour');
      scenes.forEach((scene) => {
        scene.inert = false;
        for (const el of scene.children) el.removeAttribute('style');
      });
      return;
    }

    height = stage.offsetHeight;
    width = stage.offsetWidth;
    length = stage.parentElement.offsetHeight - height;
    gate.style.transform = 'none';
    const box = gate.getBoundingClientRect();
    axis = box.left + box.width * 0.5;
    horizon = box.top - stage.getBoundingClientRect().top + box.height * 0.5;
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
    activate();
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
    if (!enabled.matches || position >= 4) return;
    if (e.pointerType === 'touch') activate();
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
  const observer = new IntersectionObserver(([entry]) => {
    document.body.classList.toggle('reading', !entry.isIntersecting);
  });
  observer.observe(stage.parentElement);
  measure();
  follow();
})();
