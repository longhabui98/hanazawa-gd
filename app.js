const C = CONTENT;
const UI = C.ui;
const $ = (sel) => document.querySelector(sel);

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const fmt = (s) => esc(s)
  .replace(/\*(.+?)\*/g, '<strong class="hl">$1</strong>')
  .replace(/\^(.+?)\^/g, '<sup>$1</sup>');

const frameHTML = (img, alt = '') => img
  ? `<figure class="photo-frame"><img src="${esc(img)}" alt="${esc(alt)}" decoding="async"></figure>`
  : `<figure class="photo-frame"><div class="err">${esc(UI.missingImage)}</div></figure>`;

const linkHTML = ([label, url]) => url
  ? `<a class="file-link" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`
  : `<button class="file-link" type="button" data-missing>${esc(label)}</button>`;

const photoLinkHTML = (p) =>
  `<button class="file-link" type="button" data-pop="${esc(p.image)}" data-caption="${esc(p.caption || '')}">${esc(p.label)}</button>`;

const cmdHTML = (label, view, extraClass = '') =>
  `<button class="cmd ${extraClass}" type="button" data-view="${esc(view)}">${esc(label)}</button>`;

const cmdRowHTML = (left = '', right = '') => `<div class="cmd-row">${left || '<span></span>'}${right}</div>`;

const scopeHTML = (list) => list.map((s) => {
  if (typeof s === 'string') return `<li>${fmt(s)}</li>`;
  const items = s.items.map((i) => `<li>${fmt(i)}</li>`).join('');
  return s.h ? `<li class="sub">${fmt(s.h)}</li>${items}` : `<li>${fmt(s.t)}<ul>${items}</ul></li>`;
}).join('');

const pageHTML = ({ id, tab, heading, body, bodyClass = '' }) => `
  <section class="page-view window-page" id="${id}" data-tab="${tab}" aria-label="${esc(heading)}" hidden>
    <h1 class="page-heading">${esc(heading)}</h1>
    <div class="page-body ${bodyClass}">${body}</div>
  </section>`;


const P = C.projects;
const firstProject = `project:${P[0].id}`;

const homeHTML = `
  <section class="page-view hero" id="home" aria-label="Home">
    <img class="hero-art" src="${esc(C.site.titleImage)}" alt="${esc(C.site.titleImageAlt)}" fetchpriority="high" decoding="async">
    <div class="hero-copy">
      <div class="home-nav-slot" id="home-nav-slot">
        <h1>${esc(C.site.name)}</h1>
        <span class="home-version">${esc(C.site.version)}</span>
      </div>
    </div>
  </section>`;

const aboutHTML = pageHTML({
  id: 'about', tab: 'about', heading: C.profile.heading, bodyClass: 'profile-content',
  body: `
    ${frameHTML(C.profile.photo, C.profile.photoAlt)}
    <div class="profile-copy">
      ${C.profile.paragraphs.map((p) => `<p>${fmt(p)}</p>`).join('')}
      ${cmdHTML(UI.continueReading, 'skills', 'cmd-right')}
    </div>`
});

const skillsHTML = pageHTML({
  id: 'skills', tab: 'about', heading: C.skills.heading,
  body: `
    <dl class="skills">${C.skills.rows.map(([k, v]) => `<dt>${fmt(k)}</dt><dd>${fmt(v)}</dd>`).join('')}</dl>
    <p>${photoLinkHTML(C.skills.photoLink)}</p>
    ${cmdRowHTML(cmdHTML(UI.returnLabel, 'about'))}`
});

const workHTML = pageHTML({
  id: 'work', tab: 'work', heading: C.projectsHeading,
  body: `
    <div class="project-grid">${P.map((p) => `
      <button class="project-card" type="button" data-view="project:${esc(p.id)}">
        ${frameHTML(p.img)}
        <span>${fmt(p.name)}</span>
      </button>`).join('')}
    </div>
    ${cmdRowHTML('', cmdHTML(UI.continueReading, firstProject))}`
});

const projectHTML = pageHTML({ id: 'project', tab: 'work', heading: C.projectsHeading, bodyClass: 'project-detail', body: '' });

const A = C.achievements;
const achievementsHTML = pageHTML({
  id: 'achievements', tab: 'achievements', heading: A.heading,
  body: `
    <ul class="ach-list">
      ${A.items.map((a) => `<li>${fmt(a.text)}${a.photo ? ' ' + photoLinkHTML(a.photo) : ''}${a.link ? ' ' + linkHTML([a.link.label, a.link.url]) : ''}</li>`).join('')}
      ${A.team ? `<li>${fmt(A.team.text)}<div class="quarters">${A.team.photos.map(photoLinkHTML).join('')}</div></li>` : ''}
    </ul>`
});

const mediaHTML = pageHTML({
  id: 'media', tab: 'media', heading: C.media.heading,
  body: C.media.groups.map((g) => `
    <h2 class="chip">${esc(g.kind)}</h2>
    <ul class="media-list">${g.items.map((m) => `
      <li>${fmt(m.title)} ${m.link ? linkHTML(m.link) : ''}
        ${m.description ? `<ul><li>${fmt(m.description)}</li></ul>` : ''}
      </li>`).join('')}
    </ul>`).join('')
});

const contactHTML = pageHTML({
  id: 'contact', tab: 'contact', heading: C.contact.heading,
  body: `
    <p>${fmt(C.contact.intro)}</p>
    <ul class="contact-list">${C.contact.rows.map(([label, shown, url]) => `
      <li><span class="label">${esc(label)}</span><a href="${esc(url)}" target="_blank" rel="noopener">${esc(shown)}</a></li>`).join('')}
    </ul>`
});

$('#view-stage').innerHTML = [homeHTML, aboutHTML, skillsHTML, workHTML, projectHTML, achievementsHTML, mediaHTML, contactHTML].join('');

// Nav tabs / Home menu
$('#main-nav').innerHTML = C.nav.map((n) => `
  <button id="tab-${esc(n.view)}" class="nav-tab" type="button" role="tab" aria-selected="false" data-view="${esc(n.view)}" tabindex="-1"><span class="nav-prefix" aria-hidden="true">...</span>${esc(n.label)}</button>`).join('');

// Labels on the fixed controls
$('#initializing-text').textContent = UI.initializing;
$('#exit').textContent = UI.exit;
$('#pager-back').textContent = UI.back;
$('#pager-next').textContent = UI.next;
$('#popup-close').textContent = UI.close;

function renderProject(id) {
  const index = P.findIndex((p) => p.id === id);
  const p = P[index];
  const next = P[index + 1];
  const prev = P[index - 1];
  const returnTo = prev ? `project:${prev.id}` : 'work';
  const L = C.projectLabels;
  const body = $('#project .page-body');
  body.innerHTML = `
    <div>
      <h2 class="chip">${fmt(p.title)}</h2>
      <div class="shot">${frameHTML(p.img, p.name)}</div>
      <div class="meta">
        <p><span class="lbl">${esc(L.role)}</span> ${fmt(p.role)}</p>
        <p><span class="lbl">${esc(L.period)}</span> ${fmt(p.period)}</p>
        <p><span class="lbl">${esc(L.type)}</span> ${fmt(p.type)}</p>
      </div>
      <div class="links">${p.links.map(linkHTML).join('')}</div>
      ${cmdRowHTML(cmdHTML(UI.returnLabel, returnTo))}
    </div>
    <div>
      <h2 class="chip">${esc(C.scopeHeading)}</h2>
      <ul class="scope">${scopeHTML(p.scope)}</ul>
      ${cmdRowHTML('', next ? cmdHTML(UI.continueReading, `project:${next.id}`) : '')}
    </div>`;
  body.scrollTop = 0;
}

const fitMode = matchMedia('(min-width: 761px) and (min-height: 680px)');
let shotsMeasured = false;

function equalizeProjectImages(currentId) {
  const detail = $('#project .page-body');
  detail.style.removeProperty('--shot-w');
  shotsMeasured = true;
  if (!fitMode.matches) return renderProject(currentId);
  let smallest = Infinity;
  P.forEach((p) => {
    renderProject(p.id);
    const shot = detail.querySelector('.shot').getBoundingClientRect();
    const frame = detail.querySelector('.photo-frame');
    const pad = parseFloat(getComputedStyle(frame).paddingLeft) || 0;
    const byWidth = Math.min(shot.width * 0.88, 560);
    const byHeight = (shot.height - 2 * pad - 4) * 16 / 9 + 2 * pad + 4;
    smallest = Math.min(smallest, byWidth, byHeight);
  });
  detail.style.setProperty('--shot-w', `${Math.max(120, Math.floor(smallest))}px`);
  renderProject(currentId);
}

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    shotsMeasured = false;
    if (currentView.startsWith('project:')) equalizeProjectImages(currentView.slice(8));
  }, 150);
});


const tabs = [...document.querySelectorAll('.nav-tab')];
const panels = [...document.querySelectorAll('.page-view')];
const navigation = $('#main-nav');
const header = $('.site-header');
const portfolioApp = $('.portfolio-app');
const homeNavSlot = $('#home-nav-slot');
const initializingScreen = $('#initializing-screen');
const initializingDots = initializingScreen.querySelector('.initializing-dots');

const ORDER = ['home', 'about', 'skills', 'work', ...P.map((p) => `project:${p.id}`), 'achievements', 'media', 'contact'];
let currentView = 'home';


const FIRST_LOAD_MIN = 3600; 
const SHOW_DELAY = 150;      
const MIN_VISIBLE = 450;     
const MAX_WAIT = 8000;       

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const loader = {
  visible: true, 
  shownAt: performance.now(),
  dotTimer: null,
  dots() {
    clearInterval(this.dotTimer);
    let n = 0;
    initializingDots.textContent = '';
    this.dotTimer = setInterval(() => {
      n = (n + 1) % 4;
      initializingDots.textContent = '.'.repeat(n);
    }, 400);
  },
  show() {
    if (this.visible) return;
    this.visible = true;
    this.shownAt = performance.now();
    this.dots();
    initializingScreen.classList.remove('is-done');
  },
  async hide(minVisible = MIN_VISIBLE) {
    if (!this.visible) return;
    const left = minVisible - (performance.now() - this.shownAt);
    if (left > 0) await wait(left);
    this.visible = false;
    initializingScreen.classList.add('is-done');
    setTimeout(() => { if (!this.visible) clearInterval(this.dotTimer); }, 350);
  }
};
loader.dots();

function imagesReady(root) {
  const pending = [...root.querySelectorAll('img')]
    .filter((img) => !img.complete)
    .map((img) => new Promise((resolve) => {
      img.addEventListener('load', resolve, { once: true });
      img.addEventListener('error', resolve, { once: true });
    }));
  return Promise.race([Promise.all(pending), wait(MAX_WAIT)]);
}

let booting = true;
let revealToken = 0;

function revealWhenReady(panel) {
  const token = ++revealToken;
  if (booting) return; 
  const notReady = [...panel.querySelectorAll('img')].some((img) => !img.complete);
  if (!notReady) {
    panel.classList.remove('is-pending');
    if (loader.visible) loader.hide();
    return;
  }
  panel.classList.add('is-pending');
  const showTimer = setTimeout(() => { if (token === revealToken) loader.show(); }, SHOW_DELAY);
  imagesReady(panel).then(() => {
    if (token !== revealToken) return; 
    clearTimeout(showTimer);
    panel.classList.remove('is-pending');
    loader.hide();
  });
}

function preloadAll() {
  const urls = new Set([
    ...[...document.querySelectorAll('img')].map((img) => img.getAttribute('src')),
    ...[...document.querySelectorAll('[data-pop]')].map((el) => el.dataset.pop),
    ...P.map((p) => p.img)
  ].filter(Boolean));
  urls.forEach((url) => { new Image().src = url; });
}

const toHash = (view) => view.startsWith('project:') ? `work-${view.slice(8)}` : view;

function fromHash(hash) {
  if (hash.startsWith('work-')) {
    const id = hash.slice(5);
    return P.some((p) => p.id === id) ? `project:${id}` : 'work';
  }
  return ORDER.includes(hash) ? hash : 'home';
}

function showView(view, updateAddress = true) {
  if (!ORDER.includes(view)) view = 'home';
  currentView = view;

  const isProject = view.startsWith('project:');
  const panelId = isProject ? 'project' : view;
  if (isProject) renderProject(view.slice(8));

  const isHome = view === 'home';
  portfolioApp.classList.toggle('is-window', !isHome);
  panels.forEach((panel) => { panel.hidden = panel.id !== panelId; panel.classList.remove('is-pending'); });
  if (isProject && !shotsMeasured && !booting) equalizeProjectImages(view.slice(8));
  revealWhenReady($(`#${panelId}`));

  const activeTab = isHome ? null : $(`#${panelId}`).dataset.tab;
  tabs.forEach((tab) => {
    const selected = tab.dataset.view === activeTab;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = isHome || selected ? 0 : -1;
  });

  if (isHome) {
    homeNavSlot.append(navigation);
    navigation.classList.add('main-nav--in-page');
    navigation.setAttribute('role', 'menu');
    tabs.forEach((t) => t.setAttribute('role', 'menuitem'));
  } else {
    header.append(navigation);
    navigation.classList.remove('main-nav--in-page');
    navigation.setAttribute('role', 'tablist');
    tabs.forEach((t) => t.setAttribute('role', 'tab'));
  }

  $('#pager-next').disabled = !isHome && $(`#${panelId}`).dataset.tab === C.nav[C.nav.length - 1].view;

  const pageBody = $(`#${panelId} .page-body`);
  if (pageBody && !isProject) pageBody.scrollTop = 0;

  if (updateAddress && window.location.hash !== `#${toHash(view)}`) {
    history.replaceState(null, '', `#${toHash(view)}`);
  }
}

const TAB_ORDER = C.nav.map((n) => n.view);

function currentTabIndex() {
  if (currentView === 'home') return -1;
  const panelId = currentView.startsWith('project:') ? 'project' : currentView;
  return TAB_ORDER.indexOf($(`#${panelId}`).dataset.tab);
}

function step(direction) {
  const i = currentTabIndex() + direction;
  if (i < 0) showView('home');
  else if (i < TAB_ORDER.length) showView(TAB_ORDER[i]);
}

const popup = $('#popup');
let lastFocus = null;

function openPopup(src, caption) {
  lastFocus = document.activeElement;
  $('#popup-img').src = src;
  $('#popup-img').alt = caption || '';
  $('#popup-caption').textContent = caption || '';
  popup.hidden = false;
  $('#popup-close').focus();
}

function closePopup() {
  popup.hidden = true;
  if (lastFocus) lastFocus.focus();
}

$('#popup-close').addEventListener('click', closePopup);
popup.addEventListener('click', (e) => { if (e.target === popup) closePopup(); });

let toastTimer;
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-view], [data-pop], [data-missing]');
  if (!el) return;
  if (el.hasAttribute('data-missing')) {
    e.preventDefault();
    toast(UI.missingLink(el.textContent.trim()));
  } else if (el.dataset.pop) {
    openPopup(el.dataset.pop, el.dataset.caption);
  } else {
    showView(el.dataset.view);
  }
});

$('#pager-back').addEventListener('click', () => step(-1));
$('#pager-next').addEventListener('click', () => step(1));


tabs.forEach((tab) =>
{
  tab.addEventListener('keydown', (event) => {
    const keys = currentView === 'home' ? { ArrowDown: 1, ArrowUp: -1 } : { ArrowRight: 1, ArrowLeft: -1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    event.stopPropagation();
    const index = (tabs.indexOf(tab) + keys[event.key] + tabs.length) % tabs.length;
    tabs[index].focus();
    if (currentView !== 'home') showView(tabs[index].dataset.view);
  });
  tab.addEventListener('mouseenter', () => { if (currentView === 'home') tab.focus({ preventScroll: true }); });
});


document.addEventListener('keydown', (event) =>
{
  if (!popup.hidden) {
    if (event.key === 'Escape') closePopup();
    return;
  }
  if (currentView === 'home') return;
  if (event.key === 'Escape') showView('home');
  else if (event.key === 'ArrowRight') step(1);
  else if (event.key === 'ArrowLeft') step(-1);
});

window.addEventListener('hashchange', () => showView(fromHash(window.location.hash.slice(1)), false));

showView(fromHash(window.location.hash.slice(1)), false);

Promise.all([
  wait(FIRST_LOAD_MIN),
  document.fonts ? document.fonts.load('16px ModernDOS8x16').then(() => document.fonts.ready).catch(() => null) : null,
  imagesReady(panels.find((p) => !p.hidden))
]).then(async () => {
  booting = false;
  if (currentView.startsWith('project:')) equalizeProjectImages(currentView.slice(8));
  portfolioApp.classList.remove('is-loading');
  await loader.hide(0);
  if (currentView === 'home') tabs[0].focus({ preventScroll: true });
  preloadAll();
});