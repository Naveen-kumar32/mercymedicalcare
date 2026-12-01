import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ABOUT_FULL, CARE_TEAM, CLINIC_PHOTOS, CONTACT, FACILITIES, IMG, PHILOSOPHY_INTRO, PROMISE, VALUES, img, srcSet } from '../data';
import { useChat } from '../chat/ChatProvider';
import Page from '../components/Page';
import PageHeader from '../components/PageHeader';
import CTA from '../components/CTA';
import { Kicker } from '../components/HomeSections';
import { scrollTo, useGsap } from '../components/Motion';
import { Icon, Rich } from '../components/ui';

/* Pinned statement: the three promise lines light up one after another */
function Promise() {
  const ref = useGsap((el, g) => {
    const lines = g.utils.toArray('.m-promise__line', el);
    const tl = g.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: `+=${lines.length * 60}%`, scrub: 0.5, pin: true, anticipatePin: 1 } });
    lines.forEach((l, i) => {
      tl.fromTo(l, { opacity: 0.12, xPercent: i % 2 ? 6 : -6 }, { opacity: 1, xPercent: 0, duration: 1 }, i);
    });
    tl.from('.m-promise__note', { opacity: 0, y: 30, duration: 1 }, lines.length - 0.5);
  });
  return (
    <section className="m-promise" ref={ref}>
      <div className="m-wrap">
        <Kicker light>Our promise</Kicker>
        {PROMISE.lines.map((l) => (
          <p key={l} className="m-promise__line">
            {l}
          </p>
        ))}
        <p className="m-promise__note">{PROMISE.note}</p>
      </div>
    </section>
  );
}

export default function AboutPage() {
  const chat = useChat();
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => scrollTo(`#${hash.slice(1)}`), 300);
    return () => clearTimeout(t);
  }, [hash]);

  const intro = useGsap((el, g) => {
    g.fromTo('.m-about__sign', { rotate: -6, yPercent: 10 }, { rotate: 3, yPercent: -10, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  return (
    <Page title="About">
      <PageHeader
        eyebrow="About"
        title={
          <>
            A neighborhood office with <em>a big heart</em>
          </>
        }
        text="Mercy Medical Care brings a physician and a dentist together at 686 Bay Street, Staten Island."
        image={IMG.family}
      />

      <section className="m-section m-about" ref={intro}>
        <div className="m-wrap m-about__grid">
          <div className="m-about__text">
            <Kicker>Our story</Kicker>
            <h2 className="m-title" data-split>
              One front door for the <em>whole family</em>
            </h2>
            {ABOUT_FULL.map((p, i) => (
              <p key={i} data-anim="up">
                <Rich text={p} />
              </p>
            ))}
          </div>
          <figure className="m-about__sign">
            <img src={CLINIC_PHOTOS.storefront} alt="The Mercy Medical Care sign at 686 Bay Street" loading="lazy" />
            <figcaption>
              <Icon name="pin" size={16} /> {CONTACT.address}, {CONTACT.area}
            </figcaption>
          </figure>
        </div>
      </section>

      <Promise />

      <section className="m-section" id="doctor">
        <div className="m-wrap" id="team">
          <header className="m-head m-head--center">
            <Kicker>Who you’ll meet</Kicker>
            <h2 className="m-title" data-split>
              Physicians & dentists, <em>side by side</em>
            </h2>
            <p className="m-head__text" data-anim="up">
              {PHILOSOPHY_INTRO.join(' ')}
            </p>
          </header>
          <div className="m-team__grid">
            {CARE_TEAM.map((t) => (
              <article key={t.category} className={`m-team__card m-team__card--${t.category}`} data-anim="up">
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
                    Book a visit <Icon name="arrow" size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="m-section m-section--mist">
        <div className="m-wrap">
          <header className="m-head m-head--split">
            <div>
              <Kicker>What we stand for</Kicker>
              <h2 className="m-title" data-split>
                Care the way <em>you’d want it</em>
              </h2>
            </div>
          </header>
          <div className="m-values" data-anim="up" data-stagger>
            {VALUES.map((v, i) => (
              <article key={v.title} className="m-value">
                <span className="m-value__n">0{i + 1}</span>
                <Icon name={v.icon} size={26} />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="m-section">
        <div className="m-wrap">
          <header className="m-head m-head--center">
            <Kicker>Inside the office</Kicker>
            <h2 className="m-title" data-split>
              Everything in <em>one visit</em>
            </h2>
          </header>
          <div className="m-facilities" data-anim="up" data-stagger>
            {FACILITIES.map((f) => (
              <article key={f.title} className="m-facility">
                <span className="m-facility__icon">
                  <Icon name={f.icon} size={24} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="m-local">
        <div className="m-local__img">
          <img src={img(IMG.city, 1600)} srcSet={srcSet(IMG.city)} sizes="100vw" alt="" loading="lazy" data-parallax="0.12" />
        </div>
        <div className="m-wrap m-local__text">
          <Kicker light>Proudly Staten Island</Kicker>
          <h2 className="m-title m-title--light" data-split>
            Care close to home — <em>no bridge required</em>
          </h2>
          <a className="m-btn m-btn--white" href={CONTACT.mapsHref} target="_blank" rel="noreferrer">
            <Icon name="pin" size={18} /> Get directions
          </a>
        </div>
      </section>

      <CTA />
    </Page>
  );
}
