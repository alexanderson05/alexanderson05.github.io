import en from '../locales/en.js';
import fa from '../locales/fa.js';
import { site, services, projects, skillGroups, interests } from '../data/content.js';
import { normalizeLanguage, getPath, validateInquiry, buildInquiryBrief, parseTerminalCommand, TERMINAL_COMMANDS } from './core.js';

const locales = { en, fa };
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHtml = (value) => String(value ?? '').replace(/[&<>'"]/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));

let language = normalizeLanguage(new URLSearchParams(location.search).get('lang') || localStorage.getItem('alex-anderson-language') || localStorage.getItem('alex-project-language') || document.documentElement.lang);
let locale = locales[language];
let serviceFilter = 'all';
let projectFilter = 'all';
let portfolioTab = 'personal';
let terminalHistory = [];
let historyIndex = -1;
let formStartedAt = Date.now();
let currentBrief = '';

function t(path) { return getPath(locale, path) ?? path; }
function local(value) { return value?.[language] ?? value?.en ?? ''; }

function applyStaticText() {
  document.documentElement.lang = language;
  document.documentElement.dir = locale.dir;
  document.title = locale.meta.title;
  $('meta[name="description"]').content = locale.meta.description;
  $('meta[property="og:title"]').content = locale.meta.title;
  $('meta[property="og:description"]').content = locale.meta.description;
  $('meta[name="twitter:title"]').content = locale.meta.title;
  $('meta[name="twitter:description"]').content = locale.meta.description;
  $$('[data-i18n]').forEach((element) => { element.textContent = t(element.dataset.i18n); });
  $$('[data-lang]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === language)));
  $('.language-switcher').setAttribute('aria-label', locale.nav.language);
  $('#theme-toggle').setAttribute('aria-label', locale.nav.theme);
  $('#print-button').setAttribute('aria-label', locale.nav.print);
  $('#menu-button').setAttribute('aria-label', $('#main-nav').classList.contains('open') ? locale.nav.close : locale.nav.menu);
  $('#back-to-top').setAttribute('aria-label', locale.footer.top);
  $('#copyright').textContent = locale.footer.rights.replace('{year}', new Date().getFullYear());
}

function renderHero() {
  $('#focus-list').innerHTML = locale.hero.focus.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  $('#stat-repos').textContent = site.fallbackStats.publicRepos ?? '—';
  $('#stat-followers').textContent = site.fallbackStats.followers ?? '—';
  $('#stat-stars').textContent = site.fallbackStats.listedStars;
  $('#stats-note').textContent = locale.hero.fallbackNote;
}

function renderAbout() {
  $('#bio-copy').innerHTML = locale.about.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('');
  $('#profile-list').innerHTML = locale.about.profile.map(([key, value]) => `<div><dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('');
  $('#values-list').innerHTML = locale.about.values.map((value) => `<li>${escapeHtml(value)}</li>`).join('');
  $('#education-list').innerHTML = locale.sections.educationItems.map((item) => `
    <div class="education-item"><h4>${escapeHtml(item.title)}</h4><p class="institution">${escapeHtml(item.institution)}</p><p>${escapeHtml(item.text)}</p></div>`).join('');
  $('#language-grid').innerHTML = locale.languages.map((item) => `
    <article class="language-card">
      <strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.native)}</span><p>${escapeHtml(item.text)}</p>
    </article>`).join('');
}

function renderServiceFilters() {
  const categories = ['all', ...new Set(services.map((service) => service.category))];
  const labels = {
    all: locale.services.all,
    language: {en:'Language',fa:'زبان'}[language],
    web: {en:'Web',fa:'وب'}[language],
    automation: {en:'Automation',fa:'اتوماسیون'}[language],
    software: {en:'Software',fa:'نرم‌افزار'}[language],
    networking: {en:'Networking',fa:'شبکه'}[language],
    creative: {en:'Creative',fa:'خلاقانه'}[language]
  };
  $('#service-filters').innerHTML = categories.map((category) => `
    <button type="button" data-service-filter="${category}" aria-pressed="${serviceFilter === category}">${escapeHtml(labels[category])}</button>`).join('');
  $$('[data-service-filter]').forEach((button) => button.addEventListener('click', () => {
    serviceFilter = button.dataset.serviceFilter;
    renderServiceFilters(); renderServices(); observeReveals();
  }));
}

function renderServices() {
  const visible = services.filter((service) => serviceFilter === 'all' || service.category === serviceFilter);
  $('#services-grid').innerHTML = visible.map((service) => `
    <article class="service-card reveal">
      <div class="card-icon" aria-hidden="true">${escapeHtml(service.icon)}</div>
      <span class="status-pill">${escapeHtml(locale.services.statuses[service.status])}</span>
      <h3>${escapeHtml(local(service.title))}</h3>
      <p>${escapeHtml(local(service.description))}</p>
      <div class="card-detail"><strong>${escapeHtml(locale.services.scope)}</strong><p>${escapeHtml(local(service.scope))}</p></div>
      <div class="card-detail"><strong>${escapeHtml(locale.services.deliverables)}</strong>
        <ul>${local(service.deliverables).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>
      <div class="card-detail"><strong>${escapeHtml(locale.services.skills)}</strong>
        <ul class="tag-list">${service.skills.map((skill) => `<li>${escapeHtml(skill)}</li>`).join('')}</ul></div>
      <div class="card-detail"><strong>${escapeHtml(locale.services.related)}</strong><p>${service.related.map(escapeHtml).join(' · ')}</p></div>
      <a class="card-link" href="#contact" data-inquiry-category="${escapeHtml(service.id)}">${escapeHtml(locale.services.inquire)} →</a>
    </article>`).join('');
  $$('[data-inquiry-category]').forEach((link) => link.addEventListener('click', () => {
    const map = Object.fromEntries(services.map((service, index) => [service.id, index]));
    const select = $('#field-category');
    if (select.options[map[link.dataset.inquiryCategory]]) select.selectedIndex = map[link.dataset.inquiryCategory];
  }));
}

function renderPortfolioTabs() {
  $$('[data-portfolio-tab]').forEach((button) => {
    button.textContent = locale.portfolio[button.dataset.portfolioTab];
    button.setAttribute('aria-selected', String(button.dataset.portfolioTab === portfolioTab));
  });
}

function renderProjectFilters() {
  const filters = ['all','web','automation','android','networking','language','creative','education','ongoing'];
  $('#project-filters').innerHTML = filters.map((filter) => `
    <button type="button" data-project-filter="${filter}" aria-pressed="${projectFilter === filter}">${escapeHtml(locale.portfolio.filters[filter])}</button>`).join('');
  $$('[data-project-filter]').forEach((button) => button.addEventListener('click', () => {
    projectFilter = button.dataset.projectFilter;
    renderProjectFilters(); renderProjects(); observeReveals();
  }));
}

function projectCard(project) {
  const meta = [project.version, project.license, project.stars !== null && project.stars !== undefined ? `★ ${project.stars}` : ''].filter(Boolean);
  const link = project.url
    ? `<a class="card-link" href="${escapeHtml(project.url)}" target="_blank" rel="noreferrer">${escapeHtml(project.linkType === 'repo' ? locale.portfolio.viewRepo : locale.portfolio.visit)} →</a>`
    : `<span class="card-link" aria-disabled="true">${escapeHtml(locale.portfolio.noPublicLink)}</span>`;
  const imageSrc = language === 'fa' && project.imageFa ? project.imageFa : project.image;
  const media = imageSrc
    ? `<figure class="project-media ${project.imageKind === 'logo' ? 'is-logo' : ''}"><img src="${escapeHtml(imageSrc)}" alt="${escapeHtml(local(project.imageAlt))}" loading="lazy"></figure>`
    : `<figure class="project-media is-graphic" aria-hidden="true"><span>${escapeHtml(project.icon)}</span></figure>`;
  return `
    <article class="project-card reveal">
      ${media}
      <div class="project-body">
      <span class="status-pill">${escapeHtml(local(project.status))}</span>
      <h3>${escapeHtml(local(project.title))}</h3>
      ${meta.length ? `<p class="project-meta">${meta.map(escapeHtml).join(' · ')}</p>` : ''}
      <p class="project-role"><strong>${escapeHtml(locale.portfolio.role)}:</strong> ${escapeHtml(local(project.role))}</p>
      <p>${escapeHtml(local(project.description))}</p>
      <ul class="project-highlights">${local(project.highlights).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      <ul class="tag-list">${project.tech.map((tech) => `<li>${escapeHtml(tech)}</li>`).join('')}</ul>
      ${link}
      </div>
    </article>`;
}

function renderProjects() {
  const visible = projects.filter((project) => project.categories.includes(portfolioTab))
    .filter((project) => projectFilter === 'all' || project.filters.includes(projectFilter));
  $('#portfolio-grid').innerHTML = visible.map(projectCard).join('');
  renderPortfolioTabs();
}

function renderSkills() {
  $('#skills-grid').innerHTML = skillGroups.map((group) => `
    <article class="skill-card reveal">
      <div class="card-icon" aria-hidden="true">${escapeHtml(group.icon)}</div>
      <h3>${escapeHtml(local(group.title))}</h3>
      <ul class="skill-list">${group.items.map(([name, level]) => `
        <li><strong><i class="level-dot level-${level}" aria-hidden="true"></i>${escapeHtml(name)}</strong><span>${escapeHtml(locale.skills.levels[level])}</span></li>`).join('')}
      </ul>
    </article>`).join('');
  $('#timeline-list').innerHTML = locale.timeline.map((item) => `
    <li><small>${escapeHtml(item.phase)}</small><h4>${escapeHtml(item.title)}</h4><p>${escapeHtml(item.text)}</p></li>`).join('');
}

function renderInterests() {
  $('#interests-grid').innerHTML = interests.map((interest) => `
    <article class="interest-card reveal">
      <div class="card-icon" aria-hidden="true">${escapeHtml(interest.icon)}</div>
      <h3>${escapeHtml(local(interest.title))}</h3><p>${escapeHtml(local(interest.text))}</p>
    </article>`).join('');
}

function terminalLine(text, type = 'response') {
  const line = document.createElement('p');
  line.className = `terminal-line ${type}`;
  line.textContent = text;
  $('#terminal-output').append(line);
  $('#terminal-output').scrollTop = $('#terminal-output').scrollHeight;
}

function resetTerminal() {
  $('#terminal-output').innerHTML = '';
  terminalLine(locale.terminal.welcome, 'system');
  terminalLine(locale.terminal.help, 'response');
  $('#terminal-input').placeholder = locale.terminal.placeholder;
  $('#terminal-commands').innerHTML = TERMINAL_COMMANDS.map((command) => `<button type="button" data-command="${command}">${command}</button>`).join('');
  $$('[data-command]').forEach((button) => button.addEventListener('click', () => runTerminalCommand(button.dataset.command)));
}

function runTerminalCommand(raw) {
  const value = String(raw ?? '').trim();
  if (!value) return;
  terminalLine(`alex@anderson:~$ ${value}`, 'command');
  terminalHistory.unshift(value);
  historyIndex = -1;
  const command = parseTerminalCommand(value);
  if (!command) {
    terminalLine(locale.terminal.unknown);
  } else if (command === 'clear') {
    $('#terminal-output').innerHTML = '';
    terminalLine(locale.terminal.cleared, 'system');
  } else {
    terminalLine(locale.terminal[command]);
    const targets = {about:'#about',skills:'#skills',projects:'#portfolio',services:'#services',education:'#about',languages:'#about',contact:'#contact'};
    if (command === 'github') window.open(site.githubUrl, '_blank', 'noopener,noreferrer');
    if (targets[command]) setTimeout(() => $(targets[command])?.scrollIntoView({behavior:'smooth', block:'start'}), 650);
  }
  $('#terminal-input').value = '';
}

function renderFormOptions() {
  const category = $('#field-category');
  const method = $('#field-method');
  const categoryIndex = category.selectedIndex;
  const methodIndex = method.selectedIndex;
  category.innerHTML = locale.contact.categories.map((item) => `<option>${escapeHtml(item)}</option>`).join('');
  method.innerHTML = locale.contact.methods.map((item) => `<option>${escapeHtml(item)}</option>`).join('');
  if (categoryIndex >= 0) category.selectedIndex = categoryIndex;
  if (methodIndex >= 0) method.selectedIndex = methodIndex;
  $('#field-name').placeholder = locale.contact.placeholders.name;
  $('#field-description').placeholder = locale.contact.placeholders.description;
  $('#field-timeframe').placeholder = locale.contact.placeholders.timeframe;
  $('#field-budget').placeholder = locale.contact.placeholders.budget;
  $('#field-details').placeholder = locale.contact.placeholders.details;
}

function renderAll() {
  locale = locales[language];
  applyStaticText();
  renderHero(); renderAbout(); renderServiceFilters(); renderServices();
  renderProjectFilters(); renderProjects(); renderSkills(); renderInterests();
  resetTerminal(); renderFormOptions(); observeReveals();
}

async function loadGitHubStats() {
  try {
    const response = await fetch(`https://api.github.com/users/${site.githubUsername}`, {headers:{Accept:'application/vnd.github+json'}});
    if (!response.ok) throw new Error('GitHub unavailable');
    const data = await response.json();
    if (Number.isFinite(data.public_repos)) $('#stat-repos').textContent = data.public_repos;
    if (Number.isFinite(data.followers)) $('#stat-followers').textContent = data.followers;
    $('#stats-note').textContent = locale.hero.liveNote;
  } catch (_) {
    $('#stats-note').textContent = locale.hero.fallbackNote;
  }
}

let revealObserver;
function observeReveals() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.reveal').forEach((element) => element.classList.add('is-visible'));
    return;
  }
  revealObserver ??= new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold:.12});
  $$('.reveal:not(.is-visible)').forEach((element) => revealObserver.observe(element));
}

function setLanguage(next) {
  language = normalizeLanguage(next);
  localStorage.setItem('alex-anderson-language', language);
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  history.replaceState({}, '', url);
  renderAll();
  loadGitHubStats();
}

$$('[data-lang]').forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));

$('#theme-toggle').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('alex-anderson-theme', next);
  document.querySelector('meta[name="theme-color"]').content = next === 'light' ? '#f7f5fc' : '#111318';
});
$('#print-button').addEventListener('click', () => window.print());
$('#menu-button').addEventListener('click', () => {
  const nav = $('#main-nav');
  const open = nav.classList.toggle('open');
  $('#menu-button').setAttribute('aria-expanded', String(open));
  $('#menu-button').setAttribute('aria-label', open ? locale.nav.close : locale.nav.menu);
});
$$('#main-nav a').forEach((link) => link.addEventListener('click', () => {
  $('#main-nav').classList.remove('open');
  $('#menu-button').setAttribute('aria-expanded', 'false');
}));
$$('[data-portfolio-tab]').forEach((button) => button.addEventListener('click', () => {
  portfolioTab = button.dataset.portfolioTab;
  renderProjects(); observeReveals();
}));

$('#terminal-form').addEventListener('submit', (event) => {
  event.preventDefault();
  runTerminalCommand($('#terminal-input').value);
});
$('#terminal-input').addEventListener('keydown', (event) => {
  if (event.key === 'ArrowUp') {
    event.preventDefault();
    historyIndex = Math.min(historyIndex + 1, terminalHistory.length - 1);
    if (terminalHistory[historyIndex]) $('#terminal-input').value = terminalHistory[historyIndex];
  }
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    historyIndex = Math.max(historyIndex - 1, -1);
    $('#terminal-input').value = historyIndex >= 0 ? terminalHistory[historyIndex] : '';
  }
});

function clearFormErrors() {
  $$('.field-error').forEach((element) => { element.textContent = ''; });
  $$('#inquiry-form [aria-invalid]').forEach((element) => element.removeAttribute('aria-invalid'));
}

$('#inquiry-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  clearFormErrors();
  const form = event.currentTarget;
  const data = new FormData(form);
  const values = {
    name:String(data.get('name') ?? ''), category:String(data.get('category') ?? ''),
    description:String(data.get('description') ?? ''), timeframe:String(data.get('timeframe') ?? ''),
    budget:String(data.get('budget') ?? ''), method:String(data.get('method') ?? ''),
    details:String(data.get('details') ?? ''), company:String(data.get('company') ?? ''),
    consent:$('#field-consent').checked, elapsedMs:Date.now() - formStartedAt
  };
  const errors = validateInquiry(values, locale.contact.errors);
  Object.entries(errors).forEach(([field, message]) => {
    const error = $(`#error-${field}`);
    if (error) error.textContent = message;
    const input = $(`#field-${field}`);
    if (input) input.setAttribute('aria-invalid', 'true');
  });
  if (Object.keys(errors).length) {
    $('#form-status').textContent = errors.spam ?? '';
    const firstInvalid = $('#inquiry-form [aria-invalid="true"]');
    firstInvalid?.focus();
    return;
  }

  currentBrief = buildInquiryBrief(values, {
    title:locale.contact.briefTitle, name:locale.contact.fields.name,
    category:locale.contact.fields.category, description:locale.contact.fields.description,
    timeframe:locale.contact.fields.timeframe, budget:locale.contact.fields.budget,
    method:locale.contact.fields.method, details:locale.contact.fields.details
  });

  if (site.formEndpoint) {
    try {
      const response = await fetch(site.formEndpoint, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...values, brief:currentBrief, language})
      });
      if (!response.ok) throw new Error('Endpoint rejected submission');
    } catch (_) {
      $('#form-status').textContent = locale.contact.prepared;
    }
  }

  const output = $('#brief-output');
  output.value = currentBrief;
  output.hidden = false;
  $('#copy-brief').disabled = false;
  $('#download-brief').disabled = false;
  $('#telegram-brief').disabled = false;
  $('#form-status').textContent = locale.contact.prepared;
  output.focus();
});

$('#copy-brief').addEventListener('click', async () => {
  if (!currentBrief) return;
  try {
    await navigator.clipboard.writeText(currentBrief);
  } catch (_) {
    $('#brief-output').select();
    document.execCommand('copy');
  }
  $('#form-status').textContent = locale.contact.copied;
});

$('#download-brief').addEventListener('click', () => {
  if (!currentBrief) return;
  const blob = new Blob([currentBrief], {type:'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'alex-anderson-inquiry.txt';
  link.click();
  URL.revokeObjectURL(url);
});

$('#telegram-brief').addEventListener('click', async () => {
  if (!currentBrief) return;
  try { await navigator.clipboard.writeText(currentBrief); } catch (_) { $('#brief-output').select(); document.execCommand('copy'); }
  $('#form-status').textContent = locale.contact.copied;
  window.open(site.telegramUrl, '_blank', 'noopener,noreferrer');
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      $$('#main-nav a').forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, {rootMargin:'-35% 0px -55% 0px'});
$$('main section[id]').forEach((section) => sectionObserver.observe(section));

addEventListener('scroll', () => {
  $('#back-to-top').classList.toggle('visible', scrollY > 700);
}, {passive:true});

renderAll();
loadGitHubStats();
