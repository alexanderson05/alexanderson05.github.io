import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import en from '../src/locales/en.js';
import fa from '../src/locales/fa.js';
import { services, projects, skillGroups, interests, site } from '../src/data/content.js';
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
  assert.equal(normalizeLanguage('tr'), 'fa');
  assert.equal(normalizeLanguage('xx'), 'fa');
  assert.equal(normalizeLanguage('en'), 'en');
});

test('service catalog is complete and honestly classified', () => {
  assert.equal(services.length, 10);
  const allowed = new Set(['practical','available','complementary','development']);
  for (const service of services) {
    assert.ok(allowed.has(service.status), service.id);
    for (const lang of ['en','fa']) {
      assert.ok(service.title[lang]);
      assert.ok(service.description[lang]);
      assert.ok(service.scope[lang]);
      assert.ok(service.deliverables[lang].length >= 2);
    }
  }
});

test('portfolio categories stay separate and required projects exist', () => {
  const ids = projects.map((project) => project.id);
  for (const id of ['alexiray','anderx','passander','automantion','anonymous-bot','kollbarbot','voiceover-work','video-work','nexo-gadget','asannio','zhe','this-website','asanshekan']) assert.ok(ids.includes(id), id);
  for (const category of ['personal','freelance','websites','opensource','development']) {
    assert.ok(projects.some((project) => project.categories.includes(category)), category);
  }
  for (const project of projects) {
    assert.ok(project.role.en && project.role.fa, project.id);
    assert.ok(project.status.en && project.status.fa, project.id);
  }
  const nexo = projects.find((project) => project.id === 'nexo-gadget');
  assert.equal(nexo.url, '');
  const asannio = projects.find((project) => project.id === 'asannio');
  assert.equal(asannio.url, '');
  const automantion = projects.find((project) => project.id === 'automantion');
  assert.equal(automantion.url, 'https://github.com/alexanderson05/automantion-alex');
  const asanshekan = projects.find((project) => project.id === 'asanshekan');
  assert.match(asanshekan.status.en, /development/i);
});

test('skills and interests cover the requested areas without percentages', () => {
  assert.equal(skillGroups.length, 8);
  assert.equal(interests.length, 6);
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
  assert.equal(site.name, 'Alex Anderson');
  const files = ['index.html','src/data/content.js','src/locales/en.js','src/locales/fa.js'];
  const combined = (await Promise.all(files.map((file) => readFile(new URL(file, root), 'utf8')))).join('\n');
  assert.doesNotMatch(combined, /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  assert.doesNotMatch(combined, /(?:\+98|0098|09)\d{9,}/);
  assert.doesNotMatch(combined, /(?:api[_-]?key|access[_-]?token|client[_-]?secret)\s*[:=]\s*['"][^'"]+/i);
  assert.doesNotMatch(combined, /Alex Project/);
  assert.doesNotMatch(combined, /Islamic Azad University/);
  assert.match(combined, /Alex Anderson/);
});

test('HTML includes SEO, accessibility, form, and terminal hooks', async () => {
  const html = await readFile(new URL('index.html', root), 'utf8');
  for (const expected of ['rel="canonical"','property="og:title"','name="twitter:card"','class="skip-link"','id="inquiry-form"','id="terminal-input"','hreflang="fa"','application/ld+json']) {
    assert.ok(html.includes(expected), expected);
  }
});
