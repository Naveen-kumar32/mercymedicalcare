import { Link } from 'react-router-dom';
import { ABOUT_INTRO, CARE_TEAM, CATEGORIES, CLINIC_PHOTOS, CONTACT, HOURS, IMG, SERVICES, STEPS, img, srcSet } from '../data';
import { useChat } from '../chat/ChatProvider';
import { useGsap } from './Motion';
import { Icon } from './ui';

/* Small label above section titles */
export function Kicker({ children, light = false }) {
  return <p className={`m-kicker${light ? ' m-kicker--light' : ''}`} data-anim="fade">{children}</p>;
}

/* ---------- 1 · The storefront: the real sign at 686 Bay Street ---------- */
export function Storefront() {
  const ref = useGsap((el, g) => {
    // the photo arrives tilted back in 3D, like a screen lying on a desk, and stands up flat as it scrolls in
    g.fromTo(
      '.m-store__photo',
      { rotateX: 32, scale: 0.84, yPercent: 6 },
      { rotateX: 0, scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.m-store__media', start: 'top 95%', end: 'top 20%', scrub: 0.5 } }
    );
    g.to('.m-store__badge', { rotate: 360, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
  });
  return (
    <section className="m-section m-store" ref={ref}>
      <div className="m-wrap">
        <div className="m-store__head">
          <Kicker>Hello, neighbor</Kicker>
          <p className="m-store__lead" data-scrub-words>
            {ABOUT_INTRO}
          </p>
        </div>
        <div className="m-store__media">
          <figure className="m-store__photo">
            <img src={CLINIC_PHOTOS.storefront} alt="The lit Mercy Medical Care sign — Physician & Dental Office — above 686 Bay Street" loading="lazy" />
          </figure>
          {/* rotating round badge */}
          <div className="m-store__badge" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <defs>
                <path id="m-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text>
                <textPath href="#m-circle">PHYSICIAN · DENTAL · 686 BAY STREET · STATEN ISLAND · </textPath>
              </text>
            </svg>
            <span>
              <Icon name="plus" size={30} />
            </span>
          </div>
          <div className="m-store__facts" data-anim="up" data-stagger>
            <div>
              <strong>2-in-1</strong>
              <span>Doctor & dentist under one roof</span>
            </div>
            <div>
              <strong>
                <span data-count={SERVICES.length}>{SERVICES.length}</span>
              </strong>
              <span>Medical & dental services</span>
            </div>
            <div>
              <strong>Same day</strong>
              <span>Sick visits & dental emergencies</span>
            </div>
          </div>
        </div>
        <div className="m-store__more" data-anim="up">
          <Link to="/about" className="m-link">
            Our story <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2 · Services gallery ----------
 * Three rows of photo cards, tilted back in 3D. While the section is pinned the rows slide in
 * opposite directions and the whole plane straightens out (the "hero parallax" pattern). */
function GalleryCard({ s }) {
  return (
    <Link to={`/treatments/${s.slug}`} className={`m-gcard m-tilt m-gcard--${s.category}`}>
      <img src={img(s.image, 960)} srcSet={srcSet(s.image)} sizes="(max-width: 900px) 70vw, 26vw" alt="" loading="lazy" draggable="false" />
      <span className="m-gcard__shade" aria-hidden="true" />
      <span className="m-gcard__body">
        <span className="m-gcard__tag">{s.category === 'dental' ? 'Dental' : 'Medical'}</span>
        <span className="m-gcard__title">{s.title}</span>
        <span className="m-gcard__text">{s.short}</span>
      </span>
      <span className="m-gcard__go" aria-hidden="true">
        <Icon name="arrowUpRight" size={20} />
      </span>
    </Link>
  );
}

export function ServicesGallery() {
  // medical and dental mixed through the rows, so each row shows both
  const rows = [[], [], []];
  SERVICES.forEach((s, i) => rows[i % 3].push(s));

  const ref = useGsap((el, g) => {
    const mm = g.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const plane = el.querySelector('.m-gallery__plane');
      const stage = el.querySelector('.m-gallery__stage');
      // how far the plane must rise so the last row ends fully on screen
      const rise = () => -Math.max(0, plane.offsetHeight - stage.offsetHeight + 60);
      const tl = g.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top top', end: '+=170%', scrub: 0.5, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
      });
      tl.fromTo(plane, { rotateX: 16, rotateZ: 7, opacity: 0.35 }, { rotateX: 0, rotateZ: 0, opacity: 1, duration: 0.35 }, 0)
        .fromTo(plane, { y: 40 }, { y: 40, duration: 0.3 }, 0)
        .to(plane, { y: rise, duration: 0.7, ease: 'power1.inOut' }, 0.3)
        .fromTo('.m-gallery__row--1', { xPercent: -14 }, { xPercent: 8, duration: 1 }, 0)
        .fromTo('.m-gallery__row--2', { xPercent: 6 }, { xPercent: -16, duration: 1 }, 0)
        .fromTo('.m-gallery__row--3', { xPercent: -18 }, { xPercent: 4, duration: 1 }, 0)
        .fromTo('.m-gallery__head', { y: 0, opacity: 1 }, { y: -120, opacity: 0, duration: 0.3, ease: 'power1.in' }, 0.22);
    });
  });

  return (
    <section className="m-gallery" ref={ref} id="services">
      <div className="m-gallery__head m-wrap">
        <div>
          <Kicker>What we do</Kicker>
          <h2 className="m-title" data-split>
            Care for your body <em>and</em> your smile
          </h2>
        </div>
        <div className="m-rail__legend" data-anim="fade">
          {CATEGORIES.map((c) => (
            <span key={c.id} className={`m-rail__key m-rail__key--${c.id}`}>
              <i /> {c.title}
            </span>
          ))}
          <Link to="/treatments" className="m-btn m-btn--ghost m-btn--sm">
            All services <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>
      <div className="m-gallery__stage">
        <div className="m-gallery__plane">
          {rows.map((row, r) => (
            <div key={r} className={`m-gallery__row m-gallery__row--${r + 1}`}>
              {row.map((s) => (
                <GalleryCard key={s.slug} s={s} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 3 · How a visit works: pinned steps with a line that draws itself ---------- */
const STEP_IMAGES = [IMG.reception, IMG.doctor, IMG.lab, IMG.family];

export function VisitSteps() {
  const ref = useGsap((el, g) => {
    const steps = g.utils.toArray('.m-step', el);
    const pics = g.utils.toArray('.m-steps__pic', el);
    const mm = g.matchMedia();
    mm.add('(min-width: 900px)', () => {
      g.set(pics.slice(1), { autoAlpha: 0, scale: 1.12 });
      g.set(steps.slice(1), { opacity: 0.28 });
      const tl = g.timeline({
        defaults: { ease: 'power1.inOut' },
        scrollTrigger: { trigger: el, start: 'top top', end: `+=${steps.length * 65}%`, scrub: 0.5, pin: true, anticipatePin: 1 },
      });
      tl.fromTo('.m-steps__line i', { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: steps.length }, 0);
      steps.forEach((s, i) => {
        if (i === 0) return;
        // whole photos cross-fade (never a half-revealed image), with a slow settle-in zoom
        tl.to(steps[i - 1], { opacity: 0.28, duration: 0.35 }, i - 0.25)
          .to(s, { opacity: 1, duration: 0.35 }, i - 0.25)
          .to(pics[i - 1], { autoAlpha: 0, scale: 0.96, duration: 0.5 }, i - 0.3)
          .to(pics[i], { autoAlpha: 1, scale: 1, duration: 0.6 }, i - 0.3)
          .set('.m-steps__count b', { textContent: String(i + 1).padStart(2, '0') }, i - 0.05);
      });
      tl.to({}, { duration: 0.4 }); // a short hold on the last step before un-pinning
    });
  });

  return (
    <section className="m-section m-steps" ref={ref}>
      <div className="m-wrap m-steps__grid">
        <div className="m-steps__text">
          <Kicker>Your visit</Kicker>
          <h2 className="m-title" data-split>
            Simple, from the <em>front door</em> to follow-up
          </h2>
          <ol className="m-steps__list">
            <span className="m-steps__line" aria-hidden="true">
              <i />
            </span>
            {STEPS.map((s) => (
              <li key={s.n} className="m-step">
                <span className="m-step__n">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="m-steps__media" aria-hidden="true">
          <span className="m-steps__count">
            <b>01</b> / {String(STEPS.length).padStart(2, '0')}
          </span>
          {STEP_IMAGES.map((name, i) => (
            <figure key={name + i} className="m-steps__pic" style={{ zIndex: i + 1 }}>
              <img src={img(name, 960)} srcSet={srcSet(name)} sizes="(max-width: 900px) 100vw, 45vw" alt="" loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4 · Care team: medical + dental halves that slide together ---------- */
export function CareTeam() {
  const chat = useChat();
  const ref = useGsap((el, g) => {
    g.from('.m-team__card--medical', { xPercent: -18, rotate: -3, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'center center', scrub: true } });
    g.from('.m-team__card--dental', { xPercent: 18, rotate: 3, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'center center', scrub: true } });
  });
  return (
    <section className="m-section m-team" ref={ref} id="team">
      <div className="m-wrap">
        <header className="m-head m-head--center">
          <Kicker>Our care team</Kicker>
          <h2 className="m-title" data-split>
            Two teams. <em>One</em> chart. Zero runaround.
          </h2>
          <p className="m-head__text" data-anim="up">
            Our physicians and our dental team work side by side, so your medical and dental care stay connected.
          </p>
        </header>
        <div className="m-team__grid">
          {CARE_TEAM.map((t) => (
            <article key={t.category} className={`m-team__card m-team__card--${t.category}`}>
              <div className="m-team__img m-tilt">
                <img src={img(t.image, 960)} srcSet={srcSet(t.image)} sizes="(max-width: 900px) 100vw, 50vw" alt="" loading="lazy" data-zoom />
              </div>
              <div className="m-team__body">
                <span className="m-team__icon">
                  <Icon name={t.category === 'dental' ? 'smile' : 'stetho'} size={22} />
                </span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <ul>
                  {t.points.map((p) => (
                    <li key={p}>
                      <Icon name="check" size={16} /> {p}
                    </li>
                  ))}
                </ul>
                <button className="m-link" onClick={() => chat.openBooking()}>
                  Book with the {t.category === 'dental' ? 'dental team' : 'doctor'} <Icon name="arrow" size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 5 · Why Mercy: cards that stack up as you scroll ---------- */
const WHY = [
  { icon: 'home', title: 'One address for everything', text: 'Doctor, dentist, labs and X-ray at 686 Bay Street — fewer trips, fewer forms, one team that knows you.', tone: 'mist' },
  { icon: 'walk', title: 'Walk-ins welcome', text: 'Feeling sick? Come in. We fit in same-day sick visits and dental emergencies whenever we can.', tone: 'red' },
  { icon: 'chat', title: 'We explain everything', text: 'Plain language, time for your questions, and costs discussed before treatment — never surprises.', tone: 'ink' },
  { icon: 'heart', title: 'Care for every age', text: 'From a child’s first check-up to a grandparent’s dentures — the whole family, under one roof.', tone: 'sky' },
];

export function WhyStack() {
  const ref = useGsap((el, g) => {
    const cards = g.utils.toArray('.m-why__card', el);
    cards.forEach((card, i) => {
      if (i === cards.length - 1) return;
      g.fromTo(card, { scale: 1 }, {
        scale: 0.9 + i * 0.02,
        ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true },
      });
    });
  });
  return (
    <section className="m-section m-why" ref={ref}>
      <div className="m-wrap m-why__grid">
        <div className="m-why__intro">
          <Kicker>Why Mercy</Kicker>
          <h2 className="m-title" data-split>
            The neighborhood office you’ll <em>actually</em> look forward to
          </h2>
          <p className="m-head__text" data-anim="up">
            Open {HOURS[0].day}, {HOURS[0].time}. Call <a href={CONTACT.phoneHref}>{CONTACT.phone}</a> or book online.
          </p>
        </div>
        <div className="m-why__stack">
          {WHY.map((w, i) => (
            <article key={w.title} className={`m-why__card m-why__card--${w.tone}`} style={{ '--i': i }}>
              <span className="m-why__n">0{i + 1}</span>
              <span className="m-why__icon">
                <Icon name={w.icon} size={26} />
              </span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 6 · Dental feature: dark band with a big image that opens up ---------- */
export function DentalBand() {
  const chat = useChat();
  const ref = useGsap((el, g) => {
    g.fromTo(
      '.m-band__img',
      { clipPath: 'inset(12% 14% 12% 14% round 36px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 36px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'center 50%', scrub: true } }
    );
    g.fromTo('.m-band__word', { xPercent: 10 }, { xPercent: -25, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  const dental = SERVICES.filter((s) => s.category === 'dental');
  return (
    <section className="m-band" ref={ref}>
      <p className="m-band__word" aria-hidden="true">
        smile · smile · smile
      </p>
      <div className="m-wrap m-band__grid">
        <figure className="m-band__img">
          <img src={img(IMG.smile, 1600)} srcSet={srcSet(IMG.smile)} sizes="(max-width: 900px) 100vw, 50vw" alt="" loading="lazy" data-zoom />
        </figure>
        <div className="m-band__text">
          <Kicker light>Dental office</Kicker>
          <h2 className="m-title m-title--light" data-split>
            A dentist <em>downstairs</em> from your doctor
          </h2>
          <p data-anim="up">
            Cleanings, fillings, root canals, crowns, dentures and whitening — plus same-day help when a tooth can’t wait.
          </p>
          <ul className="m-band__list" data-anim="up" data-stagger>
            {dental.map((s) => (
              <li key={s.slug}>
                <Link to={`/treatments/${s.slug}`}>
                  {s.title} <Icon name="arrowUpRight" size={16} />
                </Link>
              </li>
            ))}
          </ul>
          <button className="m-btn m-btn--white" onClick={() => chat.openBooking({ concern: 'Exams & Cleanings' })}>
            Book a dental visit <Icon name="arrow" size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
