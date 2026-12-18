import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import en from '../src/locales/en.js';
import fa from '../src/locales/fa.js';
import { services, projects, clientProjects, collaborations, skillGroups, interests, site } from '../src/data/content.js';
import { flattenKeys, validateInquiry, buildInquiryBrief, parseTerminalCommand, normalizeLanguage } from '../src/scripts/core.js';

const root = new URL('../', import.meta.url);

test('all locales expose the same complete key structure', () => {
  const enKeys = flattenKeys(en).sort();
  assert.deepEqual(flattenKeys(fa).sort(), enKeys);
  assert.equal(fa.dir, 'rtl');
  assert.equal(en.dir, 'ltr');
});

test('language normalization is safe', () => {
  assert.equal(normalizeLanguage('fa'), 'fa');
  assert.equal(normalizeLanguage('tr'), 'en');
  assert.equal(normalizeLanguage('xx'), 'en');
});

test('service catalog is complete and honestly classified', () => {
  assert.equal(services.length, 8);
  const allowed = new Set(['practical','available','complementary','development']);
  for (const service of services) {
    assert.ok(allowed.has(service.status), service.id);
    for (const lang of ['en','fa']) {
      assert.ok(service.title[lang]);
      assert.ok(service.description[lang]);
      assert.ok(service.scope[lang]);
      assert.ok(service.deliverables[lang].length >= 3);
    }
  }
});

test('portfolio categories stay separate and required projects exist', () => {
  const ids = projects.map((project) => project.id);
  for (const id of ['alexiray','anderx','passander','automantion','asanshekan','zhe']) assert.ok(ids.includes(id), id);
  assert.ok(projects.every((project) => project.category === 'personal'));
  assert.deepEqual(clientProjects, []);
  assert.deepEqual(collaborations, []);
  const automantion = projects.find((project) => project.id === 'automantion');
  assert.equal(automantion.url, 'https://github.com/alexanderson05/automantion-alex');
  const asanshekan = projects.find((project) => project.id === 'asanshekan');
  assert.match(asanshekan.status.en, /development/i);
});

test('skills and interests cover the requested areas without percentages', () => {
  assert.equal(skillGroups.length, 8);
  assert.equal(interests.length, 8);
  const serialized = JSON.stringify(skillGroups);
  assert.doesNotMatch(serialized, /\d+%/);
});

test('inquiry validation catches required fields, consent, and spam', () => {
  const messages = en.contact.errors;
  const invalid = validateInquiry({name:'',category:'',description:'short',method:'',details:'',consent:false,company:'bot',elapsedMs:10}, messages);
  assert.ok(invalid.name && invalid.description && invalid.consent && invalid.spam);
  const valid = validateInquiry({
    name:'Test Person', category:'Website development',
    description:'I need a responsive bilingual portfolio website with a clear inquiry flow.',
    method:'Telegram', details:'@example', consent:true, company:'', elapsedMs:5000
  }, messages);
  assert.deepEqual(valid, {});
});

test('inquiry brief includes the complete request', () => {
  const brief = buildInquiryBrief({
    name:'Test Person', category:'Automation', description:'Build a Telegram workflow.',
    timeframe:'One month', budget:'Flexible', method:'Telegram', details:'@example'
  }, {title:'Inquiry',name:'Name',category:'Category',description:'Description',timeframe:'Timeframe',budget:'Budget',method:'Method',details:'Details'});
  assert.match(brief, /Test Person/);
  assert.match(brief, /Build a Telegram workflow/);
  assert.match(brief, /@example/);
});

test('terminal accepts only the simulated command set', () => {
  for (const command of ['help','whoami','about','skills','projects','services','education','languages','github','contact','clear']) {
    assert.equal(parseTerminalCommand(command), command);
  }
  assert.equal(parseTerminalCommand('rm -rf /'), null);
  assert.equal(parseTerminalCommand(''), null);
});

test('public identity and privacy boundaries are preserved', async () => {
  assert.equal(site.githubUsername, 'alexanderson05');
  const files = ['index.html','src/data/content.js','src/locales/en.js','src/locales/fa.js'];
  const combined = (await Promise.all(files.map((file) => readFile(new URL(file, root), 'utf8')))).join('\n');
  assert.doesNotMatch(combined, /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  assert.doesNotMatch(combined, /(?:\+98|0098|09)\d{9,}/);
  assert.doesNotMatch(combined, /(?:api[_-]?key|access[_-]?token|client[_-]?secret)\s*[:=]\s*['"][^'"]+/i);
});

test('HTML includes SEO, accessibility, form, and terminal hooks', async () => {
  const html = await readFile(new URL('index.html', root), 'utf8');
  for (const expected of ['rel="canonical"','property="og:title"','name="twitter:card"','class="skip-link"','id="inquiry-form"','id="terminal-input"','hreflang="fa"','application/ld+json']) {
    assert.ok(html.includes(expected), expected);
  }
});
