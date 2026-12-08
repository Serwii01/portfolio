import gsap from 'gsap';
import { icon } from './icons.js';
import { links, projects, archivedProjects, categories, clientSites, duoqit, work, studies, certs, extras, stack } from './data.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const host = (url) => new URL(url).hostname.replace('www.', '');
const shot = (slug, n, width) => `shots/${slug}-${n}${width ? '-' + width : ''}.webp`;
const catLabel = Object.fromEntries(categories.map((c) => [c.id, c.label]));
const body = document.body;
const initialCategory = categories[0].id;

function matchesCategory(project, category) {
  if (category === 'selected') return Boolean(project.featured);
  return category === 'all' || project.cat === category;
}

/* ===== Render ===== */
function browserFrame(url, src, alt, cls = '') {
  return `
    <figure class="browser ${cls}">
      <div class="browser__bar"><i></i><i></i><i></i><span>${esc(url)}</span></div>
      <img src="${src}" alt="${esc(alt)}" ${cls === 'gallery__main' ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />
    </figure>`;
}
function phoneFrame(src, alt, cls = '') {
  return `<figure class="phone ${cls}"><img src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async" /></figure>`;
}

function render() {
  $$('[data-link]').forEach((a) => (a.href = links[a.dataset.link]));
  $$('[data-icon]').forEach((el) => el.insertAdjacentHTML(el.hasAttribute('data-icon-after') ? 'beforeend' : 'afterbegin', icon(el.dataset.icon)));
  $('.contact__mail-text').textContent = links.email;
  const projectCount = $('[data-project-count]');
  projectCount.textContent = projects.length;
  projectCount.dataset.count = projects.length;
  $('.year').textContent = new Date().getFullYear();

  const words = ['Java', 'Spring Boot', 'Angular', 'React', 'TypeScript', 'Astro', 'MySQL', 'Docker', 'Git', 'JavaFX', 'Supabase', 'MapLibre'];
  const row = words.map((w) => `<span>${w}</span>`).join('');
  $('.marquee__track').innerHTML = row + row;

  $('#stack').innerHTML = stack
    .map((g) => `<div class="stack__group reveal"><h3>${g.group}</h3><div class="chips">${g.items.map((i) => `<span class="chip">${i}</span>`).join('')}</div></div>`)
    .join('');

  const counts = Object.fromEntries(categories.map((c) => [c.id, projects.filter((project) => matchesCategory(project, c.id)).length]));
  $('.filters').innerHTML = categories
    .map((c, i) => `<button class="filter" role="tab" id="project-filter-${c.id}" aria-controls="project-results" data-cat="${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${c.label}<sup>${counts[c.id]}</sup></button>`)
    .join('');

  $('.projects').innerHTML = projects
    .map(
      (p) => `
      <article class="card${matchesCategory(p, initialCategory) ? '' : ' is-hidden'}${p.shots ? ' has-shot' : ''}${p.assetGallery ? ' card--asset' : ''}" data-cat="${p.cat}" data-accent="${p.accent}" data-open="${p.slug}">
        <div class="card__visual">
          ${
            p.shots
              ? `<img src="${shot(p.slug, 1, 640)}" srcset="${shot(p.slug, 1, 320)} 320w, ${shot(p.slug, 1, 640)} 640w" sizes="(max-width: 650px) 92vw, (max-width: 980px) 45vw, 390px" alt="Captura de ${esc(p.name)}" loading="lazy" decoding="async" /><span class="card__icon">${icon(p.icon)}</span>`
              : `<span class="card__name-bg" aria-hidden="true">${esc(p.name)}</span><span class="card__glyph">${icon(p.icon)}</span>`
          }
        </div>
        <div class="card__body">
          <div class="card__top"><h3 class="card__title">${esc(p.name)}</h3><span class="card__year">${p.year}</span></div>
          <p class="card__desc">${esc(p.desc)}</p>
          <div class="card__tags">${p.tags.slice(0, 4).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
          <div class="card__links">
            <button type="button" class="card__more" data-open="${p.slug}">Ver proyecto ${icon('ArrowRight')}</button>
            ${p.demo ? `<a class="card__ico" href="${p.demo}" target="_blank" rel="noopener" title="Abrir ${host(p.demo)}" aria-label="Abrir web de ${esc(p.name)}">${icon('ArrowUpRight')}</a>` : ''}
            <a class="card__ico" href="${p.repo}" target="_blank" rel="noopener" title="Código en GitHub" aria-label="Código de ${esc(p.name)} en GitHub">${icon('Github')}</a>
          </div>
        </div>
      </article>`,
    )
    .join('');

  $('.clients__list').innerHTML = clientSites
    .map((c) => `<a href="${esc(c.url)}" target="_blank" rel="noopener"><b>${esc(c.name)}</b> <small>${esc(c.what)}</small></a>`)
    .join('');

  const d = duoqit;
  $('.biz').innerHTML = `
    <div class="biz__hero">
      <div class="biz__text">
        <span class="biz__logo">Duo<b>Q</b>IT</span>
        <p class="biz__tagline">${esc(d.tagline)}</p>
        <p class="biz__desc">${esc(d.desc)}</p>
        <div class="biz__actions">
          <a class="btn btn--c" href="${d.demo}" target="_blank" rel="noopener">Ver web ${icon('ArrowUpRight')}</a>
          <button type="button" class="btn btn--ghost" data-open="duoqit">Más info ${icon('ArrowRight')}</button>
        </div>
      </div>
      <div class="biz__shots" data-open="duoqit">
        ${browserFrame(host(d.demo), shot('duoqit', 1, 640), 'Portada de la web de DuoQIT', 'biz__browser')}
        ${phoneFrame(shot('duoqit', 'm'), 'Web de DuoQIT en móvil', 'biz__phone')}
      </div>
    </div>
    <div class="services">
      ${d.services
        .map(
          (s, i) => `
        <div class="service" data-accent="${['c', 'm', 'y'][i % 3]}">
          <span class="service__icon">${icon(s.icon)}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
        </div>`,
        )
        .join('')}
    </div>
    <ol class="steps">${d.steps.map((s, i) => `<li><b>${String(i + 1).padStart(2, '0')}</b>${esc(s)}</li>`).join('')}</ol>`;

  $('#work').innerHTML = work
    .map(
      (w) => `
    <li class="tl-item" data-accent="${w.accent}">
      <div class="tl-card">
        <span class="tl-date">${w.date}</span>
        <h4 class="tl-title">${esc(w.role)}</h4>
        <p class="tl-org">${esc(w.org)} · ${esc(w.place)}</p>
        <ul class="tl-points">${w.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </div>
    </li>`,
    )
    .join('');

  $('#studies').innerHTML = studies
    .map(
      (s) => `
    <li class="tl-item" data-accent="${s.accent}">
      <div class="tl-card">
        <span class="tl-date">${s.date}</span>${s.now ? '<span class="tl-now">En curso</span>' : ''}
        <h4 class="tl-title">${esc(s.title)}</h4>
        <p class="tl-org">${esc(s.org)}</p>
      </div>
    </li>`,
    )
    .join('');

  $('.certs').innerHTML = certs
    .map(
      (c) => `
    <div class="cert">
      <span class="cert__icon">${icon(c.icon)}</span>
      <h3 class="cert__name">${esc(c.name)}</h3>
      <span class="cert__meta">${esc(c.by)} · ${c.date}</span>
    </div>`,
    )
    .join('');

  $('.extras').innerHTML = extras
    .map(
      (e) => `
    <article class="extra" data-accent="${e.accent}">
      <span class="extra__icon">${icon(e.icon)}</span>
      <h3>${esc(e.title)}</h3>
      <span class="extra__by">${esc(e.by)}</span>
      <p>${esc(e.text)}</p>
    </article>`,
    )
    .join('');
}

/* ===== Smooth scroll ===== */
function setupScroll() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = a.getAttribute('href') === '#top' ? 0 : $(a.getAttribute('href'));
    if (target === null) return;
    e.preventDefault();
    closeMenu();
    if (target === 0) window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
    else target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
  });
}

/* ===== Navegación ===== */
function closeMenu() {
  if (!body.classList.contains('menu-open')) return;
  body.classList.remove('menu-open');
  $('.burger').setAttribute('aria-expanded', 'false');
  $('.menu').setAttribute('aria-hidden', 'true');
}
function setupNav() {
  const nav = $('.nav');
  $('.burger').addEventListener('click', () => {
    if (body.classList.contains('menu-open')) return closeMenu();
    body.classList.add('menu-open');
    $('.burger').setAttribute('aria-expanded', 'true');
    $('.menu').setAttribute('aria-hidden', 'false');
    if (!reduced) gsap.fromTo('.menu a', { yPercent: 80, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.06, duration: 0.6, delay: 0.15, ease: 'back.out(1.6)' });
  });

  const progress = $('.progress');
  const sections = $$('.nav__links a').map((link) => [link, $(link.getAttribute('href'))]);
  let lastScroll = scrollY;
  let frame = 0;
  const update = () => {
    frame = 0;
    const top = scrollY;
    if (top !== lastScroll) {
      nav.classList.toggle('is-hidden', top > lastScroll && top > 400 && !body.classList.contains('menu-open'));
    }
    lastScroll = top;
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX(' + (scrollable > 0 ? top / scrollable : 0) + ')';
    for (const [link, section] of sections) {
      const bounds = section.getBoundingClientRect();
      link.classList.toggle('is-active', bounds.top <= innerHeight / 2 && bounds.bottom > innerHeight / 2);
    }
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  update();
}

/* ===== Paleta: espacio para barajar (guiño a Coolors) ===== */
const palettes = [
  ['--magenta', '--cyan', '--yellow'],
  ['--cyan', '--yellow', '--magenta'],
  ['--yellow', '--magenta', '--cyan'],
  ['--magenta', '--yellow', '--cyan'],
  ['--cyan', '--magenta', '--yellow'],
  ['--yellow', '--cyan', '--magenta'],
];
let paletteIndex = 0;
function shufflePalette() {
  paletteIndex = (paletteIndex + 1 + Math.floor(Math.random() * (palettes.length - 1))) % palettes.length;
  const [m, c, y] = palettes[paletteIndex];
  const root = document.documentElement.style;
  root.setProperty('--a-m', `var(${m})`);
  root.setProperty('--a-c', `var(${c})`);
  root.setProperty('--a-y', `var(${y})`);
  toast('Nueva paleta');
}
function setupPalette() {
  $('.shuffle').addEventListener('click', shufflePalette);
  addEventListener('keydown', (e) => {
    if (e.code !== 'Space' || e.repeat || isDetailOpen) return;
    if (e.target.closest('button, a, input, textarea, select, [contenteditable]')) return;
    e.preventDefault();
    shufflePalette();
  });
}

let toastTimer;
function toast(msg) {
  const el = $('.toast');
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 1600);
}

/* ===== Filtros de proyectos ===== */
// Sale lo visible, se cambia la rejilla y entra lo nuevo; la altura se anima para que lo de abajo no pegue saltos.
function setupFilters() {
  const grid = $('.projects');
  const filterList = $('.filters');
  const buttons = $$('.filter', filterList);
  const cards = $$('.card', grid);
  let busy = null;

  function activate(btn) {
    if (!btn || btn.getAttribute('aria-selected') === 'true') return;
    for (const button of buttons) {
      button.setAttribute('aria-selected', String(button === btn));
      button.tabIndex = button === btn ? 0 : -1;
    }
    grid.setAttribute('aria-labelledby', btn.id);
    const show = (_, index) => matchesCategory(projects[index], btn.dataset.cat);

    busy?.kill();
    grid.toggleAttribute('data-filtering', !reduced);
    gsap.killTweensOf(cards);
    const swap = () => {
      const h0 = grid.offsetHeight;
      gsap.set(grid, { clearProps: 'height' });
      cards.forEach((card, index) => {
        card.classList.toggle('is-hidden', !show(card, index));
        card.dataset.in = '1';
      });
      const next = cards.filter(show);
      const h1 = grid.offsetHeight;
      if (reduced) return gsap.set(next, { opacity: 1, clearProps: 'transform' });
      busy = gsap
        .timeline({ onComplete: () => grid.removeAttribute('data-filtering') })
        .fromTo(grid, { height: h0 }, { height: h1, duration: 0.45, ease: 'power3.inOut', clearProps: 'height' })
        .fromTo(next, { opacity: 0, y: 30, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out', clearProps: 'y,scale' }, 0.05);
    };
    const visible = cards.filter((c) => !c.classList.contains('is-hidden'));
    if (reduced) return swap();
    busy = gsap.to(visible, { opacity: 0, y: 14, scale: 0.97, duration: 0.2, stagger: 0.015, ease: 'power1.in', onComplete: swap });
  }

  filterList.addEventListener('click', (event) => activate(event.target.closest('.filter')));
  filterList.addEventListener('keydown', (event) => {
    const index = buttons.indexOf(event.target);
    if (index < 0) return;
    const indexes = { Home: 0, End: buttons.length - 1, ArrowLeft: (index - 1 + buttons.length) % buttons.length, ArrowRight: (index + 1) % buttons.length };
    if (!Object.hasOwn(indexes, event.key)) return;
    event.preventDefault();
    const next = buttons[indexes[event.key]];
    next.focus();
    activate(next);
  });
}

/* ===== Vista de detalle de proyecto ===== */
const detail = $('.detail');
const panel = $('.detail__panel');
const backdrop = $('.detail__backdrop', detail);
const pageRegions = $$('.nav, .menu, main, .footer');
let isDetailOpen = false;
let lastFocus = null;
const findProject = (slug) => (slug === duoqit.slug ? duoqit : projects.find((p) => p.slug === slug) ?? archivedProjects.find((p) => p.slug === slug));

function detailHTML(p) {
  const n = p.shots || 0;
  const images = Array.from({ length: n }, (_, index) => ({
    id: index + 1,
    label: p.shotLabels?.[index] || 'Captura ' + (index + 1) + ' de ' + p.name,
  }));
  if (p.mobile) images.push({ id: 'm', label: p.mobileLabel || p.name + ' en móvil' });
  const first = images[0];
  const sections = p.sections ?? [];
  const sectionIndex = sections.length >= 5
    ? `<nav class="detail__index" aria-label="Secciones del caso de estudio"><b>En esta ficha</b><ul>${sections.map(([title], index) => `<li><button type="button" data-case-section="${index}">${esc(title)}</button></li>`).join('')}</ul></nav>`
    : '';
  const caseStudy = sections.length
    ? `${sectionIndex}<div class="detail__case" data-accent="${p.accent}">${sections.map(([title, paragraphs], index) => `<section><h3 id="case-section-${index}" tabindex="-1">${esc(title)}</h3>${paragraphs.map((text) => `<p>${esc(text)}</p>`).join('')}</section>`).join('')}</div>`
    : '';
  const frameLabel = p.galleryLabel ?? (p.demo ? host(p.demo) : p.repo.replace('https://', ''));
  const gallery = first
    ? `
      <section class="gallery${p.assetGallery ? ' gallery--asset' : ''}" aria-label="Galería de ${esc(p.name)}">
        <h3 class="gallery__title">Galería</h3>
        <div class="gallery__stage${p.mobile ? ' gallery__stage--with-phone' : ''}">
          ${browserFrame(frameLabel, shot(p.slug, first.id), first.label, 'gallery__main')}
          ${p.mobile ? phoneFrame(shot(p.slug, 'm'), images.at(-1).label, 'gallery__phone') : ''}
        </div>
        <div class="gallery__controls">
          ${images.length > 1 ? `<button type="button" class="gallery__step" data-gallery-step="-1" aria-label="Captura anterior">${icon('ArrowLeft')}</button><button type="button" class="gallery__step" data-gallery-step="1" aria-label="Captura siguiente">${icon('ArrowRight')}</button>` : ''}
          <p class="gallery__caption" aria-live="polite"><span data-gallery-count>1 / ${images.length}</span> <b data-gallery-label>${esc(first.label)}</b></p>
          <a data-gallery-full href="${shot(p.slug, first.id)}" target="_blank" rel="noopener">Ver imagen completa ${icon('ArrowUpRight')}</a>
        </div>
        ${images.length > 1 ? `<div class="gallery__thumbs">${images.map(({ id, label }, i) => `
          <button type="button" class="thumb${i ? '' : ' is-on'}" data-src="${shot(p.slug, id)}" data-label="${esc(label)}" data-format="${id}" aria-label="Ver ${esc(label)}" aria-pressed="${i === 0}">
            <img src="${shot(p.slug, id, 320)}" alt="" loading="lazy" decoding="async" />
            <span class="thumb__label">${esc(label)}</span>
          </button>`).join('')}</div>` : ''}
      </section>`
    : '';

  const idx = projects.indexOf(p);
  const nav =
    idx >= 0
      ? `<nav class="detail__nav" aria-label="Otros proyectos">
          <button type="button" data-go="${projects[(idx - 1 + projects.length) % projects.length].slug}">${icon('ArrowLeft')} ${esc(projects[(idx - 1 + projects.length) % projects.length].name)}</button>
          <button type="button" data-go="${projects[(idx + 1) % projects.length].slug}">${esc(projects[(idx + 1) % projects.length].name)} ${icon('ArrowRight')}</button>
        </nav>`
      : '';

  return `
    <button type="button" class="detail__close" data-close aria-label="Cerrar">${icon('X')}</button>
    <header class="detail__head" data-accent="${p.accent}">
      <div class="detail__meta">
        <span class="detail__icon">${icon(p.icon)}</span>
        <span class="pill">${p.cat ? catLabel[p.cat] : 'Mi empresa'}</span>
        <span class="pill">${p.year}</span>
      </div>
      <h2 class="detail__title" id="detail-title">${esc(p.name)}</h2>
      <p class="detail__lead">${esc(p.desc)}</p>
      <div class="detail__actions">
        ${p.sections ? `<button type="button" class="btn" data-read-project>Leer caso de estudio ${icon('ArrowRight')}</button>` : ''}
        ${p.demo ? `<a class="btn btn--ink" href="${p.demo}" target="_blank" rel="noopener">Visitar web ${icon('ArrowUpRight')}</a>` : ''}
        ${p.packageUrl ? `<a class="btn btn--ink" href="${esc(p.packageUrl)}" target="_blank" rel="noopener">Ver en npm ${icon('ArrowUpRight')}</a>` : ''}
        ${p.email ? `<a class="btn" href="mailto:${p.email}">${icon('Mail')} Pedir presupuesto</a>` : ''}
        ${p.repo ? `<a class="btn" href="${p.repo}" target="_blank" rel="noopener">${icon('Github')} Código</a>` : ''}
        <button type="button" class="btn" data-share-project>Copiar enlace</button>
        <input class="detail__share-url" aria-label="Enlace a la ficha" readonly hidden />
      </div>
    </header>
    ${gallery}
    <div class="detail__body" tabindex="-1" data-accent="${p.accent}">
      <div class="detail__text">
        <h3>Sobre el proyecto</h3>
        ${p.long.map((t) => `<p>${esc(t)}</p>`).join('')}
        ${p.services ? `<h3>Servicios</h3><ul class="detail__services">${p.services.map((s) => `<li>${icon(s.icon)}<span><b>${esc(s.title)}.</b> ${esc(s.text)}</span></li>`).join('')}</ul>` : ''}
      </div>
      <aside class="detail__aside">
        <h3>Lo más destacado</h3>
        <ul class="detail__highlights">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
        <h3>Stack</h3>
        <div class="card__tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
      </aside>
    </div>
    ${caseStudy}
    ${p.evidence ? `<section class="detail__evidence"><h3>${esc(p.evidence.title)}</h3><pre><code>${esc(p.evidence.text)}</code></pre></section>` : ''}
    ${nav}`;
}

function animateDetailIn() {
  if (reduced) return;
  gsap.fromTo(
    panel.querySelectorAll('.detail__head > *, .gallery, .detail__noshot, .detail__body > *, .detail__nav'),
    { y: 36, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: 'expo.out', delay: 0.15 },
  );
  const phone = panel.querySelector('.gallery__phone');
  if (phone) gsap.fromTo(phone, { y: 80, rotate: 8 }, { y: 0, rotate: 3, duration: 1, ease: 'back.out(1.4)', delay: 0.4 });
}

function openDetail(slug, mode = 'push', opener) {
  const p = findProject(slug);
  if (!p) return;
  panel.innerHTML = detailHTML(p);
  panel.scrollTop = 0;
  if (mode === 'push') history.pushState({ detail: slug }, '', `#p/${slug}`);
  if (mode === 'replace') history.replaceState({ detail: slug }, '', `#p/${slug}`);

  if (!isDetailOpen) {
    isDetailOpen = true;
    gsap.killTweensOf([panel, backdrop]);
    lastFocus = opener ?? (detail.contains(lastFocus) ? null : lastFocus);
    detail.hidden = false;
    for (const region of pageRegions) region.inert = true;
    document.documentElement.classList.add('detail-open');
    if (!reduced) {
      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.4 });
      gsap.fromTo(panel, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: 'expo.out' });
    }
  }
  animateDetailIn();
  panel.querySelector('.detail__close').focus({ preventScroll: true });
}

function closeDetail(fromHistory = false) {
  if (!isDetailOpen) return;
  // si la vista se abrió desde la página, «atrás» deja el historial limpio
  if (!fromHistory && history.state?.detail) return history.back();
  if (!fromHistory) history.replaceState(null, '', location.pathname + location.search);
  isDetailOpen = false;
  const done = () => {
    detail.hidden = true;
    panel.innerHTML = '';
    document.documentElement.classList.remove('detail-open');
    for (const region of pageRegions) region.inert = false;
    if (lastFocus?.isConnected && lastFocus.getClientRects().length) lastFocus.focus({ preventScroll: true });
    else $('.filter[aria-selected="true"]').focus();
    lastFocus = null;
  };
  if (reduced) return done();
  gsap.killTweensOf([panel, backdrop]);
  gsap.to(backdrop, { opacity: 0, duration: 0.35 });
  gsap.to(panel, { yPercent: 100, duration: 0.45, ease: 'power3.in', onComplete: done });
}

function syncDetailWithUrl() {
  const m = location.hash.match(/^#p\/([\w-]+)/);
  if (m && findProject(m[1])) openDetail(m[1], 'none');
  else closeDetail(true);
}

function selectGalleryImage(buttons, index) {
  const button = buttons[index];
  const image = $('.gallery__main img', panel);
  for (const thumb of buttons) {
    thumb.classList.toggle('is-on', thumb === button);
    thumb.setAttribute('aria-pressed', String(thumb === button));
  }
  $('.gallery__stage', panel).classList.toggle('shows-phone', button.dataset.format === 'm');
  $('[data-gallery-count]', panel).textContent = (index + 1) + ' / ' + buttons.length;
  $('[data-gallery-label]', panel).textContent = button.dataset.label;
  $('[data-gallery-full]', panel).href = button.dataset.src;
  image.alt = button.dataset.label;
  image.src = button.dataset.src;
  const strip = button.parentElement;
  if (button.offsetLeft < strip.scrollLeft || button.offsetLeft + button.offsetWidth > strip.scrollLeft + strip.clientWidth) {
    strip.scrollTo({ left: Math.max(0, button.offsetLeft - 4), behavior: reduced ? 'instant' : 'smooth' });
  }
  if (!reduced) gsap.fromTo(image, { opacity: 0.5 }, { opacity: 1, duration: 0.24, overwrite: true });
}

function stepGallery(direction) {
  const buttons = $$('.thumb', panel);
  const index = buttons.findIndex((button) => button.classList.contains('is-on'));
  if (index >= 0) selectGalleryImage(buttons, (index + direction + buttons.length) % buttons.length);
}

function jumpWithinDetail(target) {
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start', behavior: reduced ? 'instant' : 'smooth' });
}

async function shareProject() {
  const url = location.href;
  try {
    await navigator.clipboard.writeText(url);
    toast('Enlace de la ficha copiado');
  } catch {
    const field = $('.detail__share-url', panel);
    if (!field) return;
    field.value = url;
    field.hidden = false;
    field.focus();
    field.select();
  }
}

function setupDetail() {
  document.addEventListener('click', (e) => {
    if (e.target.closest('a[href]:not([href^="#"])')) return;
    const opener = e.target.closest('[data-open]');
    if (opener && !detail.contains(opener)) {
      const focus = opener.matches('button, a') ? opener : $('.card__more, button', opener);
      openDetail(opener.dataset.open, 'push', focus);
    }
  });
  detail.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) return closeDetail();
    if (e.target.closest('[data-read-project]')) return jumpWithinDetail($('.detail__body', panel));
    if (e.target.closest('[data-share-project]')) return shareProject();
    const section = e.target.closest('[data-case-section]');
    if (section) return jumpWithinDetail(document.getElementById('case-section-' + section.dataset.caseSection));
    const go = e.target.closest('[data-go]');
    if (go) {
      gsap.to(panel, { scrollTop: 0, duration: 0.3 });
      return openDetail(go.dataset.go, 'replace');
    }
    const step = e.target.closest('[data-gallery-step]');
    if (step) return stepGallery(Number(step.dataset.galleryStep));
    const thumb = e.target.closest('.thumb');
    if (thumb) {
      const buttons = $$('.thumb', panel);
      selectGalleryImage(buttons, buttons.indexOf(thumb));
    }
  });
  detail.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      const stops = $$('button:not([disabled]), a[href], input:not([disabled])', panel).filter((el) => el.getClientRects().length);
      const current = stops.indexOf(document.activeElement);
      const edge = event.shiftKey ? 0 : stops.length - 1;
      if (current === edge) {
        event.preventDefault();
        (event.shiftKey ? stops.at(-1) : stops[0])?.focus();
      }
      return;
    }
    if (!event.target.closest('.gallery') || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    if (!$('.thumb', panel)) return;
    event.preventDefault();
    stepGallery(event.key === 'ArrowLeft' ? -1 : 1);
  });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (isDetailOpen) closeDetail();
    else closeMenu();
  });
  addEventListener('popstate', syncDetailWithUrl);
  if (location.hash.startsWith('#p/')) syncDetailWithUrl();
}

/* ===== Copiar email ===== */
function setupContact() {
  $('[data-copy]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      toast('Email copiado');
    } catch {
      location.href = `mailto:${links.email}`;
    }
  });
}

/* ===== Cursor e interacciones de ratón ===== */
function setupPointer() {
  if (!finePointer || reduced) return;
  const cursor = $('.cursor');
  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.25, ease: 'power3' });
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.25, ease: 'power3' });
  addEventListener('pointermove', (e) => {
    cursor.classList.add('is-on');
    xTo(e.clientX);
    yTo(e.clientY);
  });
  document.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
  document.addEventListener('pointerover', (e) => {
    cursor.classList.toggle('is-hover', !!e.target.closest('a, button, .card, .cert, .chip, [data-open]'));
  });

  // hero: desajuste de imprenta + formas que siguen al ratón
  const hero = $('.hero');
  const misregs = $$('.misreg');
  const shapes = $$('.shape');
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(misregs, { '--mx': `${4 + nx * 14}px`, '--my': `${3 + ny * 10}px`, duration: 0.6, ease: 'power3', overwrite: 'auto' });
    shapes.forEach((s) => gsap.to(s, { x: nx * 60 * s.dataset.depth, y: ny * 60 * s.dataset.depth, duration: 1, ease: 'power3', overwrite: 'auto' }));
  });

  // tarjetas con inclinación 3D (solo rotación, para no pelear con las animaciones de entrada)
  $$('.card').forEach((card) => {
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power2' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power2' });
    gsap.set(card, { transformPerspective: 900 });
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 7);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 7);
    });
    card.addEventListener('pointerleave', () => {
      rx(0);
      ry(0);
    });
  });
}

if (!location.hash) {
  history.scrollRestoration = 'manual';
  scrollTo(0, 0);
}
render();
setupScroll();
setupNav();
setupPalette();
setupFilters();
setupDetail();
setupContact();
setupPointer();
$$('.card, .cert, .extra, .service, .chip, .tl-item, .reveal, .steps li').forEach((el) => el.classList.add('is-in'));

// Load scroll effects after the first paint. The content is interactive before motion starts.
if (!reduced) requestAnimationFrame(() => requestAnimationFrame(() => {
  import('./motion.js').then(({ setupAnimations }) => setupAnimations(gsap)).catch(console.error);
}));
