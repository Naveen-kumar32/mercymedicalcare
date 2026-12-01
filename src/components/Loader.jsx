import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Mark } from './Header';
import { reduceMotion } from './Motion';

/* Opening screen: the mark pops in, "MERCY" rises letter by letter while a counter runs to 100,
   then the panel lifts away like a curtain to reveal the page */
export default function Loader({ onDone }) {
  const ref = useRef(null);

  useEffect(() => {
    if (reduceMotion()) {
      const t = setTimeout(onDone, 300);
      return () => clearTimeout(t);
    }
    const count = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: onDone });
      tl.from('.m-loader .m-mark', { scale: 0, rotate: -90, duration: 0.8, ease: 'back.out(1.8)' })
        .from('.m-loader__word span', { yPercent: 110, duration: 0.8, ease: 'expo.out', stagger: 0.05 }, '-=0.4')
        .from('.m-loader__sub', { opacity: 0, y: 10, duration: 0.5 }, '-=0.5')
        .to(
          count,
          {
            v: 100,
            duration: 1.1,
            ease: 'power2.inOut',
            onUpdate: () => {
              const n = ref.current?.querySelector('.m-loader__num');
              if (n) n.textContent = String(Math.round(count.v)).padStart(3, '0');
            },
          },
          0.2
        )
        .to('.m-loader__line i', { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, 0.2)
        .to('.m-loader__inner', { y: -40, opacity: 0, duration: 0.5, ease: 'power2.in' }, '+=0.1')
        .to(ref.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut' }, '-=0.15');
    }, ref);
    return () => ctx.revert();
  }, [onDone]);

  return (
    <div className="m-loader" ref={ref} aria-hidden="true">
      <div className="m-loader__inner">
        <Mark size={64} />
        <p className="m-loader__word">
          {'MERCY'.split('').map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </p>
        <p className="m-loader__sub">Physician & Dental Office · Staten Island</p>
        <div className="m-loader__line">
          <i />
        </div>
      </div>
      <span className="m-loader__num">000</span>
    </div>
  );
}
