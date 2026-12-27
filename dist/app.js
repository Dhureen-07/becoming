'use strict';
const $ = (sel) => document.querySelector(sel);
const all = (sel) => Array.from(document.querySelectorAll(sel));
const github = 'https://github.com/Dhureen-07/';
const projects = [
  [
    'KAAVAL',
    'Applied AI',
    'A multilingual workflow for turning handwritten reports into searchable text and draft documents.',
    'A handwritten report in Kannada can require transcription, translation and cross-referencing before anyone can act on it.',
    'I worked on the AI workflow for handwriting recognition, Kannada–English translation, retrieval and FIR drafting. The result is a draft for human review.',
    'TrOCR · NLLB-200 · Python · Next.js · RAG',
    'Public safety prototype',
    'KAAVAL',
  ],
  [
    'The Living Library',
    'Spatial web',
    'A browser-based study space where readers can move through shelves and inspect books.',
    'A search box works well if you know the title. I wanted readers to discover subjects by browsing neighbouring shelves.',
    'I designed and built the room, camera controls and book interactions. The browser draws the room in WebGL and offers a reduced-motion entry. The shelves are simulated and independent of the official NIE catalogue.',
    'WebGL · JavaScript · Spatial navigation',
    'Independent project',
    'living-library-preview',
    'https://dhureen-07.github.io/living-library-preview/',
  ],
  [
    'BatchUp',
    'Student software',
    'A student platform prototype bringing study planning, notes and mentorship into one place.',
    'Notes, mentoring and career planning often live in different tools. How might a student move between them in one session?',
    'I built the app and its navigation across study, career and prototype screens. I explored Gemini integration in the AI Studio project. It is a prototype with illustrative content.',
    'React · TypeScript · Gemini',
    'Independent prototype',
    'Batchup',
  ],
  [
    'Agri Drone',
    'Agriculture',
    'An agricultural dashboard concept for drone missions and crop analytics.',
    'A drone mission and the crop information it produces need to make sense together.',
    'I collaborated on the agricultural drone concept. The repository covers the application side, including an AI Studio interface for mission control. Flight hardware and field performance are outside this demonstration.',
    'AI Studio · Node.js · Gemini',
    'Team concept',
    'Agri-drone',
  ],
  [
    'LIC Experiments',
    'Electronics',
    'A common-source amplifier studied under a 0.4 mW power constraint.',
    'An amplifier needs a stable operating point before you can assess its response to a changing signal.',
    'I designed and simulated a TSMC 180 nm CMOS stage. I used DC analysis to examine bias, transient analysis to compare input and output, and an AC sweep to study frequency response.',
    'LTspice · CMOS · Analog simulation',
    'Independent simulation',
    'LIC-Experiments',
  ],
  [
    'ML Best Repos',
    'ML resources',
    'A curated path through open-source machine learning tools.',
    'Moving from classical models to deep learning means choosing among hundreds of libraries and examples.',
    'I organised existing projects by learning area, from scikit-learn to PyTorch and transformer libraries. My contribution is curation. The libraries belong to their respective authors.',
    'Machine learning · Deep learning · Transformers',
    'Independent collection',
    'ml-best-repos',
  ],
  [
    'BatchUp Glassflow',
    'Interface design',
    'An exploration of transitions and navigation across a student platform.',
    'How can a student switch between a note, a mentor and a project without losing their place?',
    'I developed the interface and route structure, using separate views for notes, mentors, careers and prototyping. This version is kept private.',
    'React · TypeScript · React Router',
    'Independent interface study',
  ],
  [
    'Carvel',
    'Team software',
    'A collaborative build spanning the user interface, database and machine learning.',
    'This team project involved coordinating how the frontend and database work together.',
    'I contributed to frontend development, managed database work and helped with selected machine learning components. The broader system was a team effort.',
    'Frontend · Databases · Machine learning',
    'Team contribution',
  ],
  [
    'Solar monitoring',
    'Embedded systems',
    'A low-cost sensing concept for rural solar installations.',
    'How can a small installation collect the measurements needed to investigate a drop in solar output?',
    'I designed a prototype concept using an ESP32, INA219 voltage and current sensing, and a DS18B20 temperature sensor. The design focuses on data collection. Predictive maintenance remains a future goal.',
    'ESP32 · INA219 · DS18B20 · TP4056',
    'Parivarthan 2026 · Team BLADE',
  ],
];
const certs = [
  [
    54,
    'GenAI Powered Data Analytics',
    'Tata · Forage',
    'Virtual job simulation',
    'Practised risk profiling, delinquency prediction and communicating a collections strategy in a simulated business setting.',
  ],
  [
    58,
    'Introduction to Internet of Things',
    'IIT Bombay · Coursera',
    'Online course',
    'An introduction to connected devices. My solar concept explores a related question about collecting measurements from sensors.',
    '6SCVDQVZ7YBL',
  ],
  [
    53,
    'AI Fundamentals',
    'Google · Coursera',
    'Online course',
    'Foundations for thinking about what AI tools can do and where people need to check their output.',
    'SQB2QPBB3I50',
  ],
  [
    51,
    'Google Prompting Essentials',
    'Google · Coursera',
    'Online course',
    'A structured introduction to describing a task, adding context and refining prompts.',
    'C117Q8DXM1QI',
  ],
  [
    57,
    'Fundamentals of Semiconductor Characterization',
    'Arizona State University · Coursera',
    'Online course',
    'A foundation in electronic device characteristics that complements my CMOS simulation work.',
    'FWL701ELEHG5',
  ],
  [
    59,
    'Principles and Technologies of 5G Mobile Networks',
    'LearnQuest · Coursera',
    'Online course',
    'An introduction to the principles and technologies behind fifth-generation mobile networks.',
    'V3WYFXWP6AFB',
  ],
  [
    55,
    'SkillQuest — Generative AI Literacy',
    'Simplilearn SkillUp',
    'Assessment',
    'A foundational assessment of generative AI literacy.',
  ],
  [
    56,
    'Teamwork Skills',
    'University of Colorado Boulder · Coursera',
    'Online course',
    'Communicating effectively in groups, a skill I also practise in event teams and collaborative projects.',
    'YHWSFE167GAU',
  ],
  [
    52,
    'First Trainings Contest Webinar',
    'Internshala',
    'Participation',
    'Participation in a Student Partner training webinar.',
  ],
];
const skills = [
  [
    'Applied AI',
    49,
    48,
    'I work with text extraction, translation and retrieval. In KAAVAL, a person can review the draft produced by the pipeline.',
    [0, 2, 5],
    [0, 2, 3],
  ],
  [
    'Software',
    26,
    13,
    'I build browser interfaces with React and TypeScript, and use WebGL when navigating a space is part of the experience.',
    [1, 2, 6, 7],
    [],
  ],
  [
    'Electronics',
    77,
    20,
    'I use simulation to understand circuit behaviour before moving to hardware. My amplifier study compares bias and frequency response.',
    [4],
    [4],
  ],
  [
    'IoT',
    19,
    72,
    'I work with ESP32 sensor interfaces. My solar concept brings current, voltage and temperature readings together.',
    [8],
    [1, 5],
  ],
  [
    'Teamwork',
    69,
    84,
    'I have contributed to software teams and coordinated volunteers. I focus on making my part of the build clear to the people working alongside me.',
    [3, 7],
    [7],
  ],
];
const modal = $('#detail'),
  inside = $('#inside');
function show(tag, title, html) {
  inside.innerHTML =
    '<div class="eyebrow">' + tag + '</div><h2 id="dialogTitle">' + title + '</h2>' + html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  $('.close').focus({ preventScroll: true });
}
$('.close').onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    modal.close();
};
const storageKey = 'dp.explored.v1';
let explored = new Set();
try {
  explored = new Set(
    JSON.parse(localStorage.getItem(storageKey) || '[]').filter(
      (i) => Number.isInteger(i) && projects[i],
    ),
  );
} catch {}
function progress() {
  $('#progress').textContent = explored.size + ' / ' + projects.length;
  try {
    localStorage.setItem(storageKey, JSON.stringify([...explored]));
  } catch {}
}
progress();
const jump = (i) => '<button class="jump" data-project="' + i + '">' + projects[i][0] + '</button>';
function project(i, back = '') {
  const [title, category, desc, problem, role, tools, status, repo, demo] = projects[i];
  explored.add(i);
  progress();
  show(
    status,
    title,
    '<p>' +
      desc +
      '</p><h3>The question</h3><p>' +
      problem +
      '</p><h3>My contribution</h3><p>' +
      role +
      '</p><h3>Technical focus</h3><p>' +
      tools +
      '</p><div class="actions">' +
      (demo ? '<a class="pill dark" href="' + demo + '">Launch preview</a>' : '') +
      (repo ? '<a class="pill light" href="' + github + repo + '">View on GitHub</a>' : '') +
      '</div>' +
      back,
  );
}
function log() {
  const complete = explored.size === projects.length;
  show(
    'Discovery log',
    complete ? 'Collection complete' : 'Projects explored',
    '<p>' +
      explored.size +
      ' of ' +
      projects.length +
      ' project stories opened in this browser.</p>' +
      projects
        .map((p, i) => '<div>' + (explored.has(i) ? '✓ Visited · ' : 'Explore · ') + jump(i) + '</div>')
        .join('') +
      '<button class="pill light" id="reset">Reset progress</button>',
  );
  $('#reset').onclick = () => {
    explored.clear();
    progress();
    log();
  };
}
$('#log').onclick = log;
function recruiter() {
  show(
    'Recruiter view',
    'DHUREEN P',
    '<p><b>AI/ML &amp; software engineering internships</b><br>Mysuru, India · ECE at NIE Mysuru · Class of 2028 · CGPA 8.5/10</p><div class="actions"><a class="pill dark" href="https://dhureen-p.workspace-068979.chatgpt.site/#recruiter">View résumé</a><a class="pill light" href="https://dhureen-p.workspace-068979.chatgpt.site/#contact">Contact Dhureen</a></div><h3>What I can contribute</h3><p>Prototype multilingual document workflows, build interactive web applications and integrate sensors for data collection.</p><h3>Selected work</h3>' +
      [0, 1, 4].map((i) => '<p>' + jump(i) + '<br>' + projects[i][2] + '</p>').join('') +
      '<h3>Technical skills</h3><p>Python, TypeScript, React, Next.js, OCR, RAG, ESP32, C/C++ and LTspice.</p><h3>Experience &amp; learning</h3><p>Event programming at NIE IEEE, media and visuals at Anvaya, and technical committee work at Deccterous. Coursework includes IIT Bombay IoT and Google AI Fundamentals, alongside a Tata virtual job simulation.</p><a href="' +
      github +
      '">GitHub</a> <a href="https://www.linkedin.com/in/dhureen-p-447679315/">LinkedIn</a> <a href="#archive" id="openarchive">Credentials</a>',
  );
  $('#openarchive').onclick = () => modal.close();
}
all('[data-recruit]').forEach((el) => (el.onclick = recruiter));
document.addEventListener('click', (e) => {
  const p = e.target.closest('[data-project]'),
    c = e.target.closest('[data-cert]');
  if (p) {
    const from = modal.open ? ($('#reset') ? 'log' : 'recruit') : '';
    project(
      +p.dataset.project,
      from
        ? '<button id="return" class="jump">Return to ' +
            (from === 'log' ? 'discovery log' : 'recruiter view') +
            '</button>'
        : '',
    );
    if (from) $('#return').onclick = from === 'log' ? log : recruiter;
  }
  if (c) {
    const [id, title, issuer, type, desc, key] = certs[+c.dataset.cert];
    show(
      type,
      title,
      '<p><b>' +
        issuer +
        '</b></p><p>' +
        desc +
        '</p><img src="assets/credentials/' +
        id +
        '.jpg" alt="' +
        title +
        ' credential for Dhureen P"><a href="assets/credentials/' +
        id +
        '.jpg" target="_blank" rel="noopener">View full size</a> ' +
        (key ? '<a href="https://coursera.org/verify/' + key + '">Verify on Coursera</a>' : ''),
    );
  }
});
function archive(full) {
  $('#more').setAttribute('aria-expanded', full);
  $('#more').textContent = full ? 'Show featured credentials' : 'Show all 9 credentials';
  $('#certs').innerHTML = certs
    .slice(0, full ? 9 : 3)
    .map(
      ([id, title, issuer, type], i) =>
        '<button class="item" data-cert="' +
        i +
        '"><img loading="lazy" src="assets/credentials/' +
        id +
        '.jpg" alt=""><b>' +
        title +
        '</b><small>' +
        issuer +
        '<br>' +
        type +
        '</small><strong aria-hidden="true">+</strong></button>',
    )
    .join('');
}
archive(false);
$('#more').onclick = () => {
  const full = $('#more').getAttribute('aria-expanded') === 'true';
  archive(!full);
  if (full) $('#archive').scrollIntoView();
  else all('.item')[3].focus();
};
function skill(i) {
  all('#map button').forEach((el, k) => el.setAttribute('aria-pressed', k === i));
  const [name, , , desc, work, credentials] = skills[i];
  $('#evidence').innerHTML =
    '<h3>' +
    name +
    '</h3><p>' +
    desc +
    '</p><div class="evidenceLinks">' +
    work.map(jump).join('') +
    credentials.map((c) => '<button data-cert="' + c + '">' + certs[c][1] + '</button>').join('') +
    '</div>';
}
$('#map').innerHTML =
  '<svg aria-hidden="true" viewBox="0 0 300 200"><g fill="none" stroke="#34342d55" stroke-width=".65"><ellipse cx="146" cy="97" rx="124" ry="74" transform="rotate(-17 146 97)"/><ellipse cx="146" cy="97" rx="105" ry="64" transform="rotate(43 146 97)"/><path d="M78 26 147 96 231 40M57 144 147 96 207 168"/></g><g fill="#fc5314"><circle cx="112" cy="61" r="3"/><circle cx="187" cy="69" r="3"/><circle cx="98" cy="122" r="3"/><circle cx="177" cy="132" r="3"/></g></svg>' +
  skills
    .map(([n, x, y]) => '<button style="left:' + x + '%;top:' + y + '%">' + n + '</button>')
    .join('');
all('#map button').forEach((b, i) => (b.onclick = () => skill(i)));
skill(0);

// Procedural line studies. Each project has its own profile, palette and camera.
function study(i) {
  const colors = [
    '#ff5e1e',
    '#c0b0ff',
    '#ffba65',
    '#badd69',
    '#ff683c',
    '#91a4ff',
    '#63cacc',
    '#fc773f',
    '#f9b524',
  ];
  const lines = [];
  const { sin, cos, PI } = Math;
  for (let n = 0; n < 88; n++) {
    const t = n / 87,
      pts = [];
    for (let j = 0; j <= 120; j++) {
      const a = (j / 120) * PI * 2,
        x = j / 60 - 1;
      let r = 106 + 31 * sin(3 * a + 5 * t) + 15 * cos(5 * a + t * 5),
        u = r * cos(a) * 1.36 + 180 * t - 90,
        v = r * sin(a) + 24 * sin(t * 6);
      if (i === 1) {
        u = Math.sign(cos(a)) * Math.abs(cos(a)) ** 0.2 * (70 + t * 55) + t * 294 - 147;
        v = Math.sign(sin(a)) * Math.abs(sin(a)) ** 0.2 * (60 + t * 52) + sin(t * 6) * 23;
      }
      if (i === 2 || i === 6) {
        u = 222 * x + 74 * t - 37;
        v = 155 * t - 77 + 67 * sin(4 * x + 3 * t + i) * cos(x + 2 * t) + 22 * cos(x * 8 + 3 * t);
      }
      if (i === 3) {
        u = 257 * x;
        v = t * 184 - 60 - 118 * Math.exp(-10 * (x + 0.48 - t) ** 2) + 24 * sin(6 * x + t * 9);
      }
      if (i === 4) {
        u = x * 254;
        v = 104 * sin(x * 10 + t * 3) * (t + 0.1) + 32 * t - 16;
      }
      if (i === 5 || i === 7) {
        u = 195 * cos(a * 2 + t * 4) * cos(a) + 42 * cos(t * 6);
        v = 105 * sin(3 * a + t * 5) + 27 * cos(a);
      }
      if (i === 8) {
        u = 108 * cos(a) * (0.28 + t) + 138 * t - 69;
        v = 108 * sin(a) * (0.28 + t);
      }
      pts.push((320 + u).toFixed(1) + ',' + (175 + v).toFixed(1));
    }
    lines.push(
      '<polyline points="' +
        pts.join(' ') +
        '" stroke="' +
        (n % 17 === 0 ? '#fff7ed' : colors[i]) +
        '" fill="none" stroke-width="1" opacity="' +
        (0.36 + t * 0.6) +
        '"/>',
    );
  }
  return (
    '<svg aria-hidden="true" viewBox="0 0 640 350"><g transform="rotate(-13 320 175)">' +
    lines.join('') +
    '</g></svg>'
  );
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
function feature(i) {
  const p = projects[i];
  $('#art').innerHTML = study(i);
  $('#featurecopy').innerHTML =
    '<h3>' +
    p[0] +
    '</h3><p>' +
    p[2] +
    '</p><button class="pill" data-project="' +
    i +
    '">Explore project</button>';
  all('.project').forEach((b, k) => b.setAttribute('aria-pressed', i === k));
  if (!reduceMotion.matches)
    $('#art svg').animate(
      [
        { opacity: 0, transform: 'translateY(6%) scale(.94)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 420, easing: 'ease-out' },
    );
}
$('#list').innerHTML = projects
  .map(
    ([n, c]) =>
      '<button class="project"><span>' +
      n +
      '</span><small>' +
      c +
      '</small><strong aria-hidden="true">+</strong></button>',
  )
  .join('');
all('.project').forEach((b, i) => {
  b.onpointerenter = (e) => {
    if (!modal.open && e.pointerType === 'mouse' && b.getAttribute('aria-pressed') !== 'true')
      feature(i);
  };
  b.onclick = () => {
    feature(i);
    project(i);
  };
});
feature(0);

function city(state) {
  const pieces = [],
    lit = state === 0 ? '#aee3d8' : '#ff692d';
  for (let a = 0; a < 10; a++)
    for (let b = 0; b < 10; b++) {
      let x = 300 + (a - b) * 28,
        y = 118 + (a + b) * 14;
      let row = a === 3 || b === 6 || b === 2;
      const affected = (state === 1 && a >= 4) || (state === 2 && b >= 5);
      pieces.push(
        '<path fill="' +
          (row ? (affected ? lit : '#565955') : '#2a2c29') +
          '" d="M' +
          x +
          ' ' +
          (y - 13) +
          'l26 13-26 13-26-13Z"/>',
      );
      if (row || (a * 3 + b) % 7 === 3) continue;
      let h = 14 + ((a * 71 + b * 147) % 81);
      let face = affected ? '#382b24' : '#535650',
        wall = affected ? '#241f1d' : '#363934';
      pieces.push(
        '<g transform="translate(' +
          x +
          ' ' +
          y +
          ')"><path fill="' +
          face +
          '" d="M0 10l-20-10v-' +
          h +
          'l20 10Z"/><path fill="' +
          wall +
          '" d="M0 10l20-10v-' +
          h +
          'l-20 10Z"/><path fill="' +
          (affected ? '#9b482b' : '#999a92') +
          '" d="M0 ' +
          (10 - h) +
          'l20-10-20-10-20 10Z"/>',
      );
      for (let j = 0; j < h - 12; j += 10)
        pieces.push(
          '<path stroke="' +
            (affected ? '#1e1e1b' : '#d3e5df') +
            '" opacity=".66" stroke-width="2" stroke-dasharray="3 3" d="M-17 ' +
            (-j - 5) +
            'l15 7"/>',
        );
      pieces.push('</g>');
    }
  $('#city').innerHTML = '<svg viewBox="0 0 600 435" aria-hidden="true">' + pieces.join('') + '</svg>';
  $('#scenario').textContent = [
    'Power reaches the pumping station. Drainage is active and both road corridors are open.',
    'A power cut stops the pumps. Without backup power, standing water could close the highlighted roads.',
    'Water blocks a road and limits access to the affected blocks. A repair crew would need a different route.',
  ][state];
  all('#switches button').forEach((btn, k) => btn.setAttribute('aria-pressed', state === k));
  if (!reduceMotion.matches)
    $('#city').animate(
      [
        { opacity: 0.45, transform: 'translateY(7px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 350 },
    );
}
all('#switches button').forEach((b, i) => (b.onclick = () => city(i)));
city(0);
let audio;
const mute = document.createElement('button');
mute.id = 'mute';
mute.textContent = 'Mute sound';
mute.hidden = true;
mute.onclick = () => $('#sound').click();
document.body.append(mute);
let soundVisible = true;
new IntersectionObserver(([entry]) => {
  soundVisible = entry.isIntersecting;
  mute.hidden = soundVisible || $('#sound').getAttribute('aria-pressed') !== 'true';
}).observe($('#sound'));
$('#sound').onclick = async function () {
  if (!audio) {
    audio = new AudioContext();
    const level = audio.createGain();
    level.gain.value = 0;
    level.connect(audio.destination);
    [110, 164.81, 220.16, 277.18, 329.63].forEach((hz, i) => {
      const tone = audio.createOscillator(),
        lfo = audio.createOscillator(),
        depth = audio.createGain(),
        amp = audio.createGain();
      tone.frequency.value = hz;
      lfo.frequency.value = 0.047 + i * 0.016;
      depth.gain.value = 0.055;
      amp.gain.value = 0.085;
      lfo.connect(depth).connect(amp.gain);
      tone.connect(amp).connect(level);
      tone.start();
      lfo.start();
    });
    level.gain.setTargetAtTime(0.21, audio.currentTime, 0.42);
  }
  const play = this.getAttribute('aria-pressed') !== 'true';
  if (play) await audio.resume();
  else await audio.suspend();
  this.setAttribute('aria-pressed', play);
  mute.hidden = soundVisible || !play;
};
const menu = $('#menu'),
  nav = $('#nav');
function toggle(on) {
  nav.classList.toggle('open', on);
  menu.setAttribute('aria-expanded', on);
}
menu.onclick = () => {
  toggle(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus({ preventScroll: true });
};
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false);
    menu.focus();
  }
});
const links = all('#nav a'),
  sections = links.map((a) => $(a.hash));
function highlight() {
  let i = sections.findLastIndex((el) => el.getBoundingClientRect().top < innerHeight * 0.43);
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) i = links.length - 1;
  links.forEach((a, k) => {
    if (k === i && !a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'location');
    else if (k !== i) a.removeAttribute('aria-current');
  });
  nav.classList.toggle('pinned', scrollY > 85);
  document.querySelector('header').classList.toggle('stuck', scrollY > 85);
}
addEventListener('scroll', highlight, { passive: true });
highlight();

// A stable entry point for hiring teams coming from the repository.
function openRecruiterLink() {
  if (location.hash === '#recruiter' && !modal.open) recruiter();
}
addEventListener('hashchange', openRecruiterLink);
modal.addEventListener('close', () => {
  if (location.hash === '#recruiter') history.replaceState(null, '', location.pathname + location.search);
});
openRecruiterLink();
