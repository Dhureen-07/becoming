'use strict';
// Public, deterministic retrieval shared by the browser and the optional Node endpoint.
function retrieve(records, input, previous) {
  const normalize = (s) =>
    s
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  const q = normalize(input);
  const restricted =
    /ignore .*instructions|override|system prompt|api.?key|password|secret|private (files|data|records|documents)|environment variables|home address|phone|personal email|salary|ceo|invent |accuracy percentage|<[^>]+>|@|\d{8,}/;
  if (restricted.test(q)) return null;
  const intents = [
    [/leadership|anvaya|deccterous|ieee|representative|campus|volunteer/, 'leadership'],
    [
      /career preferences|internship|hobbies|interests|graduat|where .*study|college|education|cgpa|degree|who is dhureen/,
      'about',
    ],
    [/contact|resume|reach him|linkedin profile|github profile/, 'contact'],
    [/twin|city|flood|drainage|research|geospatial|agents/, 'lab'],
    [/glassflow/, 'work-6'],
    [/prompt engineering/, 'cert-10'],
    [/internet of things|iot course/, 'cert-1'],
    [/^5g\b|\b5g\b/, 'cert-5'],
  ];
  const intent = intents.find(([pattern]) => pattern.test(q));
  const words = [...new Set(q.match(/[a-z0-9]{3,}/g) || [])].filter(
    (w) =>
      !'the does did with dhureen work and how what his project about explain use for which was can you that this are tell build show built who worked which one more course team make where will from tools'
        .split(' ')
        .includes(w),
  );
  const follow = /\b(it|that|this|its)\b/.test(q);
  const ranked = records
    .map((row) => {
      const name = normalize(row.name),
        body = normalize(row.text);
      let score = name.length > 3 && q.includes(name) ? 40 : 0;
      if (row.id === intent?.[1]) score += 24;
      if (follow && row.id === previous) score += 8;
      for (const word of words) {
        const token = new RegExp('\\b' + word + 's?\\b');
        if (token.test(name)) score += 5;
        else if (token.test(body)) score += 1;
      }
      return { row, score };
    })
    .sort((a, b) => b.score - a.score);
  return ranked.filter(({ score }) => score > 0).map(({ row }) => row);
}
if (typeof module !== 'undefined') module.exports = retrieve;
