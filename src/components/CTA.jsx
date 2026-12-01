import { CONTACT, HOURS } from '../data';
import { useChat } from '../chat/ChatProvider';
import { useGsap } from './Motion';
import { useRef } from 'react';
import { useImageTrail } from './Showcase';
import { Icon } from './ui';

/* Closing call to action: a red panel that grows from a pill to full width as it scrolls in */
export default function CTA({ title = 'Feeling unwell? Tooth trouble?', em = 'We’re right here.', preset }) {
  const chat = useChat();
  const panel = useRef(null);
  useImageTrail(panel);
  const ref = useGsap((el, g) => {
    g.fromTo(
      '.m-cta__panel',
      { clipPath: 'inset(6% 12% 6% 12% round 40px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 40px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 25%', scrub: true } }
    );
    g.from('.m-cta__ring', { scale: 0.4, opacity: 0, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'center center', scrub: true } });
  });
  return (
    <section className="m-cta" ref={ref}>
      <div className="m-wrap">
        <div className="m-cta__panel" ref={panel}>
          <span className="m-cta__ring m-cta__ring--1" aria-hidden="true" />
          <span className="m-cta__ring m-cta__ring--2" aria-hidden="true" />
          <span className="m-cta__ring m-cta__ring--3" aria-hidden="true" />
          <p className="m-kicker m-kicker--light">Book in under a minute</p>
          <h2 className="m-cta__title" data-split>
            {title} <em>{em}</em>
          </h2>
          <div className="m-cta__actions">
            <button className="m-btn m-btn--white" onClick={() => chat.openBooking(preset)}>
              Book a visit <Icon name="arrow" size={18} />
            </button>
            <a className="m-btn m-btn--line" href={CONTACT.phoneHref}>
              <Icon name="phone" size={18} /> {CONTACT.phone}
            </a>
            <button className="m-btn m-btn--line" onClick={() => chat.open()}>
              <Icon name="chat" size={18} /> Ask a question
            </button>
          </div>
          <p className="m-cta__hours">
            <Icon name="clock" size={16} /> {HOURS.map((h) => `${h.day}: ${h.time}`).join(' · ')}
          </p>
        </div>
      </div>
    </section>
  );
}
