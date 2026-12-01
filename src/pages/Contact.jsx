import { Link } from 'react-router-dom';
import { CONTACT, DIRECTIONS, FAQS, HOURS, HOURS_NOTE, IMG } from '../data';
import { useChat } from '../chat/ChatProvider';
import Page from '../components/Page';
import PageHeader from '../components/PageHeader';
import Faqs from '../components/Faqs';
import { Kicker } from '../components/HomeSections';
import { Icon } from '../components/ui';

export default function ContactPage() {
  const chat = useChat();
  const ways = [
    { icon: 'calendar', title: 'Book online', text: 'Pick a day and time — takes under a minute.', action: () => chat.openBooking(), label: 'Book a visit' },
    { icon: 'phone', title: 'Call the front desk', text: CONTACT.phone, href: CONTACT.phoneHref, label: 'Call now' },
    { icon: 'chat', title: 'Ask a question', text: 'Our assistant answers common questions any time.', action: () => chat.open(), label: 'Start chat' },
    { icon: 'mail', title: 'Email', text: CONTACT.email, href: CONTACT.emailHref, label: 'Send email' },
  ];
  return (
    <Page title="Contact">
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Come see us on <em>Bay Street</em>
          </>
        }
        text="Book online, call the front desk, or walk in for a sick visit."
        image={IMG.reception}
      />

      <section className="m-section">
        <div className="m-wrap">
          <div className="m-ways" data-anim="up" data-stagger>
            {ways.map((w) =>
              w.href ? (
                <a key={w.title} className="m-way" href={w.href}>
                  <Icon name={w.icon} size={26} />
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                  <span className="m-link">
                    {w.label} <Icon name="arrow" size={16} />
                  </span>
                </a>
              ) : (
                <button key={w.title} className="m-way" onClick={w.action}>
                  <Icon name={w.icon} size={26} />
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                  <span className="m-link">
                    {w.label} <Icon name="arrow" size={16} />
                  </span>
                </button>
              )
            )}
          </div>
        </div>
      </section>

      <section className="m-section m-section--mist">
        <div className="m-wrap m-visit">
          <div className="m-visit__info">
            <Kicker>Visit</Kicker>
            <h2 className="m-title" data-split>
              {CONTACT.address}, <em>{CONTACT.area}</em>
            </h2>
            <div className="m-visit__hours" data-anim="up">
              {HOURS.map((h) => (
                <p key={h.day}>
                  <span>{h.day}</span>
                  <b>{h.time}</b>
                </p>
              ))}
              <small>{HOURS_NOTE}</small>
            </div>
            <ul className="m-visit__dir" data-anim="up" data-stagger>
              {DIRECTIONS.map((d) => (
                <li key={d.label}>
                  <strong>{d.label}</strong>
                  <span>{d.text}</span>
                </li>
              ))}
            </ul>
            <a className="m-btn m-btn--red" href={CONTACT.mapsHref} target="_blank" rel="noreferrer" data-anim="up">
              <Icon name="pin" size={18} /> Get directions
            </a>
          </div>
          <div className="m-visit__map" data-anim="clip">
            <iframe title="Map showing Mercy Medical Care, 686 Bay Street, Staten Island" src={CONTACT.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </section>

      <section className="m-section">
        <div className="m-wrap m-narrow">
          <header className="m-head m-head--center">
            <Kicker>Before you visit</Kicker>
            <h2 className="m-title" data-split>
              Quick <em>answers</em>
            </h2>
          </header>
          <Faqs items={FAQS} />
          <p className="m-center" data-anim="up">
            <Link to="/faqs" className="m-link">
              All FAQs <Icon name="arrow" size={16} />
            </Link>
          </p>
        </div>
      </section>
      <p className="m-emergency m-wrap">
        <Icon name="shield" size={18} /> Medical emergency? Call <b>911</b> or go to the nearest emergency room.
      </p>
    </Page>
  );
}
