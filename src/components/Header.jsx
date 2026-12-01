import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { BRAND, CONTACT } from '../data';
import { useChat } from '../chat/ChatProvider';
import { useClinicStatus } from '../lib';
import { getLenis, reduceMotion } from './Motion';
import { Icon } from './ui';

// `more: true` links live in the "More" drop-down on big screens; phones and the footer list them all
export const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/treatments', label: 'Services' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/blog', label: 'Health tips' },
  { to: '/gallery', label: 'Gallery', more: true },
  { to: '/social', label: 'Social', more: true },
  { to: '/faqs', label: 'FAQs', more: true },
  { to: '/contact', label: 'Contact' },
];
const MAIN = LINKS.filter((l) => !l.more);
const MORE = LINKS.filter((l) => l.more);

export function Mark({ size = 40, white = false }) {
  return (
    <svg className="m-mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="18" fill={white ? '#fff' : 'var(--red)'} />
      <path d="M25 12h14v13h13v14H39v13H25V39H12V25h13z" fill={white ? 'var(--red)' : '#fff'} />
      <path
        d="M28.3 26.6c-1.6 0-2.5 1.2-2.5 2.8 0 1.5.6 2.5 1 4 .3 1.4.5 3.8 1.5 3.8.9 0 .9-1.6 1.2-2.8.3-.9.8-1.2 1.5-1.2s1.3.3 1.5 1.2c.3 1.2.4 2.8 1.2 2.8 1 0 1.2-2.4 1.5-3.8.4-1.5 1-2.5 1-4 0-1.6-.9-2.8-2.5-2.8-1.1 0-1.7.6-2.8.6s-1.6-.6-2.6-.6z"
        fill={white ? '#fff' : 'var(--red)'}
      />
    </svg>
  );
}

export function Logo({ white = false }) {
  return (
    <Link to="/" className={`m-logo${white ? ' m-logo--white' : ''}`} aria-label={`${BRAND.full} — home`}>
      <Mark size={40} />
      <span className="m-logo__text">
        <strong>Mercy</strong>
        <small>Medical & Dental Care</small>
      </span>
    </Link>
  );
}

function More({ pathname }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const away = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);
  return (
    <div className="m-more" ref={ref}>
      <button
        className={`m-nav__link m-more__btn${MORE.some((l) => pathname.startsWith(l.to)) ? ' active' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        More <span className={`m-more__caret${open ? ' is-open' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <nav className="m-more__panel" aria-label="More pages">
          {MORE.map((l) => (
            <NavLink key={l.to} to={l.to}>
              {l.label} <Icon name="arrowUpRight" size={14} />
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
}

export default function Header() {
  const chat = useChat();
  const status = useClinicStatus();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // solid once scrolled; slides away while scrolling down, back as soon as you scroll up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 400);
        last = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) getLenis()?.stop();
    else getLenis()?.start();
  }, [open]);

  // menu links fly in one after another
  useEffect(() => {
    if (!open || !menuRef.current || reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.m-menu__bg', { clipPath: 'circle(0% at 92% 4%)', duration: 0.9, ease: 'expo.inOut' });
      gsap.from('.m-menu__links a', { yPercent: 120, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.05, delay: 0.25 });
      gsap.from('.m-menu__foot > *', { y: 20, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, delay: 0.5 });
    }, menuRef.current);
    return () => ctx.revert();
  }, [open]);

  const book = () => {
    setOpen(false);
    chat.openBooking();
  };

  return (
    <header className={`m-header${scrolled ? ' is-scrolled' : ''}${hidden && !open ? ' is-hidden' : ''}`}>
      <div className="m-header__bar">
        <Logo />
        <nav className="m-nav" aria-label="Main">
          {MAIN.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className="m-nav__link">
              {l.label}
            </NavLink>
          ))}
          <More pathname={pathname} />
        </nav>
        <div className="m-header__actions">
          <a className="m-header__phone" href={CONTACT.phoneHref}>
            <span className={`m-dot${status.open ? ' is-open' : ''}`} aria-hidden="true" />
            <span>
              <small>{status.open ? 'Open now' : 'Call us'}</small>
              {CONTACT.phone}
            </span>
          </a>
          <button className="m-btn m-btn--red m-btn--sm" onClick={book}>
            Book a visit
          </button>
          <button className="m-burger" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
            <span />
            <span />
          </button>
        </div>
      </div>

      {open &&
        createPortal(
          <div className="m-menu" role="dialog" aria-modal="true" aria-label="Menu" ref={menuRef}>
            <div className="m-menu__bg" />
            <div className="m-menu__top">
              <Logo white />
              <button className="m-menu__close" onClick={() => setOpen(false)} aria-label="Close menu">
                <Icon name="close" size={26} />
              </button>
            </div>
            <nav className="m-menu__links" aria-label="Mobile">
              {LINKS.map((l, i) => (
                <span key={l.to}>
                  <NavLink to={l.to} end={l.to === '/'}>
                    <sup>{String(i + 1).padStart(2, '0')}</sup>
                    {l.label}
                  </NavLink>
                </span>
              ))}
            </nav>
            <div className="m-menu__foot">
              <button className="m-btn m-btn--red" onClick={book}>
                Book a visit <Icon name="arrow" size={18} />
              </button>
              <a href={CONTACT.phoneHref} className="m-menu__phone">
                <Icon name="phone" size={18} /> {CONTACT.phone}
              </a>
              <p>
                {CONTACT.address}, {CONTACT.area}
              </p>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
