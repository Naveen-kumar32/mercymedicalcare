import { Link } from 'react-router-dom';
import { CONTACT, img, srcSet } from '../data';
import { useChat } from '../chat/ChatProvider';
import { useClinicStatus } from '../lib';
import { useGsap } from './Motion';
import { useReady } from './Hero';
import { Icon } from './ui';

/*
 * Banner at the top of every inner page: breadcrumbs, a big title whose words rise into place,
 * the intro and Book / Call — with a rounded photo that unfolds, then drifts and shrinks as you scroll.
 * `image` is a built-in photo name (see IMG) or a full URL (e.g. an uploaded blog cover).
 * `image` = EMPTY keeps the photo area with a soft branded fill; no image at all → text only.
 * `fit` = { bg } shows the whole picture (no cropping) on that colour.
 */
export const EMPTY = 'empty';

export default function PageHeader({ eyebrow, title, text, image, background, fit, crumbs = [], preset }) {
  const chat = useChat();
  const status = useClinicStatus();
  const ready = useReady();
  const photo = image || background;

  const ref = useGsap(
    (el, g) => {
      const tl = g.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('.m-ph__crumbs, .m-ph__text, .m-ph__actions', { y: 30, opacity: 0, duration: 1, stagger: 0.08 }, 0.2);
      if (el.querySelector('.m-ph__media'))
        tl.from('.m-ph__media', { clipPath: 'inset(18% 14% 18% 14% round 36px)', duration: 1.5, ease: 'expo.inOut' }, 0).from(
          '.m-ph__media img',
          { scale: 1.4, duration: 1.8 },
          0
        );
      g.to('.m-ph__media', { yPercent: 14, scale: 0.92, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      g.to('.m-ph__content', { yPercent: -10, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      el.classList.add('is-go');
    },
    [ready, title]
  );

  return (
    <section className={`m-ph${photo ? '' : ' m-ph--text'}`} ref={ready ? ref : null}>
      <div className="m-ph__glow" aria-hidden="true" />
      <div className="m-wrap m-ph__grid">
        <div className="m-ph__content">
          <nav className="m-ph__crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.to}>
                <i aria-hidden="true">/</i>
                <Link to={c.to}>{c.label}</Link>
              </span>
            ))}
            <i aria-hidden="true">/</i>
            <span aria-current="page">{eyebrow}</span>
          </nav>
          <h1 className="m-ph__title" data-split key={typeof title === 'string' ? title : eyebrow}>
            {title}
          </h1>
          {text && <p className="m-ph__text">{text}</p>}
          <div className="m-ph__actions">
            <button className="m-btn m-btn--red" onClick={() => chat.openBooking(preset)}>
              Book a visit <Icon name="arrow" size={18} />
            </button>
            <a className="m-btn m-btn--ghost" href={CONTACT.phoneHref}>
              <span className={`m-dot${status.open ? ' is-open' : ''}`} aria-hidden="true" />
              {CONTACT.phone}
            </a>
          </div>
        </div>

        {photo && (
          <div className="m-ph__media" aria-hidden="true">
            {photo === EMPTY ? (
              <div className="m-ph__empty">
                <Icon name="plus" size={80} />
              </div>
            ) : (
              <img
                className={fit ? 'is-fit' : undefined}
                style={fit ? { background: fit.bg } : undefined}
                src={img(photo, 1600)}
                srcSet={srcSet(photo)}
                sizes="(max-width: 900px) 100vw, 45vw"
                alt=""
                fetchPriority="high"
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
