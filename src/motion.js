import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function watchAmbient(element, animations) {
  let visible = false;
  const sync = () => {
    const shouldPlay = visible && !document.hidden && !document.documentElement.classList.contains('detail-open');
    animations.forEach((animation) => animation.paused(!shouldPlay));
  };
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(element);
  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', sync);
}

function setupSmoothWheel() {
  const lenis = new Lenis({ lerp: 0.1, autoRaf: false });
  let frame = 0;
  const tick = (time) => {
    lenis.raf(time);
    frame = lenis.isScrolling === 'smooth' ? requestAnimationFrame(tick) : 0;
  };
  lenis.on('virtual-scroll', ({ event }) => {
    if (event.type === 'wheel' && !event.ctrlKey && !frame) frame = requestAnimationFrame(tick);
  });
}

function setupProjectReveals(gsap) {
  const grid = $('.projects');
  const entered = new WeakSet();
  const observer = new IntersectionObserver((entries) => {
    const incoming = [];
    for (const entry of entries) {
      const element = entry.target;
      if (!entry.isIntersecting) {
        // La propia entrada desplaza el elemento. La salida se mide sin ese desplazamiento.
        const top = entry.boundingClientRect.top - (Number(gsap.getProperty(element, 'y')) || 0);
        if (top >= (entry.rootBounds?.bottom ?? innerHeight)) entered.delete(element);
        continue;
      }
      if (entered.has(element)) continue;
      entered.add(element);
      if (!grid.hasAttribute('data-filtering')) incoming.push(element);
    }
    if (!incoming.length) return;
    gsap.fromTo(incoming, { opacity: 0.06, y: 58 }, {
      opacity: 1, y: 0, duration: 0.72, stagger: 0.09, ease: 'power2.out', overwrite: 'auto', clearProps: 'opacity',
    });
  }, { threshold: 0.04 });
  for (const element of $$('.filters, .projects .card')) observer.observe(element);
}

export function setupAnimations(gsap) {
  setupSmoothWheel();
  gsap.registerPlugin(ScrollTrigger);
  const revealBatch = (selector, from, to, start = 'top 90%') => {
    const targets = $$(selector);
    ScrollTrigger.batch(targets, { once: true, start, onEnter: (elements) => {
      gsap.from(elements, { ...from, y: from.y ?? 0, opacity: 0.45, duration: to.duration, stagger: to.stagger, ease: to.ease, clearProps: 'transform,opacity' });
    } });
  };
  // marquee infinito que acelera con la velocidad de scroll
  const loop = gsap.to('.marquee__track', { xPercent: -50, duration: 28, ease: 'none', repeat: -1, paused: true });
  watchAmbient($('.marquee'), [loop]);
  ScrollTrigger.create({
    trigger: '.marquee', start: 'top bottom', end: 'bottom top',
    onUpdate: (self) => {
      if (loop.paused()) return;
      const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
      gsap.to(loop, { timeScale: Math.abs(v) > 1 ? v : self.direction || 1, duration: 0.2, overwrite: true });
      gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.25, ease: 'power2.out' });
    },
  });

  // entrada del hero
  if (scrollY < innerHeight && !location.hash.startsWith('#p/')) gsap
    .timeline({ defaults: { ease: 'expo.out' } })
    .set('.misreg', { '--mx': '40px', '--my': '-20px' })
    .from('.misreg', { yPercent: 110, rotate: 6, opacity: 0, duration: 1.3, stagger: 0.12 })
    .to('.misreg', { '--mx': '4px', '--my': '3px', duration: 1.4, ease: 'elastic.out(1, .4)' }, '-=.7')
    .from('.hero__status', { y: -20, opacity: 0, duration: 0.8 }, '-=1.4')
    .from('.hero__lead, .hero__actions, .hero__hint', { y: 30, opacity: 0, duration: 0.9, stagger: 0.08 }, '-=1.2')
    .fromTo('.hero__lead .hl', { '--hl-scale': 0 }, { '--hl-scale': 1, duration: 0.8, ease: 'power3.inOut' }, '-=.6')
    .from('.shape', { scale: 0, rotate: -90, duration: 1.1, stagger: 0.08, ease: 'back.out(1.8)' }, '-=1.4')
    .from('.nav', { top: -90, duration: 0.9 }, '-=1.2');

  // formas flotando + parallax de salida
  const floating = $$('.shape').map((shape, i) => gsap.to(shape, { rotate: i % 2 ? 25 : -25, yPercent: 15, duration: 3 + i, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true }));
  watchAmbient($('.hero'), floating);
  gsap.to('.hero__shapes', { yPercent: 40, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__title', { yPercent: 18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'center center', end: 'bottom top', scrub: true } });

  // títulos de sección
  $$('.section__head').forEach((head) => {
    gsap
      .timeline({ scrollTrigger: { trigger: head, start: 'top 85%', once: true } })
      .from(head.querySelector('.section__num'), { scale: 0, rotate: -120, duration: 0.6, ease: 'back.out(2)' })
      .from(head.querySelector('.section__title'), { yPercent: 60, opacity: 0, skewY: 4, duration: 0.9, ease: 'expo.out' }, '<.1')
      .fromTo(head.querySelectorAll('.hl'), { '--hl-scale': 0 }, { '--hl-scale': 1, duration: 0.7, ease: 'power3.inOut' }, '-=.4');
  });

  revealBatch('.reveal', { y: 50 }, { y: 0, duration: 0.9, stagger: 0.1, ease: 'expo.out' }, 'top 88%');
  revealBatch('.chip', { scale: 0, rotate: () => gsap.utils.random(-20, 20) }, { scale: 1, rotate: 0, duration: 0.5, stagger: 0.025, ease: 'back.out(2)', clearProps: 'transform' }, 'top 92%');
  setupProjectReveals(gsap);
  revealBatch('.cert', { scale: 0.5, rotate: () => gsap.utils.random(-12, 12) }, { scale: 1, rotate: 0, duration: 0.7, stagger: 0.06, ease: 'back.out(1.7)', clearProps: 'transform' }, 'top 92%');
  revealBatch('.extra', { y: 90, rotate: (i) => (i - 1) * 5 }, { y: 0, rotate: 0, duration: 1, stagger: 0.12, ease: 'expo.out', clearProps: 'transform' }, 'top 88%');
  revealBatch('.service', { y: 50 }, { y: 0, duration: 0.8, stagger: 0.07, ease: 'expo.out', clearProps: 'transform' }, 'top 90%');
  revealBatch('.steps li', { x: -30 }, { x: 0, duration: 0.6, stagger: 0.08, ease: 'back.out(1.6)', clearProps: 'transform' }, 'top 92%');

  // contadores
  $$('[data-count]').forEach((el) => {
    const obj = { v: 0 };
    gsap.to(obj, {
      v: +el.dataset.count,
      duration: 1.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => (el.textContent = Math.round(obj.v)),
    });
  });

  // DuoQIT: el bloque se destapa y las capturas flotan a distinta velocidad
  gsap.fromTo(
    '.biz__hero',
    { clipPath: 'inset(12% 6% 12% 6% round 28px)' },
    { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none', scrollTrigger: { trigger: '.biz__hero', start: 'top 95%', end: 'top 45%', scrub: 0.6 } },
  );
  gsap.fromTo('.biz__browser', { yPercent: 14 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.biz__hero', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.biz__phone', { yPercent: 30 }, { yPercent: -20, ease: 'none', scrollTrigger: { trigger: '.biz__hero', start: 'top bottom', end: 'bottom top', scrub: true } });

  // línea de tiempo que se dibuja con el scroll
  $$('.timeline').forEach((tl) => {
    gsap.fromTo(tl, { '--line': 0 }, { '--line': 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } });
  });
  revealBatch('.tl-item', { x: 40 }, { x: 0, duration: 0.8, stagger: 0.1, ease: 'expo.out', clearProps: 'transform' }, 'top 88%');

  // contacto
  gsap
    .timeline({ scrollTrigger: { trigger: '.contact', start: 'top 75%', once: true } })
    .from('.contact__kicker', { y: 20, opacity: 0, duration: 0.6 })
    .from('.contact__title .line', { yPercent: 100, opacity: 0, duration: 1, stagger: 0.12, ease: 'expo.out' }, '<.1')
    .fromTo('.contact__title .hl', { '--hl-scale': 0 }, { '--hl-scale': 1, duration: 0.7, ease: 'power3.inOut' }, '-=.4')
    .from('.contact__mail', { scale: 0.6, opacity: 0, duration: 0.8, ease: 'back.out(1.8)', clearProps: 'transform' }, '-=.5')
    .from('.contact__links', { y: 30, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, '-=.5');
}
