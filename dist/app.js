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
// Review points explain the engineering constraints, without implying test results.
const walkthroughs = [
  [
    'Read',
    'Translate',
    'Review',
    'TrOCR extracts handwriting. A misread name can survive translation.',
    'NLLB-200 translates between Kannada and English. Keep the source available to check ambiguous terms.',
    'Retrieval supplies context for a draft FIR. A reviewer needs to check the facts against the report.',
  ],
  [
    'Navigate',
    'Browse',
    'Inspect',
    'A first-person camera makes position part of the interface. Reduced motion offers a gentler entrance.',
    'Simulated shelves put related subjects side by side. This helps a reader who has no exact title in mind.',
    'Opening a book separates inspecting a selection from moving through the room. The collection is simulated.',
  ],
  [
    'Study',
    'Mentors',
    'Careers',
    'The React prototype groups study planning and notes in one place.',
    'Mentorship gives students a route from independent study to seeking guidance.',
    'Career screens extend that path. The sample content illustrates navigation, without promising placements.',
  ],
  [
    'Mission',
    'Crops',
    'Limits',
    'The team concept starts with an operator planning a drone mission.',
    'The interface brings crop information into the same workflow.',
    'An AI Studio prototype can explore a screen flow. Validating a diagnosis would require field observations.',
  ],
  [
    'DC bias',
    'Transient',
    'AC sweep',
    'Set the operating point first. The 0.4 mW budget limits the available bias current.',
    'Compare input and output over time to look for inversion and clipping.',
    'Sweep frequency to examine gain and bandwidth. These are simulation steps, with no bench measurements claimed.',
  ],
  [
    'Basics',
    'Networks',
    'Language',
    'Start with scikit-learn to compare classical models.',
    'Move to PyTorch for neural networks. The collection links to upstream projects.',
    'Transformer libraries provide a route into language models. The work here is selection and organisation.',
  ],
  [
    'Notes',
    'Mentors',
    'Routes',
    'Notes give students a starting point in this interface study.',
    'A separate mentor view keeps guidance distinct from study material.',
    'React Router separates the views. The design question is how to return without losing context.',
  ],
  [
    'Interface',
    'Data',
    'ML',
    'My role included frontend development within a larger team.',
    'I also worked on the database side of the application.',
    'My ML contribution covered selected components. The project remains a team effort.',
  ],
  [
    'Sense',
    'Collect',
    'Evaluate',
    'An INA219 measures voltage and current. A DS18B20 adds temperature context.',
    'The proposed ESP32 gathers readings from both sensors for a rural installation.',
    'These signals could help investigate a drop in output. Prediction would require historical fault data.',
  ],
];
function walkthrough(i) {
  const data = walkthroughs[i];
  return (
    '<h3>Engineering notes</h3><div class="steps">' +
    data
      .slice(0, 3)
      .map((label, k) => `<button aria-pressed="${k === 0}">${label}</button>`)
      .join('') +
    '</div><p id="insight" aria-live="polite">' +
    data[3] +
    '</p>'
  );
}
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
  [64, 'Claude 101', 'Anthropic', 'Online course', 'An introduction to working with Claude.'],
  [
    65,
    'Introduction to Prompt Engineering for Generative AI',
    'LinkedIn Learning',
    'Online course',
    'Completed on 23 March 2025. The course covered AI prompting and prompt engineering.',
  ],
  [
    63,
    'Datathon 2026',
    'Karnataka State Police',
    'Participation',
    'I participated in the Karnataka State Police Datathon 2026 and successfully submitted my entry.',
  ],
];
// Rank the gallery independently of the stable indices used by skills and related projects.
const archiveOrder = [11, 0, 1, 2, 9, 10, 3, 6, 4, 5, 7, 8];
const skills = [
  [
    'Applied AI',
    49,
    48,
    'I work with text extraction, translation and retrieval. In KAAVAL, a person can review the draft produced by the pipeline.',
    [0, 2, 5],
    [0, 2, 3, 9, 10],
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
  [
    'Research',
    82,
    53,
    'My proposed digital twin connects power, drainage and roads. Explore the fixed assumptions behind the city illustration.',
    [],
    [],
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
// Subjects describe learning topics and related applications, not new qualifications.
const connections = [
  [
    'Artificial intelligence|Machine learning',
    5,
    'Risk analysis and model evaluation connect to the learning resources in this collection.',
  ],
  [
    'IoT|Embedded systems',
    8,
    'The solar concept places voltage, current and temperature sensing on an ESP32.',
  ],
  [
    'Artificial intelligence|Machine learning',
    0,
    'Handwriting recognition needs a reviewer when a name is ambiguous.',
  ],
  [
    'Artificial intelligence|Software',
    2,
    'The student prototype explores giving Gemini a task and context.',
  ],
  ['Electronics', 4, 'A transistor’s operating point determines how the simulated stage responds.'],
  [
    'Electronics|Communications',
    8,
    'Remote sensing raises a connectivity question. The concept does not specify a 5G deployment.',
  ],
  [
    'Artificial intelligence',
    0,
    'Drafting is one part of the pipeline. Human review remains essential.',
  ],
  [
    'Professional development',
    7,
    'Carvel involved shared responsibilities across frontend, data and ML.',
  ],
  [
    'Professional development',
    3,
    'The drone concept is another setting for communicating work within a team.',
  ],
  ['Artificial intelligence', 5, 'Explore a collection of tools for learning about models.'],
  [
    'Artificial intelligence|Software',
    2,
    'Compare prompting concepts with the AI Studio prototype.',
  ],
  [
    'Professional development',
    0,
    'Explore another public safety topic. This link does not identify a competition submission.',
  ],
];
function progress() {
  all('.project').forEach((b, i) => b.classList.toggle('visited', explored.has(i)));
  // The closing drawing is assembled from one tilted loop per visited case.
  $('.orbit').innerHTML =
    '<svg viewBox="-155 -155 310 310">' +
    projects
      .map(
        (p, i) => `<ellipse rx="143" ry="73" transform="rotate(${i * 20})"
      stroke="${explored.has(i) ? '#a2400b' : '#755c4340'}"
      stroke-width="${explored.has(i) ? 1.6 : 0.75}"/>`,
      )
      .join('') +
    '</svg>';
  all('.item').forEach((b) =>
    b.classList.toggle('connected', explored.has(connections[+b.dataset.cert][1])),
  );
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
      '</p>' +
      walkthrough(i) +
      '<h3>The question</h3><p>' +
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
  all('.steps button').forEach(
    (btn, k) =>
      (btn.onclick = () => {
        all('.steps button').forEach((b) => b.setAttribute('aria-pressed', b === btn));
        $('#insight').textContent = walkthroughs[i][3 + k];
        $('.steps').style.setProperty('--step', k);
        if (!reduceMotion.matches)
          $('#insight').animate(
            [
              { opacity: 0.35, translate: '0 5px' },
              { opacity: 1, translate: '0 0' },
            ],
            { duration: 255 },
          );
      }),
  );
}
function log() {
  const complete = explored.size === projects.length;
  const linked = connections.filter(([, i]) => explored.has(i)).length;
  show(
    'Discovery log',
    complete ? 'Collection complete' : 'Projects explored',
    '<p>' +
      explored.size +
      ' of ' +
      projects.length +
      ' project stories opened in this browser.</p><p>' +
      linked +
      ' related credentials marked in the archive.</p>' +
      (complete
        ? '<p>You’ve visited every project. All nine rings at the horizon are now lit. <a id="horizon" href="#contact">Visit the horizon</a></p>'
        : '') +
      projects
        .map(
          (p, i) =>
            '<div>' + (explored.has(i) ? '✓ Visited · ' : 'Explore · ') + jump(i) + '</div>',
        )
        .join('') +
      '<button class="pill light" id="reset">Reset progress</button>',
  );
  if (complete) $('#horizon').onclick = () => modal.close();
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
all('[data-recruit]').forEach(
  (el) =>
    (el.onclick = () => {
      if (el.closest('nav')) {
        toggle(false);
        menu.focus({ preventScroll: true });
      }
      recruiter();
    }),
);
document.addEventListener('click', (e) => {
  const p = e.target.closest('[data-project]'),
    c = e.target.closest('[data-cert]');
  if (p) {
    const origin = p.dataset.origin;
    const from =
      origin !== undefined ? 'credential' : modal.open ? ($('#reset') ? 'log' : 'recruit') : '';
    project(
      +p.dataset.project,
      from
        ? '<button id="return" class="jump">Return to ' +
            (from === 'credential'
              ? 'credential'
              : from === 'log'
                ? 'discovery log'
                : 'recruiter view') +
            '</button>'
        : '',
    );
    if (from)
      $('#return').onclick =
        from === 'credential' ? () => credential(+origin) : from === 'log' ? log : recruiter;
  }
  if (c) {
    const rect = c.getBoundingClientRect();
    credential(+c.dataset.cert);
    if (
      !reduceMotion.matches &&
      rect.top < innerHeight &&
      rect.bottom > 0 &&
      c.classList.contains('item')
    ) {
      const end = modal.getBoundingClientRect();
      const dx = rect.left + rect.width / 2 - end.left - end.width / 2;
      const dy = rect.top + rect.height / 2 - end.top - end.height / 2;
      modal.animate(
        [
          { translate: dx * 0.26 + 'px ' + dy * 0.26 + 'px', scale: 0.84, opacity: 0.3 },
          { translate: '0 0', scale: 1, opacity: 1 },
        ],
        { duration: 390, easing: 'cubic-bezier(.2,.78,.24,1)' },
      );
    }
  }
});
function credential(i) {
  const [id, title, issuer, type, desc, key] = certs[i];
  const [topics, related, reason] = connections[i];
  const print = id
    ? `<div class="print"><img src="assets/credentials/${id}.jpg" alt="${title} credential for Dhureen P"></div>
 <div class="zoom"><button class="light" aria-pressed="false">Zoom in</button>
 <a href="assets/credentials/${id}.jpg" target="_blank" rel="noopener">Full image ↗</a></div>`
    : '<p>Public record · Image unavailable</p>';
  show(
    type,
    title,
    `<p><b>${issuer}</b></p>${print}
 <p>${desc}</p>${key ? '<a href="https://coursera.org/verify/' + key + '">' + (i === 3 ? 'Coursera record ↗ (details unconfirmed)' : 'Verify on Coursera ↗') + '</a>' : ''}
 <h3>Related work</h3><p>${reason}</p>
 <button class="jump" data-project="${related}" data-origin="${i}">${projects[related][0]} ↗</button>
 <p class="topics">${topics.replaceAll('|', ' · ')}</p>`,
  );
  const zoom = $('.zoom button');
  if (zoom)
    zoom.onclick = () => {
      const sheet = $('.print');
      const on = sheet.classList.toggle('magnified');
      zoom.textContent = on ? 'Fit image' : 'Zoom in';
      zoom.setAttribute('aria-pressed', on);
      sheet.tabIndex = on ? 0 : -1;
      if (on) {
        sheet.scrollLeft = (sheet.scrollWidth - sheet.clientWidth) / 2;
        sheet.focus({ preventScroll: true });
      }
    };
}
const kind = $('#kind'),
  subject = $('#subject'),
  wall = $('#certs');
for (const type of new Set(certs.map((c) => c[3]))) kind.add(new Option(type, type));
for (const topic of new Set(connections.flatMap((c) => c[0].split('|'))))
  subject.add(new Option(topic, topic));
kind.onchange = subject.onchange = () => archive(!!(kind.value || subject.value));
function archive(full) {
  const filtering = !!(kind.value || subject.value);
  $('#more').hidden = filtering;
  $('#more').setAttribute('aria-expanded', full);
  $('#more').textContent = full
    ? 'Show featured credentials'
    : 'Show all ' + certs.length + ' credentials';
  wall.innerHTML = archiveOrder
    .slice(0, full ? certs.length : 3)
    .map((i) => {
      const [id, title, issuer, type] = certs[i];
      if (
        (kind.value && kind.value !== type) ||
        (subject.value && !connections[i][0].split('|').includes(subject.value))
      )
        return '';
      const art = id
        ? '<img loading="lazy" src="assets/credentials/' + id + '.jpg" alt="">'
        : '<span class="seal">Text record</span>';
      return `<button class="item" data-cert="${i}"><span class="mount">${art}</span>
   <b>${title}</b><small>${issuer}<br>${type}</small><strong aria-hidden="true">+</strong></button>`;
    })
    .join('');
  all('.item').forEach((b) =>
    b.classList.toggle('connected', explored.has(connections[+b.dataset.cert][1])),
  );
  const n = wall.childElementCount;
  $('#count').textContent = n
    ? n + ' of ' + certs.length + ' records · Select a credential to explore related work'
    : 'No matching records. Change a filter or reset both.';
  if (!n) {
    const reset = document.createElement('button');
    reset.textContent = 'Reset filters';
    reset.className = 'light';
    reset.onclick = () => {
      kind.value = subject.value = '';
      archive(false);
      subject.focus();
    };
    wall.append(reset);
  }
}
$('#layout').onclick = () => {
  const gallery = wall.classList.toggle('wall');
  $('#layout').setAttribute('aria-pressed', !gallery);
  $('#layout').textContent = gallery ? 'List view' : 'Gallery view';
};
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
  const route = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  $('#map .route')?.remove();
  route.classList.add('route');
  route.setAttribute('d', 'M147 96L' + skills[i][1] * 3 + ' ' + skills[i][2] * 2);
  $('#map svg').append(route);
  $('#evidence').innerHTML =
    '<h3>' +
    name +
    '</h3><p>' +
    desc +
    '</p><div class="evidenceLinks">' +
    (name === 'Research' ? '<a class="jump" href="#lab">Explore the proposal ↗</a>' : '') +
    work.map(jump).join('') +
    credentials.map((c) => '<button data-cert="' + c + '">' + certs[c][1] + '</button>').join('') +
    '</div>';
}
$('#map').innerHTML =
  '<svg aria-hidden="true" viewBox="0 0 300 200"><g fill="none" stroke="#34342d55" stroke-width=".65"><ellipse cx="146" cy="97" rx="124" ry="74" transform="rotate(-17 146 97)"/><ellipse cx="146" cy="97" rx="105" ry="64" transform="rotate(43 146 97)"/><path d="M78 26 147 96 231 40M57 144 147 96 207 168M231 40 246 106 207 168M147 96 246 106"/></g><g fill="#fc5314"><circle cx="112" cy="61" r="3"/><circle cx="187" cy="69" r="3"/><circle cx="98" cy="122" r="3"/><circle cx="177" cy="132" r="3"/></g></svg>' +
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
  $('#art').style.setProperty(
    '--plate',
    [0, 1, 4].includes(i) ? 'url(assets/chapter-' + [0, 1, 4].indexOf(i) + '.webp)' : 'none',
  );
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
  b.onfocus = () => {
    if (b.getAttribute('aria-pressed') !== 'true') feature(i);
  };
  b.onpointerenter = (e) => {
    if (!modal.open && e.pointerType === 'mouse' && b.getAttribute('aria-pressed') !== 'true')
      feature(i);
  };
  b.onclick = () => {
    feature(i);
    project(i);
  };
});
progress();
feature(0);

let scenario = 0,
  inspected = 0;
function city(state) {
  scenario = state;
  const backup = $('#backup').checked;
  const outage = state === 1;
  const stopped = outage && !backup;
  const flooded = state === 2;
  const blocked = stopped || flooded;
  const labels = [
    outage ? 'Offline' : 'Online',
    stopped ? 'Stopped' : outage ? 'Backup' : 'Running',
    blocked ? 'Blocked' : 'Open',
  ];
  const facts = [
    'The grid feeds the pump. A local generator can keep the pump running independently during an outage.',
    'The pump drains a low crossing. This example assumes standing water and enough backup capacity for one pump.',
    'The crossing needs drainage. In the flood scenario, incoming water exceeds pump capacity even with power.',
  ];
  const pieces = [],
    lit = !blocked ? '#aee3d8' : '#ff692d';
  for (let a = 0; a < 10; a++)
    for (let b = 0; b < 10; b++) {
      let x = 300 + (a - b) * 28,
        y = 118 + (a + b) * 14;
      let row = a === 3 || b === 6 || b === 2;
      const affected = (stopped && a >= 4) || (flooded && b >= 5);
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
  const nodes = [
    [104, 216],
    [300, 202],
    [468, 230],
  ];
  const names = ['Grid', 'Pump', 'Road'];
  const color = (i) => ([outage, stopped, blocked][i] ? '#ff9568' : '#96f3e1');
  const pins = nodes
    .map(
      ([x, y], i) => `
    <g data-node="${i}" transform="translate(${x} ${y})" fill="${color(i)}">
      <path d="M0 0V-76" stroke="currentColor" stroke-width="1"/>
      <circle r="8" stroke="#10211d" stroke-width="4"/>
      <rect x="-57" y="-111" width="114" height="42" rx="21" fill="#0b1718" stroke="${color(i)}"/>
      <text y="-82" text-anchor="middle" font-size="23" font-weight="700">${names[i]}</text>
    </g>`,
    )
    .join('');
  $('#city').innerHTML = `<svg viewBox="0 0 600 435" aria-hidden="true">${pieces.join('')}
    <path d="M104 216L216 272 300 230V202L356 174 468 230" stroke="#072222" stroke-width="9"/>
    <path class="supply" d="M104 216L216 272 300 230V202" stroke="${color(0)}" stroke-width="4"/>
    <path class="supply" d="M300 202L356 174 468 230" stroke="${color(2)}" stroke-width="4"/>
    ${pins}</svg>`;
  $('#city').onclick = (e) => {
    const node = e.target.closest('[data-node]');
    if (node) all('#network button')[Number(node.dataset.node)].click();
  };
  $('#city').setAttribute('aria-label', names.map((n, i) => n + ' ' + labels[i]).join(', '));
  all('#network button').forEach((b, i) => {
    b.innerHTML = names[i] + '<small>' + labels[i] + '</small>';
    b.setAttribute('aria-pressed', i === inspected);
    b.onclick = () => {
      inspected = i;
      all('#network button').forEach((el) => el.setAttribute('aria-pressed', el === b));
      $('#dependency').textContent = facts[i];
    };
  });
  $('#dependency').textContent = facts[inspected];
  $('#scenario').textContent = [
    'Grid power keeps the pump running and the crossing open.' +
      (backup ? ' Backup stays on standby.' : ''),
    backup
      ? 'The grid fails. Backup power keeps the pump running, so the crossing stays open.'
      : 'The grid fails. The pump stops and water collects at the crossing. Try adding backup power.',
    'Floodwater overwhelms drainage. Even a powered pump cannot keep the road open. Crews need another route.',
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
$('#backup').onchange = () => city(scenario);
city(0);
// Change the field drawing with the selected story. Native details remain usable without motion.
const stories = all('#about details');
function field(mode) {
  const paths = Array.from({ length: 48 }, (_, i) => {
    const t = i / 47,
      points = [];
    for (let u = 0; u <= 100; u++) {
      const x = u / 100;
      const wave = [
        38 * Math.sin(x * 6 + t * 5),
        48 * Math.cos(x * 15 + t * 3) * Math.sin(x * Math.PI),
        (t - 0.5) * 130 * Math.cos(x * 6.28),
        60 * Math.sin(x * 30 + t * 6) * Math.exp(-28 * (x - 0.6) ** 2),
      ][mode];
      points.push(x * 500 + ',' + (70 + t * 94 + wave).toFixed(1));
    }
    return (
      '<polyline stroke="' +
      (i % 12 === 0 ? '#ffe9c5' : '#fa8049') +
      '" points="' +
      points.join(' ') +
      '"/>'
    );
  });
  $('.field').innerHTML = '<svg viewBox="0 0 500 235">' + paths.join('') + '</svg>';
}
stories.forEach((story, i) =>
  story.addEventListener('toggle', () => {
    if (story.open) field(i + 1);
    else field(stories.findIndex((d) => d.open) + 1);
  }),
);
field(0);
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
  let i = sections.findLastIndex(
    (el, k) =>
      (!links[k].classList.contains('mobile-link') ||
        innerWidth <= 820 ||
        innerWidth <= innerHeight) &&
      el.getBoundingClientRect().top < innerHeight * 0.43,
  );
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
  if (location.hash === '#recruiter')
    history.replaceState(null, '', location.pathname + location.search);
});
openRecruiterLink();

// Native dialogs retain keyboard dismissal and restore the trigger on close.
(() => {
  const panel = $('#palette'),
    field = $('#palette input'),
    list = $('#matches');
  const items = [
    ...['home', 'work', 'lab', 'study', 'skills', 'archive', 'about', 'contact'].map((id) => {
      const section = $('#' + id);
      return [
        'Chapter',
        id === 'home' ? 'Home' : section.querySelector('h2').textContent,
        () => {
          location.hash = id;
          section.scrollIntoView();
        },
        id,
      ];
    }),
    ['Guide', 'Ask BECOMING', () => $('#ask').click()],
    ['Profile', 'Recruiter view', recruiter],
    ...projects.map(([name, type, , , , stack], i) => [
      'Project',
      name,
      () => project(i),
      type + ' ' + stack,
    ]),
    ...certs.map(([, name, issuer], i) => [
      'Credential',
      name,
      () => credential(i),
      issuer + ' ' + connections[i][0],
    ]),
  ];
  function results() {
    const q = field.value.toLowerCase().trim();
    list.replaceChildren();
    for (const [group, title, run, tags = ''] of items) {
      if (!(group + ' ' + title + ' ' + tags).toLowerCase().includes(q)) continue;
      const button = document.createElement('button');
      const tag = document.createElement('small');
      tag.textContent = group;
      button.append(title, tag);
      button.onclick = () => {
        panel.close();
        run();
      };
      list.append(button);
    }
    if (!list.childElementCount) list.textContent = 'No matches. Try a project, issuer or subject.';
    list.scrollTop = 0;
  }
  field.oninput = results;
  $('#find').onclick = () => {
    if (nav.classList.contains('open')) toggle(false);
    field.value = '';
    results();
    panel.showModal();
    field.focus();
  };
  $('#palette button').onclick = () => panel.close();
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !$('dialog[open]')) {
      e.preventDefault();
      $('#find').click();
      return;
    }
    if (!panel.open) return;
    const buttons = all('#matches button');
    if (!buttons.length) return;
    if (e.key === 'Enter' && e.target === field) {
      e.preventDefault();
      buttons[0].click();
    }
    if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault();
      const i = buttons.indexOf(e.target);
      if (e.key === 'ArrowUp' && i <= 0) field.focus();
      else buttons[(i + (e.key === 'ArrowDown' ? 1 : -1)) % buttons.length].focus();
    }
  });
})();
// Short, event-driven light movement. No render loop when the wall is at rest.
(() => {
  const moving = () => !reduceMotion.matches && !document.hidden && !$('dialog[open]');
  function reset(m) {
    for (const name of ['--mx', '--my', '--glint']) m.style.removeProperty(name);
  }
  wall.addEventListener('pointermove', (e) => {
    const m = e.target.closest('.item');
    if (!m || !moving() || e.pointerType === 'touch' || !wall.classList.contains('wall')) return;
    const rect = m.getBoundingClientRect(),
      x = (e.clientX - rect.left) / rect.width - 0.5,
      y = (e.clientY - rect.top) / rect.height - 0.5;
    m.style.setProperty('--mx', x * 11 + 'deg');
    m.style.setProperty('--my', -y * 9 + 'deg');
    m.style.setProperty('--glint', 50 + x * 53 + '%');
  });
  wall.addEventListener('pointerout', (e) => {
    const m = e.target.closest('.item');
    if (m && !m.contains(e.relatedTarget)) reset(m);
  });
  reduceMotion.addEventListener('change', () => all('.item').forEach(reset));
  let active = false,
    previous = scrollY,
    timer;
  new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    previous = scrollY;
  }).observe(wall);
  addEventListener(
    'scroll',
    () => {
      if (!active || !moving()) return;
      const delta = scrollY - previous;
      previous = scrollY;
      wall.style.setProperty('--tilt', Math.max(-4, Math.min(4, delta * 0.08)) + 'deg');
      clearTimeout(timer);
      timer = setTimeout(() => wall.style.removeProperty('--tilt'), 110);
    },
    { passive: true },
  );
  const enter = $('.enter');
  enter.onpointermove = (e) => {
    if (!moving() || e.pointerType !== 'mouse') return;
    const box = enter.getBoundingClientRect();
    enter.style.translate =
      (e.clientX - box.left - box.width / 2) * 0.055 +
      'px ' +
      (e.clientY - box.top - box.height / 2) * 0.08 +
      'px';
  };
  enter.onpointerleave = () => (enter.style.translate = '');
})();
