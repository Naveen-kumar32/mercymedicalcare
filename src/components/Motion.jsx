import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
// phones: the address bar showing/hiding must not re-measure everything mid-scroll (that is what makes pinned scenes jump)
ScrollTrigger.config({ ignoreMobileResize: true });

export const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* The smooth-scroll instance, shared with the router (jump to top) and anchor links */
let lenis = null;
export const getLenis = () => lenis;

export function scrollTo(target, opts = {}) {
  if (lenis) lenis.scrollTo(target, { offset: -90, duration: 1.2, ...opts });
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: opts.immediate ? 'instant' : 'smooth' });
  else (typeof target === 'string' ? document.querySelector(target) : target)?.scrollIntoView({ behavior: 'smooth' });
}

/* Splits an element's text into word (and optionally letter) spans, once */
export function split(el, letters = false) {
  if (el.dataset.splitDone) return el.querySelectorAll(letters ? '.ch' : '.w');
  el.dataset.splitDone = '1';
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.append(document.createTextNode(part));
          const w = document.createElement('span');
          w.className = 'w';
          if (letters) {
            [...part].forEach((c) => {
              const ch = document.createElement('span');
              ch.className = 'ch';
              ch.textContent = c;
              w.append(ch);
            });
          } else {
            const inner = document.createElement('span');
            inner.className = 'wi';
            inner.textContent = part;
            w.append(inner);
          }
          frag.append(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && child.tagName !== 'BR') walk(child);
    });
  };
  walk(el);
  return el.querySelectorAll(letters ? '.ch' : '.w');
}

/*
 * Declarative scroll animations — add an attribute, get the motion. Scanned on every page and
 * whenever content arrives later (blog posts, reviews …).
 *   data-anim="up | fade | scale | left | right | clip | blur"  entrance as it scrolls into view
 *   data-stagger                                               children enter one after another
 *   data-split                                                 heading words rise from behind a mask
 *   data-scrub-words                                           paragraph lights up word by word with the scroll
 *   data-parallax="0.15"                                       drifts at its own speed (+ slower, − faster)
 *   data-zoom                                                  image settles from 1.25× to 1× while crossing the screen
 *   data-count="42"                                            number counts up when seen
 *   data-marquee="-1 | 1"                                      endless strip whose speed reacts to scrolling
 */
const FROM = {
  up: { y: 60, opacity: 0 },
  fade: { opacity: 0 },
  scale: { scale: 0.88, opacity: 0 },
  left: { x: -80, opacity: 0 },
  right: { x: 80, opacity: 0 },
  blur: { filter: 'blur(14px)', opacity: 0, y: 20 },
  clip: { clipPath: 'inset(100% 0% 0% 0% round 28px)' },
};

function scan(root = document) {
  let found = 0;
  const once = (sel, fn) =>
    root.querySelectorAll(sel).forEach((el) => {
      if (el.dataset.mDone) return;
      el.dataset.mDone = '1';
      found++;
      fn(el);
    });

  once('[data-split]', (el) => {
    const words = split(el);
    gsap.set(el, { opacity: 1 });
    gsap.from(el.querySelectorAll('.wi'), {
      yPercent: 115,
      rotate: 4,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.06,
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
    return words;
  });

  once('[data-scrub-words]', (el) => {
    const words = split(el);
    gsap.fromTo(
      words,
      { opacity: 0.14 },
      { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } }
    );
  });

  once('[data-anim]', (el) => {
    const from = FROM[el.dataset.anim] || FROM.up;
    const targets = el.hasAttribute('data-stagger') ? el.children : el;
    if (el.hasAttribute('data-stagger')) gsap.set(el, { opacity: 1 });
    // a CSS transition on the same property would fight the tween frame by frame (stutter), so
    // transitions are switched off on the animated elements until the entrance has finished
    const els = el.hasAttribute('data-stagger') ? [...el.children] : [el];
    els.forEach((t) => (t.style.transition = 'none'));
    gsap.from(targets, {
      ...from,
      onComplete: () => els.forEach((t) => t.style.removeProperty('transition')),
      duration: el.dataset.anim === 'clip' ? 1.4 : 1.1,
      ease: el.dataset.anim === 'clip' ? 'expo.inOut' : 'expo.out',
      stagger: 0.09,
      delay: Number(el.dataset.delay || 0),
      clearProps: 'transform,filter,clipPath,opacity',
      scrollTrigger: { trigger: el, start: 'top 90%' },
    });
  });

  once('[data-parallax]', (el) => {
    const speed = Number(el.dataset.parallax) || 0.15;
    gsap.fromTo(
      el,
      { yPercent: -speed * 100 },
      { yPercent: speed * 100, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }
    );
  });

  once('[data-zoom]', (el) => {
    gsap.fromTo(
      el,
      { scale: 1.25 },
      { scale: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }
    );
  });

  once('[data-count]', (el) => {
    const to = Number(el.dataset.count);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: to,
      duration: 1.8,
      ease: 'power3.out',
      onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString('en-US')),
      scrollTrigger: { trigger: el, start: 'top 90%' },
    });
  });

  once('[data-marquee]', (el) => {
    const dir = Number(el.dataset.marquee) || -1;
    const track = el.firstElementChild;
    if (!track) return;
    track.append(...[...track.children].map((c) => Object.assign(c.cloneNode(true), { ariaHidden: 'true' })));
    let x = 0;
    let boost = 0;
    const tick = () => {
      const half = track.scrollWidth / 2;
      x += (0.6 + boost) * dir;
      boost *= 0.92;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      gsap.set(track, { x });
    };
    gsap.ticker.add(tick);
    ScrollTrigger.create({ trigger: el, onUpdate: (self) => (boost = Math.min(14, Math.abs(self.getVelocity()) / 220)) });
    el._stop = () => gsap.ticker.remove(tick);
  });
  return found;
}

const docPos = (t) => {
  const el = t.trigger || t.vars.trigger;
  if (!el || typeof el === 'string') return 0;
  let y = 0;
  for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
  return y;
};

/* Runs a component's own GSAP timeline, cleaned up on unmount; skipped for reduced motion */
export function useGsap(fn, deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    if (reduceMotion() || !ref.current) return;
    let ctx;
    // wait one frame so layout (fonts, images with sizes) has settled
    const id = requestAnimationFrame(() => {
      ctx = gsap.context(() => fn(ref.current, gsap, ScrollTrigger), ref.current);
      // sections can mount out of order (the hero waits for the loader): refresh top to bottom so
      // every pinned section's spacing is counted before the triggers below it are measured
      ScrollTrigger.sort((a, b) => (b.vars.refreshPriority || 0) - (a.vars.refreshPriority || 0) || docPos(a) - docPos(b));
      ScrollTrigger.refresh();
    });
    return () => {
      cancelAnimationFrame(id);
      ctx?.revert();
    };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  return ref;
}

export default function Motion() {
  const bar = useRef(null);
  const { pathname } = useLocation();

  // smooth scrolling + progress bar
  useEffect(() => {
    if (reduceMotion()) {
      document.documentElement.classList.add('no-motion');
      return;
    }
    lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), touchMultiplier: 1.4 });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const progress = gsap.to(bar.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });

    // magnet buttons + tilting photo cards (mouse only)
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let magnet = null;
    let tilt = null;
    const release = (el, props) => el && gsap.to(el, { ...props, duration: 0.7, ease: 'elastic.out(1, 0.45)' });
    const onPointer = (e) => {
      const btn = e.target.closest?.('.m-btn--red, .m-btn--white, .m-magnet');
      if (magnet && magnet !== btn) release(magnet, { x: 0, y: 0 });
      magnet = btn;
      if (btn) {
        const r = btn.getBoundingClientRect();
        gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.4, ease: 'power3.out' });
      }
      const card = e.target.closest?.('.m-tilt');
      if (tilt && tilt !== card) release(tilt, { rotateX: 0, rotateY: 0 });
      tilt = card;
      if (card) {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(card, { rotateY: x * 12, rotateX: -y * 10, transformPerspective: 900, duration: 0.5, ease: 'power3.out' });
      }
    };
    if (fine) document.addEventListener('pointermove', onPointer, { passive: true });

    // in-page anchor links glide instead of jumping
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').length < 2) return;
      const el = document.querySelector(a.getAttribute('href'));
      if (!el) return;
      e.preventDefault();
      scrollTo(el);
    };
    document.addEventListener('click', onClick);

    // dialogs (menu, booking, chat) stop the page scrolling under them
    const mo = new MutationObserver(() => {
      const locked = document.body.style.overflow === 'hidden';
      locked ? lenis.stop() : lenis.start();
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ['style'] });

    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('pointermove', onPointer);
      mo.disconnect();
      progress.scrollTrigger?.kill();
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenis = null;
    };
  }, []);

  // declarative animations: scan each page, and whatever loads into it later
  useEffect(() => {
    if (reduceMotion()) return;
    let frame;
    let refresh;
    const run = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // only re-measure when something new appeared (re-measuring mid-scroll makes pins jump)
        if (!scan()) return;
        clearTimeout(refresh);
        refresh = setTimeout(() => {
          ScrollTrigger.sort((a, b) => (b.vars.refreshPriority || 0) - (a.vars.refreshPriority || 0) || docPos(a) - docPos(b));
          ScrollTrigger.refresh();
        }, 200);
      });
    };
    const start = () => {
      run();
      // the whole body: each route renders a new <main>, and content often arrives after it
      mo.observe(document.body, { childList: true, subtree: true });
    };
    const mo = new MutationObserver(run);
    let timer;
    if (document.documentElement.classList.contains('is-ready')) start();
    else
      timer = setInterval(() => {
        if (!document.documentElement.classList.contains('is-ready')) return;
        clearInterval(timer);
        start();
      }, 80);
    // lazy images change heights after triggers were measured → re-measure (debounced)
    let imgTimer;
    const onLoad = (e) => {
      if (e.type === 'load' && e.target !== window && e.target.tagName !== 'IMG') return;
      clearTimeout(imgTimer);
      imgTimer = setTimeout(() => ScrollTrigger.refresh(), 250);
    };
    window.addEventListener('load', onLoad);
    document.addEventListener('load', onLoad, true);
    return () => {
      clearInterval(timer);
      cancelAnimationFrame(frame);
      clearTimeout(refresh);
      mo.disconnect();
      window.removeEventListener('load', onLoad);
      document.removeEventListener('load', onLoad, true);
      clearTimeout(imgTimer);
      document.querySelectorAll('[data-marquee]').forEach((el) => el._stop?.());
      // drop the old page's triggers (components clean up their own via useGsap)
      // `t.trigger` is the resolved element (`vars.trigger` may be a selector string, which can't be
      // passed to contains() — that threw here and blanked the whole app on every page change)
      ScrollTrigger.getAll().forEach((t) => {
        const el = t.trigger;
        if (el instanceof Node && !document.contains(el)) t.kill();
      });
    };
  }, [pathname]);

  return (
    <div className="m-progress" aria-hidden="true">
      <span ref={bar} />
    </div>
  );
}
