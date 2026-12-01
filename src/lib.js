import { useEffect, useState } from 'react';
import { BOOKING } from '../server/booking-rules.js';

export function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* Live open/closed status for the clinic — opening days, hours and time zone come from
   server/booking-rules.js, so the website status and the booking form always agree */
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const toMins = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
const timeLabel = (mins) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h >= 12 ? 'pm' : 'am'}`;
};

export function clinicStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: BOOKING.timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const day = DAYS.indexOf(get('weekday'));
  const mins = Number(get('hour')) * 60 + Number(get('minute'));
  const OPEN = toMins(BOOKING.start);
  const CLOSE = toMins(BOOKING.end);
  const openToday = BOOKING.openDays.includes(day);

  if (openToday && mins >= OPEN && mins < CLOSE) return { open: true, text: `Open now · until ${timeLabel(CLOSE)}` };
  if (openToday && mins < OPEN) return { open: false, text: `Opens today at ${timeLabel(OPEN)}` };
  for (let i = 1; i <= 7; i++) {
    const next = (day + i) % 7;
    if (!BOOKING.openDays.includes(next)) continue;
    return { open: false, text: `Opens ${i === 1 ? 'tomorrow' : DAY_NAMES[next]} at ${timeLabel(OPEN)}` };
  }
  return { open: false, text: 'Closed' };
}

/** Live open/closed status that updates every minute */
export function useClinicStatus() {
  const [status, setStatus] = useState(() => clinicStatus());
  useEffect(() => {
    const id = setInterval(() => setStatus(clinicStatus()), 60000);
    return () => clearInterval(id);
  }, []);
  return status;
}
