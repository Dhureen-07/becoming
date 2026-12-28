import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
const source = readFileSync('dist/app.js', 'utf8');
const { projects, certs } = vm.runInNewContext(
  source.slice(source.indexOf('const projects'), source.indexOf('const skills')) +
    ';({projects,certs})',
);
const records = projects.map(([name, category, summary, , role, tech, status], i) => ({
  id: 'work-' + i,
  name,
  role: role.replaceAll(/\bI\b/g, 'Dhureen').replaceAll(/\bMy\b/g, 'Dhureen’s'),
  text: [
    status,
    summary,
    role.replaceAll(/\bI\b/g, 'Dhureen').replaceAll(/\bMy\b/g, 'Dhureen’s'),
    category,
    tech,
  ].join(' · '),
}));
certs.forEach(([, name, issuer, type], i) =>
  records.push({ id: 'cert-' + i, name, text: issuer + ' · ' + type }),
);
records.push(
  {
    id: 'leadership',
    name: 'Community and leadership',
    text: 'Dhureen worked on NIE IEEE Student Branch events, Anvaya NIE IUCEE media and visuals and the Deccterous NIE technical committee. He represented Internshala on campus and participated in Parivarthan with Team BLADE.',
  },
  {
    id: 'lab',
    name: 'Cognitive Urban Digital Twin',
    text: 'Research proposal. The city demonstrates hypothetical failures of power, drainage and transport with fixed rules. Geospatial analysis and coordination between software agents are proposed work.',
  },
  {
    id: 'about',
    name: 'Education and interests',
    text: 'Dhureen P studies Electronics and Communication Engineering at NIE Mysuru, class of 2028, CGPA 8.5/10. He seeks internships in applied AI and software engineering. His interests include football and music.',
  },
  {
    id: 'contact',
    name: 'Contact and résumé',
    text: 'Use the contact section for the hosted résumé, LinkedIn and GitHub links.',
  },
);
writeFileSync('dist/evidence.json', JSON.stringify(records, null, 2) + '\n');
