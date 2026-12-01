import { Link } from 'react-router-dom';
import { BRAND, CONTACT, HOURS, SERVICES } from '../data';
import { useGsap } from './Motion';
import { Icon } from './ui';
import { LINKS, Logo } from './Header';

const POLICIES = [
  { to: '/policies#privacy', label: 'Privacy' },
  { to: '/policies#terms', label: 'Terms' },
  { to: '/policies#disclaimer', label: 'Medical disclaimer' },
];

export default function Footer() {
  // the giant wordmark rises letter by letter when it comes into view — played once, so it always
  // finishes (a scroll-scrubbed version stalls half-way because the page ends before the scrub does)
  const ref = useGsap((el, g) => {
    g.from('.m-footer__word span', {
      yPercent: 105,
      duration: 1.2,
      ease: 'expo.out',
      stagger: 0.07,
      scrollTrigger: { trigger: '.m-footer__word', start: 'top 98%', toggleActions: 'play none none reverse' },
    });
  });
  const social = [
    CONTACT.instagram && { href: CONTACT.instagram, icon: 'instagram', label: 'Instagram' },
    CONTACT.facebook && { href: CONTACT.facebook, icon: 'facebook', label: 'Facebook' },
    CONTACT.youtube && { href: CONTACT.youtube, icon: 'youtube', label: 'YouTube' },
  ].filter(Boolean);

  return (
    <footer className="m-footer" ref={ref}>
      <div className="m-wrap">
        <div className="m-footer__top">
          <div className="m-footer__brand">
            <Logo white />
            <p>{BRAND.footer}</p>
            <a className="m-footer__big" href={CONTACT.phoneHref}>
              {CONTACT.phone}
            </a>
            {social.length > 0 && (
              <div className="m-footer__social">
                {social.map((s) => (
                  <a key={s.icon} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                    <Icon name={s.icon} size={18} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav className="m-footer__col" aria-label="Footer">
            <p className="m-footer__title">Explore</p>
            {LINKS.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="m-footer__col">
            <p className="m-footer__title">Popular services</p>
            {SERVICES.filter((s) => ['annual-physicals', 'sick-visits', 'vaccines', 'dental-cleanings', 'root-canals', 'emergency-dental'].includes(s.slug)).map((s) => (
              <Link key={s.slug} to={`/treatments/${s.slug}`}>
                {s.title}
              </Link>
            ))}
          </div>

          <div className="m-footer__col">
            <p className="m-footer__title">Visit</p>
            <a href={CONTACT.mapsHref} target="_blank" rel="noreferrer" className="m-footer__line">
              <Icon name="pin" size={16} />
              <span>
                {CONTACT.address}
                <br />
                {CONTACT.area}
              </span>
            </a>
            {HOURS.map((h) => (
              <p key={h.day} className="m-footer__line">
                <Icon name="clock" size={16} />
                <span>
                  {h.day}
                  <br />
                  <b>{h.time}</b>
                </span>
              </p>
            ))}
            <a href={CONTACT.emailHref} className="m-footer__line">
              <Icon name="mail" size={16} />
              <span>{CONTACT.email}</span>
            </a>
          </div>
        </div>

        <p className="m-footer__emergency">
          <Icon name="shield" size={16} /> In an emergency, call <b>911</b> or go to the nearest emergency room.
        </p>

        <div className="m-footer__bottom">
          <p>
            © {new Date().getFullYear()} {BRAND.full} · {BRAND.sub}
          </p>
          <nav aria-label="Policies">
            {POLICIES.map((p) => (
              <Link key={p.to} to={p.to}>
                {p.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <p className="m-footer__word" aria-hidden="true">
        {'MERCY'.split('').map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </p>
    </footer>
  );
}
