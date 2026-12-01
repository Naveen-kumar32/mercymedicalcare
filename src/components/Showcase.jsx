import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { IMG, SERVICES, img, srcSet } from '../data';
import { useChat } from '../chat/ChatProvider';
import { Kicker } from './HomeSections';
import { reduceMotion, useGsap } from './Motion';
import { Icon } from './ui';

/*
 * Image-led sections inspired by the reference libraries the client sent (Aceternity, Magic UI,
 * React Bits, Skiper, motion.dev …), rebuilt with this site's own GSAP + CSS:
 *   FlipWords        – a word that flips through a list (Aceternity "Flip Words")
 *   DualPractice     – two expanding photo panels, physician + dentist (Skiper/Aceternity "expandable cards")
 *   VelocityText     – huge text rows whose speed and lean follow the scroll (React Bits "Scroll Velocity")
 *   OrbitServices    – icons orbiting the logo (Magic UI "Orbiting Circles")
 *   RollingGallery   – a 3D ring of photos you can spin (React Bits "Rolling Gallery")
 *   ParallaxColumns  – photo columns moving at different speeds (Aceternity "Parallax Scroll")
 *   ImageTrail       – photos that follow the pointer (React Bits "Image Trail")
 */

/* ---------- Flip words ---------- */
export function FlipWords({ words, interval = 2200 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduceMotion()) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className="m-flip" aria-live="polite">
      <span key={i} className="m-flip__word">
        {words[i].split('').map((c, k) => (
          <span key={k} style={{ '--k': k }}>
            {c === ' ' ? ' ' : c}
          </span>
        ))}
      </span>
    </span>
  );
}

/* ---------- Two practices, one door ---------- */
const PRACTICES = [
  {
    id: 'medical',
    kicker: 'Physician office',
    title: 'Primary care',
    text: 'Check-ups, same-day sick visits, chronic care, vaccines, labs and X-ray — for adults and kids.',
    photos: [IMG.pExam, IMG.pChild, IMG.pTablet, IMG.doctor],
    icon: 'stetho',
    preset: undefined,
  },
  {
    id: 'dental',
    kicker: 'Dental office',
    title: 'Dentistry',
    text: 'Cleanings, fillings, root canals, crowns, dentures, whitening and same-day help for dental emergencies.',
    photos: [IMG.dExam, IMG.gKid, IMG.dPatient, IMG.dentist],
    icon: 'smile',
    preset: { concern: 'Exams & Cleanings' },
  },
];

function Slideshow({ photos, active }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduceMotion()) return;
    const id = setInterval(() => setN((v) => (v + 1) % photos.length), active ? 2600 : 4200);
    return () => clearInterval(id);
  }, [photos.length, active]);
  return (
    <div className="m-dual__photos" aria-hidden="true">
      {photos.map((p, i) => (
        <img key={p} src={img(p, 1600)} srcSet={srcSet(p)} sizes="(max-width: 900px) 100vw, 60vw" alt="" loading="lazy" className={i === n ? 'is-on' : ''} />
      ))}
      <span className="m-dual__dots">
        {photos.map((p, i) => (
          <i key={p} className={i === n ? 'is-on' : ''} />
        ))}
      </span>
    </div>
  );
}

export function DualPractice() {
  const chat = useChat();
  const [open, setOpen] = useState('medical');
  const ref = useGsap((el, g) => {
    g.from('.m-dual__panel--medical', { xPercent: -12, opacity: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 35%', scrub: 0.5 } });
    g.from('.m-dual__panel--dental', { xPercent: 12, opacity: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 35%', scrub: 0.5 } });
    g.from('.m-dual__plus', { scale: 0, rotate: -180, ease: 'none', scrollTrigger: { trigger: el, start: 'top 70%', end: 'top 35%', scrub: 0.5 } });
  });
  return (
    <section className="m-section m-dual" ref={ref}>
      <div className="m-wrap">
        <header className="m-head m-head--center">
          <Kicker>Physician + Dentist</Kicker>
          <h2 className="m-title" data-split>
            Two practices. <em>One front door.</em>
          </h2>
          <p className="m-head__text" data-anim="up">
            Care for your <FlipWords words={['heart', 'smile', 'kids', 'teeth', 'blood pressure', 'whole family']} /> — at 686 Bay Street.
          </p>
        </header>
        <div className="m-dual__grid">
          {PRACTICES.map((p) => {
            const list = SERVICES.filter((s) => s.category === p.id);
            const isOpen = open === p.id;
            return (
              <article
                key={p.id}
                className={`m-dual__panel m-dual__panel--${p.id}${isOpen ? ' is-open' : ''}`}
                onMouseEnter={() => setOpen(p.id)}
                onFocus={() => setOpen(p.id)}
              >
                <Slideshow photos={p.photos} active={isOpen} />
                <div className="m-dual__shade" aria-hidden="true" />
                <div className="m-dual__body">
                  <span className="m-dual__icon">
                    <Icon name={p.icon} size={24} />
                  </span>
                  <p className="m-dual__kicker">{p.kicker}</p>
                  <h3>{p.title}</h3>
                  <p className="m-dual__text">{p.text}</p>
                  <ul className="m-dual__list">
                    {list.map((s) => (
                      <li key={s.slug}>
                        <Link to={`/treatments/${s.slug}`}>
                          {s.title} <Icon name="arrowUpRight" size={14} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <button className="m-btn m-btn--white m-btn--sm" onClick={() => chat.openBooking(p.preset)}>
                    Book {p.id === 'dental' ? 'a dental visit' : 'with a doctor'} <Icon name="arrow" size={16} />
                  </button>
                </div>
              </article>
            );
          })}
          <span className="m-dual__plus" aria-hidden="true">
            <Icon name="plus" size={26} />
          </span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Scroll-velocity text ---------- */
const PILLS = [IMG.pExam, IMG.dExam, IMG.pChild, IMG.dSmile1, IMG.pNurse, IMG.gKid, IMG.pSenior, IMG.dPatient];

export function VelocityText() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion()) return;
    const rows = [...el.querySelectorAll('.m-velo__track')];
    const xs = rows.map(() => 0);
    let boost = 0;
    let skew = 0;
    let last = window.scrollY;
    let dirSign = 1;
    const tick = () => {
      const y = window.scrollY;
      const v = y - last;
      last = y;
      if (v) dirSign = v > 0 ? 1 : -1;
      boost += (Math.min(40, Math.abs(v)) - boost) * 0.12;
      skew += (Math.max(-12, Math.min(12, v * 0.35)) - skew) * 0.12;
      rows.forEach((t, i) => {
        const half = t.scrollWidth / 2;
        const dir = i % 2 ? 1 : -1;
        xs[i] += dir * dirSign * (0.7 + boost * 0.45);
        if (xs[i] <= -half) xs[i] += half;
        if (xs[i] > 0) xs[i] -= half;
        t.style.transform = `translate3d(${xs[i]}px,0,0) skewX(${(-skew).toFixed(2)}deg)`;
      });
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  const row = (words, offset) => (
    <div className="m-velo__track">
      {[0, 1].map((copy) => (
        <span key={copy} className="m-velo__set" aria-hidden={copy ? 'true' : undefined}>
          {words.map((w, i) => (
            <span key={w + i} className="m-velo__item">
              <span className={i % 2 ? 'is-outline' : ''}>{w}</span>
              <img src={img(PILLS[(i + offset) % PILLS.length], 480)} alt="" loading="lazy" />
            </span>
          ))}
        </span>
      ))}
    </div>
  );

  return (
    <section className="m-velo" ref={ref} aria-label="Physician and dental care">
      {row(['Primary care', 'Dentistry', 'Sick visits', 'Cleanings', 'Vaccines', 'Whitening'], 0)}
      {row(['Lab work & X-ray', 'Root canals', 'Kids & families', 'Crowns', 'Chronic care', 'Emergencies'], 3)}
    </section>
  );
}

/* ---------- Orbiting services ---------- */
const INNER = [
  { icon: 'stetho', label: 'Check-ups' },
  { icon: 'heart', label: 'Blood pressure' },
  { icon: 'flask', label: 'Lab work' },
  { icon: 'shield', label: 'Vaccines' },
  { icon: 'walk', label: 'Walk-ins' },
  { icon: 'zap', label: 'X-ray' },
];
const OUTER = [
  { icon: 'smile', label: 'Cleanings' },
  { icon: 'spark', label: 'Whitening' },
  { icon: 'check', label: 'Fillings' },
  { icon: 'award', label: 'Crowns' },
  { icon: 'drop', label: 'Root canals' },
  { icon: 'clock', label: 'Emergencies' },
  { icon: 'home', label: 'Dentures' },
];

function Orbit({ items, size, duration, reverse, tone }) {
  return (
    <div className={`m-orbit__ring m-orbit__ring--${tone}${reverse ? ' is-reverse' : ''}`} style={{ '--size': size, '--dur': `${duration}s` }}>
      {items.map((it, i) => (
        <span key={it.label} className="m-orbit__item" style={{ '--a': `${(360 / items.length) * i}deg` }}>
          <span className="m-orbit__chip">
            <Icon name={it.icon} size={20} />
            <small>{it.label}</small>
          </span>
        </span>
      ))}
    </div>
  );
}

export function OrbitServices() {
  const chat = useChat();
  return (
    <section className="m-section m-orbitsec">
      <div className="m-wrap m-orbitsec__grid">
        <div className="m-orbitsec__text">
          <Kicker>Everything under one roof</Kicker>
          <h2 className="m-title" data-split>
            Your whole health, <em>in orbit</em> around you
          </h2>
          <p className="m-head__text" data-anim="up">
            Medical care on the inner ring, dental care on the outer one — the same team, the same chart, the same address.
          </p>
          <div className="m-orbitsec__keys" data-anim="up">
            <span>
              <i className="is-med" /> Physician services
            </span>
            <span>
              <i className="is-den" /> Dental services
            </span>
          </div>
          <button className="m-btn m-btn--red" onClick={() => chat.openBooking()} data-anim="up">
            Book a visit <Icon name="arrow" size={18} />
          </button>
        </div>
        <div className="m-orbit" aria-hidden="true">
          <Orbit items={OUTER} size="100%" duration={70} reverse tone="den" />
          <Orbit items={INNER} size="62%" duration={50} tone="med" />
          <div className="m-orbit__core">
            <img src={img(IMG.pCheck, 960)} alt="" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3D rolling gallery ---------- */
const RING = [IMG.pExam, IMG.dExam, IMG.pChild, IMG.gKid, IMG.pConsult, IMG.dHygiene, IMG.pSenior, IMG.dPatient, IMG.pNurse, IMG.dXray, IMG.gCouple, IMG.dBrush];

export function RollingGallery() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ring = el.querySelector('.m-ring__ring');
    let rot = 0;
    let vel = reduceMotion() ? 0 : 0.08; // degrees per frame when idle
    let drag = null;
    let last = window.scrollY;
    const tick = () => {
      const y = window.scrollY;
      const sv = (y - last) * 0.04;
      last = y;
      if (!drag) rot += vel + sv;
      ring.style.transform = `rotateY(${rot}deg)`;
    };
    const down = (e) => {
      drag = { x: e.clientX, r: rot };
      el.setPointerCapture?.(e.pointerId);
      el.classList.add('is-drag');
    };
    const move = (e) => {
      if (!drag) return;
      rot = drag.r + (e.clientX - drag.x) * 0.25;
    };
    const up = () => {
      drag = null;
      el.classList.remove('is-drag');
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, []);

  return (
    <section className="m-section m-ring">
      <div className="m-wrap">
        <header className="m-head m-head--center">
          <Kicker>A day at Mercy</Kicker>
          <h2 className="m-title" data-split>
            Doctors, dentists & <em>happy neighbors</em>
          </h2>
          <p className="m-head__text" data-anim="up">
            Drag to spin. Scroll to speed it up.
          </p>
        </header>
      </div>
      <div className="m-ring__stage" ref={ref}>
        {/* the pivot pushes the ring back by its radius, so the front card sits at normal size */}
        <div className="m-ring__pivot">
          <div className="m-ring__ring">
            {RING.map((p, i) => (
              <figure key={p} className="m-ring__card" style={{ '--i': i, '--n': RING.length }}>
                <img src={img(p, 480)} alt="" loading="lazy" draggable="false" />
              </figure>
            ))}
          </div>
        </div>
      </div>
      <p className="m-ring__note">Illustrative photos — not Mercy patients.</p>
    </section>
  );
}

/* ---------- Parallax photo columns ---------- */
const COLS = [
  [IMG.pConsult, IMG.dSmile2, IMG.pCare, IMG.dChair, IMG.gWoman],
  [IMG.dHygiene, IMG.pNurse, IMG.dTools, IMG.gKid, IMG.pLab],
  [IMG.pTablet, IMG.dTeam, IMG.gFriends, IMG.pCheck, IMG.dBrush],
];

export function ParallaxColumns({ title = true }) {
  const ref = useGsap((el, g) => {
    const mm = g.matchMedia();
    mm.add('(min-width: 700px)', () => {
      const cols = g.utils.toArray('.m-pcol', el);
      [-22, 14, -30].forEach((amt, i) => {
        if (!cols[i]) return;
        g.fromTo(cols[i], { yPercent: amt < 0 ? 0 : -amt }, { yPercent: amt < 0 ? amt : 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.4 } });
      });
    });
  });
  return (
    <section className="m-section m-pcols" ref={ref}>
      {title && (
        <div className="m-wrap">
          <header className="m-head m-head--split">
            <div>
              <Kicker>A look around</Kicker>
              <h2 className="m-title" data-split>
                Care that feels <em>like home</em>
              </h2>
            </div>
            <Link to="/gallery" className="m-btn m-btn--ghost m-btn--sm">
              Gallery <Icon name="arrow" size={16} />
            </Link>
          </header>
        </div>
      )}
      <div className="m-pcols__grid m-wrap">
        {COLS.map((col, c) => (
          <div key={c} className="m-pcol">
            {col.map((p) => (
              <figure key={p} className="m-pcol__card">
                <img src={img(p, 960)} srcSet={srcSet(p)} sizes="(max-width: 700px) 50vw, 33vw" alt="" loading="lazy" />
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Image trail (pointer) ---------- */
const TRAIL = [IMG.pExam, IMG.dSmile1, IMG.pChild, IMG.gKid, IMG.gCouple, IMG.dPatient, IMG.pNurse, IMG.dSmile3, IMG.gKid, IMG.pSenior];

export function useImageTrail(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion() || !window.matchMedia('(hover: hover)').matches) return;
    const layer = document.createElement('div');
    layer.className = 'm-trail';
    layer.setAttribute('aria-hidden', 'true');
    const imgs = TRAIL.map((p) => {
      const im = document.createElement('img');
      im.src = img(p, 480);
      im.alt = '';
      layer.append(im);
      return im;
    });
    el.prepend(layer);
    let n = 0;
    let lx = 0;
    let ly = 0;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (Math.hypot(x - lx, y - ly) < 90) return;
      lx = x;
      ly = y;
      const im = imgs[n++ % imgs.length];
      gsap.killTweensOf(im);
      gsap.fromTo(
        im,
        { x, y, xPercent: -50, yPercent: -50, scale: 0.6, opacity: 1, rotate: gsap.utils.random(-12, 12), zIndex: n },
        { scale: 1, duration: 0.5, ease: 'expo.out', onComplete: () => gsap.to(im, { opacity: 0, scale: 0.8, duration: 0.7, delay: 0.25, ease: 'power2.in' }) }
      );
    };
    el.addEventListener('pointermove', move);
    return () => {
      el.removeEventListener('pointermove', move);
      layer.remove();
    };
  }, [ref]);
}
