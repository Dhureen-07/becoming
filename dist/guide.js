(() => {
  const el = (id) => document.getElementById(id);
  const panel = el('guide'),
    log = el('messages'),
    form = el('question'),
    input = form.querySelector('input'),
    send = form.querySelector('button');
  let records,
    request,
    previous = '',
    online = false;
  const concepts = [
    [
      /\bocr\b|handwrit/i,
      'OCR converts marks in an image into machine-readable text. A handwriting model predicts characters from their shapes and context. A reviewer can then correct names and ambiguous words.',
      'KAAVAL',
    ],
    [
      /retrieval|\brag\b/i,
      'Retrieval finds passages relevant to a question. In retrieval-augmented generation (RAG), a model uses those passages to compose an answer. The reader can check the answer against the source.',
      'KAAVAL',
    ],
    [
      /esp32|sensor|\biot\b/i,
      'An ESP32 is a microcontroller with wireless connectivity. It can collect voltage, current and temperature readings from sensors and send them for analysis.',
      'Solar monitoring',
    ],
    [
      /amplifier|cmos|bias/i,
      'A common-source amplifier uses a change in gate voltage to change drain current. A load converts that change into an inverted output voltage. Bias sets the resting point.',
      'LIC Experiments',
    ],
    [
      /webgl|3d rendering/i,
      'WebGL lets a browser send geometry and shading instructions to the GPU. A virtual camera projects the scene onto the screen.',
      'The Living Library',
    ],
    [
      /digital twin/i,
      'A digital twin models a physical system. Connected models can show how a change in one network affects another.',
      'Cognitive Urban Digital Twin',
    ],
  ];
  function add(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    log.append(node);
    log.scrollTop = log.scrollHeight;
    return node;
  }
  function cite(row) {
    const [kind, id] = row.id.split('-');
    const link = add('button', row.name + ' ↗');
    link.onclick = () => {
      panel.close();
      if (kind === 'work') {
        const project = document.querySelectorAll('.project')[+id];
        project.focus();
        project.click();
      } else if (kind === 'cert') {
        const select = el('kind');
        select.value = '';
        select.onchange();
        if (el('more').getAttribute('aria-expanded') === 'false') el('more').click();
        document.querySelector('#certs [data-cert="' + id + '"]').click();
      } else location.hash = row.id;
    };
  }
  function local(q) {
    const concept = concepts.find(([re]) => re.test(q));
    const words =
      q
        .toLowerCase()
        .match(/[a-z0-9]{3,}/g)
        ?.filter(
          (w) =>
            ![
              'the',
              'does',
              'did',
              'with',
              'dhureen',
              'work',
              'and',
              'how',
              'what',
              'his',
              'project',
              'about',
              'explain',
              'use',
              'for',
              'which',
              'was',
              'can',
              'you',
              'that',
              'this',
              'are',
              'tell',
              'build',
            ].includes(w),
        ) || [];
    const ranked = records
      .map((row) => ({
        row,
        score: words.reduce(
          (n, w) =>
            n +
            (row.name.toLowerCase().includes(w) ? 5 : row.text.toLowerCase().includes(w) ? 1 : 0),
          0,
        ),
      }))
      .sort((a, b) => b.score - a.score);
    let row = ranked[0].score ? ranked[0].row : null;
    if (concept) {
      add('p', concept[1]);
      row = records.find((r) => r.name === concept[2]) || row;
    }
    if (!row && /\bit\b|that project/i.test(q)) row = records.find((r) => r.id === previous);
    if (row) {
      if (row.id.startsWith('work-')) {
        const [status, , role] = row.text.split(' · ');
        add('b', row.name + ' · ' + status);
        add('p', row.role || role);
      } else add('p', row.text);
      cite(row);
      previous = row.id;
    } else
      add(
        'p',
        'I couldn’t match that to a public record. Try a project name, OCR, ESP32 or WebGL.',
      );
  }
  async function ask(q) {
    if (request) {
      request.abort();
      return;
    }
    if (!q.trim()) return;
    input.value = '';
    el('starters').hidden = true;
    add('b', q);
    const task = (request = new AbortController());
    send.textContent = 'Stop';
    try {
      records ??= await fetch('evidence.json', { signal: task.signal }).then((r) => r.json());
      if (!online) return local(q);
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, previous }),
        signal: task.signal,
      });
      if (!res.ok) throw Error();
      const result = await res.json();
      add('p', result.answer);
      for (const id of result.sources) {
        const row = records.find((r) => r.id === id);
        if (row) {
          cite(row);
          previous = id;
        }
      }
    } catch {
      if (!task.signal.aborted) {
        add('p', 'Service unavailable. Showing local matches.');
        if (records) local(q);
        add('button', 'Retry').onclick = () => ask(q);
      }
    } finally {
      send.textContent = 'Send';
      request = null;
      input.focus();
    }
  }
  el('ask').onclick = async () => {
    panel.showModal();
    input.focus();
    try {
      online = (await (await fetch('assistant.json')).json()).enabled === true;
    } catch {
      online = false;
    }
    el('mode').textContent = online
      ? 'AI assistant · Verify answers with the linked sources'
      : 'Local evidence finder · Projects and engineering notes';
  };
  el('dismiss').onclick = () => panel.close();
  panel.onclose = () => request?.abort();
  form.onsubmit = (e) => {
    e.preventDefault();
    ask(input.value);
  };
  send.onclick = (e) => {
    if (request) {
      e.preventDefault();
      request.abort();
    }
  };
  el('starters').onclick = (e) => {
    if (e.target.matches('button')) ask(e.target.textContent);
  };
})();
