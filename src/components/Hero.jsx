import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { CONTACT, HOURS, IMG, SERVICES, img, srcSet } from '../data';
import { useChat } from '../chat/ChatProvider';
import { useClinicStatus } from '../lib';
import { reduceMotion, split, useGsap } from './Motion';
import { Icon } from './ui';

/* true once the opening loader has finished */
export function useReady() {
  const [ready, setReady] = useState(() => document.documentElement.classList.contains('is-ready'));
  useEffect(() => {
    if (ready) return;
    const mo = new MutationObserver(() => document.documentElement.classList.contains('is-ready') && setReady(true));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, [ready]);
  return ready;
}

export default function Hero() {
  const chat = useChat();
  const status = useClinicStatus();
  const ready = useReady();

  const ref = useGsap(
    (el, g, ST) => {
      // 1 · entrance (after the loader): letters rise, the frame unfolds, the cards drop in
      const letters = [...el.querySelectorAll('.m-hero__line')].flatMap((l) => [...split(l, true)]);
      g.timeline({ defaults: { ease: 'expo.out' } })
        .from(letters, { yPercent: 120, rotate: 8, duration: 1.3, stagger: 0.022 })
        // grows out from the card's own centre (animating the same variables the scroll scene uses)
        .from('.m-hero__frame', { '--ct': '62vh', '--cb': '38vh', '--cl': '78vw', '--cr': '22vw', duration: 1.6, ease: 'expo.inOut' }, 0.15)
        .from('.m-hero__frame img', { scale: 1.5, duration: 2 }, 0.15)
        .from('.m-hero__chip', { y: 40, opacity: 0, duration: 1, stagger: 0.12 }, 0.9)
        .from('.m-hero__lede, .m-hero__actions, .m-hero__meta', { y: 30, opacity: 0, duration: 1, stagger: 0.1 }, 0.7);
      el.classList.add('is-go'); // the starting positions are set — safe to show

      // 2 · scroll: pin the stage, push the headline apart and grow the photo to full screen
      const mm = g.matchMedia();
      mm.add('(min-width: 900px)', () => {
        const tl = g.timeline({
          scrollTrigger: { trigger: el, start: 'top top', end: '+=130%', scrub: 0.5, pin: '.m-hero__stage', anticipatePin: 1, refreshPriority: 10 },
        });
        // Entrance and scroll never animate the same property of the same element, so neither
        // captures the other's starting values: entrance moves the letters, chips (y) and text;
        // the scroll scene moves whole lines, the content block, chips (x/yPercent) and the frame.
        const CARD = { '--ct': '31vh', '--cr': '3.2vw', '--cb': '7vh', '--cl': '59vw', '--radius': '36px' };
        tl.to('.m-hero__line--1', { xPercent: -28, ease: 'power1.in' }, 0)
          .to('.m-hero__line--2', { xPercent: 28, ease: 'power1.in' }, 0)
          .to('.m-hero__line--3', { yPercent: -50, ease: 'power1.in' }, 0)
          .fromTo('.m-hero__content', { opacity: 1, y: 0 }, { opacity: 0, y: -80, ease: 'power1.in', duration: 0.6 }, 0)
          // the photo starts shifted right so both people sit inside the card, and glides back as it grows
          .fromTo('.m-hero__frame', CARD, { '--ct': '0vh', '--cr': '0vw', '--cb': '0vh', '--cl': '0vw', '--radius': '0px', ease: 'power2.inOut' }, 0)
          .to('.m-hero__chip--a', { yPercent: -460, xPercent: -30, rotate: -8, ease: 'none' }, 0)
          .to('.m-hero__chip--b', { yPercent: -680, xPercent: 20, rotate: 6, ease: 'none' }, 0)
          .to('.m-hero__chip--c', { yPercent: -360, xPercent: 40, rotate: -4, ease: 'none' }, 0)
          .fromTo('.m-hero__half figcaption, .m-hero__join', { opacity: 1 }, { opacity: 0, duration: 0.25 }, 0.3)
          .from('.m-hero__over > *', { y: 80, opacity: 0, stagger: 0.08, ease: 'power2.out' }, 0.45);
        return () => tl.scrollTrigger?.kill();
      });
      // phones: a gentle parallax on the photo instead of the pinned scene
      mm.add('(max-width: 899px)', () => {
        g.to('.m-hero__frame img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      });
      ST.refresh();
    },
    [ready]
  );

  return (
    <section className={`m-hero${reduceMotion() ? ' is-go' : ''}`} ref={ready ? ref : null} id="top">
      <div className="m-hero__stage">
        <div className="m-hero__glow" aria-hidden="true" />
        <div className="m-hero__frame">
          {/* physician and dentist get equal halves of the picture */}
          <div className="m-hero__halves">
            <figure className="m-hero__half m-hero__half--med">
              <img
                src={img(IMG.hero, 1600)}
                srcSet={srcSet(IMG.hero, [480, 960, 1600, 2400])}
                sizes="(max-width: 899px) 100vw, 50vw"
                alt="A smiling doctor giving an older patient a flu shot"
                fetchPriority="high"
              />
              <figcaption>
                <Icon name="stetho" size={15} /> Physician
              </figcaption>
            </figure>
            <figure className="m-hero__half m-hero__half--den">
              <img
                src={img(IMG.dExam, 1600)}
                srcSet={srcSet(IMG.dExam)}
                sizes="(max-width: 899px) 100vw, 50vw"
                alt="A dentist chatting with a smiling patient in the dental chair"
                fetchPriority="high"
              />
              <figcaption>
                <Icon name="smile" size={15} /> Dentist
              </figcaption>
            </figure>
            <span className="m-hero__join" aria-hidden="true">
              <Icon name="plus" size={20} />
            </span>
          </div>
          <div className="m-hero__shade" aria-hidden="true" />
          <div className="m-hero__over">
            <p className="m-kicker m-kicker--light">686 Bay Street · Staten Island</p>
            <p className="m-hero__overtitle">
              Medical & dental care, <em>together.</em>
            </p>
          </div>
        </div>

        <div className="m-hero__content">
          <p className="m-hero__meta">
            <span className={`m-dot${status.open ? ' is-open' : ''}`} aria-hidden="true" /> {status.text}
            <span className="m-hero__sep" aria-hidden="true" />
            <span>
              {HOURS[0].day} · {HOURS[0].time}
            </span>
          </p>
          <h1 className="m-hero__title" aria-label="Your doctor. Your dentist. One front door.">
            <span className="m-hero__line m-hero__line--1" aria-hidden="true">
              Your <em className="is-med">doctor.</em>
            </span>
            <span className="m-hero__line m-hero__line--2" aria-hidden="true">
              Your <em>dentist.</em>
            </span>
            <span className="m-hero__line m-hero__line--3" aria-hidden="true">
              One front door.
            </span>
          </h1>
          <div className="m-hero__bottom">
            <p className="m-hero__lede">
              Mercy Medical Care is a neighborhood physician & dental office on Bay Street — check-ups, sick visits, lab work and
              dental care, all under one roof.
            </p>
            <div className="m-hero__actions">
              <button className="m-btn m-btn--red" onClick={() => chat.openBooking()}>
                Book a visit <Icon name="arrow" size={18} />
              </button>
              <a className="m-btn m-btn--ghost" href={CONTACT.phoneHref}>
                <Icon name="phone" size={18} /> {CONTACT.phone}
              </a>
            </div>
          </div>
        </div>

        {/* one medical chip, one dental chip — same weight — plus the shared labs/X-ray */}
        <div className="m-hero__chip m-hero__chip--a" aria-hidden="true">
          <span className="m-hero__chipicon">
            <Icon name="flask" size={18} />
          </span>
          Labs & X-ray on site
        </div>
        <div className="m-hero__chip m-hero__chip--b" aria-hidden="true">
          <span className="m-hero__chipicon m-hero__chipicon--blue">
            <Icon name="stetho" size={18} />
          </span>
          Check-ups & same-day sick visits
        </div>
        <div className="m-hero__chip m-hero__chip--c" aria-hidden="true">
          <span className="m-hero__chipicon m-hero__chipicon--red">
            <Icon name="smile" size={18} />
          </span>
          Cleanings & dental care
        </div>
      </div>

      {/* endless strip of services; speeds up while you scroll */}
      <div className="m-marquee" data-marquee="-1" aria-label="Services">
        <div className="m-marquee__track">
          {SERVICES.map((s) => (
            <span key={s.slug} className="m-marquee__item">
              {s.title}
              <i className={s.category === 'dental' ? 'is-dental' : ''} aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
