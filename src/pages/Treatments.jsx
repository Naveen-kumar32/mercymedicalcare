import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { CATEGORIES, IMG, SERVICES, TREATMENT_DISCLAIMER, img } from '../data';
import Page from '../components/Page';
import PageHeader from '../components/PageHeader';
import CTA from '../components/CTA';
import { Kicker } from '../components/HomeSections';
import { reduceMotion } from '../components/Motion';
import { Icon } from '../components/ui';

/* Services as a big editorial list. On a desktop a photo of the service follows the pointer. */
export default function TreatmentsPage() {
  const [filter, setFilter] = useState('all');
  const listRef = useRef(null);
  const peekRef = useRef(null);
  const [peek, setPeek] = useState(null);
  const list = SERVICES.filter((s) => filter === 'all' || s.category === filter);

  // the floating photo glides after the pointer
  useEffect(() => {
    const el = peekRef.current;
    const area = listRef.current;
    if (!el || !area || reduceMotion() || !window.matchMedia('(hover: hover)').matches) return;
    const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
    const move = (e) => {
      x(e.clientX);
      y(e.clientY);
    };
    area.addEventListener('pointermove', move);
    return () => area.removeEventListener('pointermove', move);
  }, []);

  // rows re-enter when the filter changes
  useEffect(() => {
    if (reduceMotion() || !listRef.current) return;
    const t = gsap.fromTo(
      listRef.current.querySelectorAll('.m-row'),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: 0.04, clearProps: 'all' }
    );
    return () => t.kill();
  }, [filter]);

  return (
    <Page title="Services">
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Everything you need, <em>under one roof</em>
          </>
        }
        text="Primary care and dentistry for the whole family — from check-ups and flu shots to cleanings, crowns and emergencies."
        image={IMG.stetho}
      />

      <section className="m-section m-services">
        <div className="m-wrap">
          <div className="m-services__bar">
            <Kicker>{list.length} services</Kicker>
            <div className="m-tabs" role="tablist" aria-label="Filter services">
              {[{ id: 'all', label: 'All' }, ...CATEGORIES].map((c) => (
                <button key={c.id} role="tab" aria-selected={filter === c.id} className={filter === c.id ? 'is-on' : ''} onClick={() => setFilter(c.id)}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="m-rows" ref={listRef} onPointerLeave={() => setPeek(null)}>
            {list.map((s, i) => (
              <Link
                key={s.slug}
                to={`/treatments/${s.slug}`}
                className={`m-row m-row--${s.category}`}
                onPointerEnter={() => setPeek(s)}
                onFocus={() => setPeek(null)}
              >
                <span className="m-row__n">{String(i + 1).padStart(2, '0')}</span>
                <span className="m-row__title">{s.title}</span>
                <span className="m-row__short">{s.short}</span>
                <span className="m-row__tag">{s.category === 'dental' ? 'Dental' : 'Medical'}</span>
                <span className="m-row__go" aria-hidden="true">
                  <Icon name="arrowUpRight" size={22} />
                </span>
                <img className="m-row__thumb" src={img(s.image, 480)} alt="" loading="lazy" />
              </Link>
            ))}
          </div>
          <p className="m-note" data-anim="up">
            <Icon name="shield" size={18} /> {TREATMENT_DISCLAIMER}
          </p>
        </div>
        <div className={`m-peek${peek ? ' is-on' : ''}`} ref={peekRef} aria-hidden="true">
          {SERVICES.map((s) => (
            <img key={s.slug} src={img(s.image, 480)} alt="" className={peek?.slug === s.slug ? 'is-on' : ''} loading="lazy" />
          ))}
        </div>
      </section>

      <CTA title="Not sure who to see?" em="Call — we’ll point you the right way." />
    </Page>
  );
}
