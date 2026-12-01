import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BEFORE_AFTER, img, srcSet } from '../data';
import { Kicker } from './HomeSections';
import { reduceMotion } from './Motion';
import { Icon } from './ui';

/*
 * One before/after comparison. Drag the handle (or use the arrow keys — it is a real range input).
 * Until the visitor touches it, the handle sweeps across as the slider scrolls into view.
 */
export function Compare({ item, sweep = true }) {
  const ref = useRef(null);
  const input = useRef(null);
  const start = sweep && !reduceMotion() ? 88 : 50;
  // the position is written straight to the DOM (a CSS variable + the input's value), so dragging and
  // the scroll sweep never re-render React on every frame
  const setPos = (v) => {
    ref.current?.style.setProperty('--pos', `${v}%`);
    if (input.current) input.current.value = v;
  };

  useEffect(() => {
    if (!sweep || reduceMotion() || !ref.current) return;
    let touched = false;
    const state = { v: 88 };
    const stop = () => (touched = true);
    const el = input.current;
    el?.addEventListener('pointerdown', stop);
    el?.addEventListener('keydown', stop);
    const tween = gsap.to(state, {
      v: 30,
      ease: 'none',
      onUpdate: () => !touched && setPos(state.v),
      scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 45%', scrub: 0.6 },
    });
    ScrollTrigger.refresh();
    return () => {
      el?.removeEventListener('pointerdown', stop);
      el?.removeEventListener('keydown', stop);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [item.id, sweep]);

  return (
    <div className="m-compare" ref={ref} style={{ '--pos': `${start}%`, aspectRatio: item.ratio }}>
      <img className="m-compare__img" src={img(item.after, 1600)} srcSet={srcSet(item.after)} sizes="(max-width: 900px) 100vw, 60vw" alt={`After: ${item.title}`} loading="lazy" draggable="false" />
      <img
        className="m-compare__img m-compare__before"
        src={img(item.before, 1600)}
        srcSet={srcSet(item.before)}
        sizes="(max-width: 900px) 100vw, 60vw"
        alt={`Before: ${item.title}`}
        loading="lazy"
        draggable="false"
      />
      <span className="m-compare__tag m-compare__tag--before" aria-hidden="true">
        Before
      </span>
      <span className="m-compare__tag m-compare__tag--after" aria-hidden="true">
        After
      </span>
      <span className="m-compare__handle" aria-hidden="true">
        <span>
          <Icon name="arrow" size={16} />
          <Icon name="arrow" size={16} />
        </span>
      </span>
      <input
        className="m-compare__range"
        type="range"
        min="0"
        max="100"
        step="0.5"
        ref={input}
        defaultValue={start}
        aria-label={`Compare before and after: ${item.title}`}
        onInput={(e) => setPos(Number(e.target.value))}
      />
    </div>
  );
}

/* Section with the three examples behind tabs (home page) */
export default function BeforeAfter({ only }) {
  const items = only ? BEFORE_AFTER.filter((b) => only.includes(b.id)) : BEFORE_AFTER;
  const [active, setActive] = useState(items[0]?.id);
  const item = items.find((b) => b.id === active) || items[0];
  if (!item) return null;

  return (
    <section className="m-section m-ba" id="before-after">
      <div className="m-wrap m-ba__grid">
        <div className="m-ba__text">
          <Kicker>Before & after</Kicker>
          <h2 className="m-title" data-split>
            See the <em>difference</em>
          </h2>
          <p className="m-head__text" data-anim="up">
            Drag the handle to compare. A professional clean or whitening can make a real difference to how your smile looks — and how you feel about it.
          </p>
          {items.length > 1 && (
            <div className="m-tabs m-ba__tabs" role="tablist" aria-label="Before and after examples" data-anim="up">
              {items.map((b) => (
                <button key={b.id} role="tab" aria-selected={b.id === item.id} className={b.id === item.id ? 'is-on' : ''} onClick={() => setActive(b.id)}>
                  {b.label}
                </button>
              ))}
            </div>
          )}
          <div className="m-ba__case" key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <Link to={`/treatments/${item.service}`} className="m-link">
              About this treatment <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
        <figure className="m-ba__figure" data-anim="up">
          <Compare item={item} key={item.id} />
          <figcaption>
            <Icon name="shield" size={14} /> {item.credit}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
