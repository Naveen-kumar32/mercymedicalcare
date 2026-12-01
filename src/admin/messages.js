/*
 * Ready-written messages staff send to patients from the clinic's own WhatsApp or phone.
 * (Sending automatically would need a paid WhatsApp Business / SMS service.)
 */
import { BRAND, CONTACT, GOOGLE } from '../data';

const CLINIC = BRAND.full || 'Mercy Medical Care';

const day = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

const bring = 'Please bring your photo ID, insurance card and a list of the medicines you take (and any recent lab results). Arrive 10 minutes early if this is your first visit.';

/** Confirmation sent once an appointment is confirmed (or rescheduled) */
export function confirmationMessage(r) {
  return [
    `Hello ${r.name}, your appointment at ${CLINIC} is confirmed ✅`,
    '',
    `📅 ${day(r.date)}`,
    `🕒 ${r.time}`,
    `📍 ${CONTACT.address}, ${CONTACT.area}`,
    `Directions: ${CONTACT.mapsHref}`,
    '',
    bring,
    '',
    'If we ever have to close unexpectedly (for example, bad weather), we’ll let you know — or call us to confirm before you come.',
    '',
    `Need to change the time? Just reply here or call ${CONTACT.phone}.`,
    `— Front desk, ${CLINIC} (Ref ${r.ref})`,
  ]
    .filter((l) => l !== undefined)
    .join('\n');
}

/** After a visit: ask for a Google review (send to every patient, not only happy ones) */
export const reviewRequestMessage = (r) =>
  [
    `Hello ${r.name}, thank you for visiting ${CLINIC}.`,
    'If you have a minute, we’d be grateful if you could share your experience on Google — it helps other patients find the right care:',
    GOOGLE.reviewUrl || GOOGLE.listingUrl,
    `— Front desk, ${CLINIC}`,
  ]
    .filter(Boolean)
    .join('\n');

/** Ask a patient's permission before showing their review as a testimonial */
export const permissionMessage = (name) =>
  `Hello ${name}, thank you for your kind words about ${CLINIC}. May we show your review on our website, with your first name and initial? Please reply YES if you are happy for us to use it.`;

/** A general reply for call-back requests and questions */
export const replyMessage = (r) =>
  `Hello ${r.name}, this is the front desk at ${CLINIC}, replying to your request (Ref ${r.ref}).`;

// Patient's number in international form: digits only, US/Canada 10-digit numbers get the 1 country code
export function intlNumber(phone = '') {
  const d = phone.replace(/\D/g, '');
  return d.length === 10 ? `1${d}` : d;
}

export const whatsappTo = (phone, text) => `https://wa.me/${intlNumber(phone)}?text=${encodeURIComponent(text)}`;
export const smsTo = (phone, text) => `sms:+${intlNumber(phone)}?body=${encodeURIComponent(text)}`;
