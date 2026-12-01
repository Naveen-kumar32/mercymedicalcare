import { Link, useParams } from 'react-router-dom';
import { BEFORE_AFTER, SERVICES, TREATMENT_DISCLAIMER, img, srcSet } from '../data';
import BeforeAfter from '../components/BeforeAfter';
import { useChat } from '../chat/ChatProvider';
import Page from '../components/Page';
import PageHeader from '../components/PageHeader';
import CTA from '../components/CTA';
import { Kicker } from '../components/HomeSections';
import { useGsap } from '../components/Motion';
import { Icon } from '../components/ui';
import NotFound from './NotFound';

export default function TreatmentDetail() {
  const { slug } = useParams();
  const chat = useChat();
  const s = SERVICES.find((x) => x.slug === slug);

  // the fact cards fan out from a stack as the section scrolls in
  const ref = useGsap(
    (el, g) => {
      g.from('.m-fact', {
        y: (i) => -i * 40,
        rotate: (i) => (i % 2 ? 4 : -4),
        opacity: 0,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: '.m-facts', start: 'top 85%', end: 'top 35%', scrub: true },
      });
    },
    [slug]
  );

  if (!s) return <NotFound />;

  const preset = { concern: s.title };
  const facts = [
    { icon: 'check', title: 'Who it’s for', text: s.idealFor },
    { icon: 'heart', title: 'How it helps', text: s.benefits },
    { icon: 'shield', title: 'Good to know', text: s.limitations },
    { icon: 'clock', title: 'Afterwards', text: s.aftercare },
  ];
  const related = SERVICES.filter((x) => x.slug !== s.slug && x.category === s.category).slice(0, 3);
  const words = s.title.split(' ');

  return (
    <Page title={s.title}>
      <PageHeader
        eyebrow={s.title}
        title={
          <>
            {words.slice(0, -1).join(' ')} <em>{words[words.length - 1]}</em>
          </>
        }
        text={s.text}
        image={s.image}
        preset={preset}
        crumbs={[{ to: '/treatments', label: 'Services' }]}
      />

      <div ref={ref}>
        <section className="m-section">
          <div className="m-wrap m-detail">
            <figure className="m-detail__media">
              <img src={img(s.image2, 1600)} srcSet={srcSet(s.image2)} sizes="(max-width: 900px) 100vw, 45vw" alt="" loading="lazy" data-zoom />
            </figure>
            <div className="m-detail__text">
              <Kicker>{s.category === 'dental' ? 'Dental care' : 'Primary care'}</Kicker>
              <h2 className="m-title" data-split>
                What to <em>expect</em>
              </h2>
              <p className="m-detail__lead" data-scrub-words>
                {s.text} {s.benefits}
              </p>
              <div className="m-detail__actions" data-anim="up">
                <button className="m-btn m-btn--red" onClick={() => chat.openBooking(preset)}>
                  Book {s.title.toLowerCase()} <Icon name="arrow" size={18} />
                </button>
                <button className="m-btn m-btn--ghost" onClick={() => chat.open()}>
                  <Icon name="chat" size={18} /> Ask a question
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="m-section m-section--mist">
          <div className="m-wrap">
            <header className="m-head m-head--center">
              <Kicker>Before you book</Kicker>
              <h2 className="m-title" data-split>
                The <em>short</em> version
              </h2>
            </header>
            <div className="m-facts">
              {facts.map((f, i) => (
                <article key={f.title} className="m-fact">
                  <span className="m-fact__n">0{i + 1}</span>
                  <span className="m-fact__icon">
                    <Icon name={f.icon} size={22} />
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
            <p className="m-note" data-anim="up">
              <Icon name="shield" size={18} /> {TREATMENT_DISCLAIMER}
            </p>
          </div>
        </section>
      </div>

      {BEFORE_AFTER.some((b) => b.service === s.slug) && <BeforeAfter only={BEFORE_AFTER.filter((b) => b.service === s.slug).map((b) => b.id)} />}

      {related.length > 0 && (
        <section className="m-section">
          <div className="m-wrap">
            <header className="m-head m-head--split">
              <div>
                <Kicker>Related</Kicker>
                <h2 className="m-title" data-split>
                  More {s.category === 'dental' ? 'dental' : 'medical'} <em>services</em>
                </h2>
              </div>
              <Link to="/treatments" className="m-btn m-btn--ghost m-btn--sm">
                All services <Icon name="arrow" size={16} />
              </Link>
            </header>
            <div className="m-related" data-anim="up" data-stagger>
              {related.map((r) => (
                <Link key={r.slug} to={`/treatments/${r.slug}`} className={`m-scard m-scard--${r.category}`}>
                  <span className="m-scard__img">
                    <img src={img(r.image, 960)} srcSet={srcSet(r.image)} sizes="(max-width: 900px) 100vw, 33vw" alt="" loading="lazy" />
                  </span>
                  <span className="m-scard__body">
                    <span className="m-scard__tag">{r.category === 'dental' ? 'Dental' : 'Medical'}</span>
                    <span className="m-scard__title">{r.title}</span>
                    <span className="m-scard__text">{r.short}</span>
                    <span className="m-scard__go" aria-hidden="true">
                      <Icon name="arrowUpRight" size={20} />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA title={`Questions about ${s.title.toLowerCase()}?`} em="Ask us anything." preset={preset} />
    </Page>
  );
}
