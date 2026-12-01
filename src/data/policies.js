/*
 * Privacy & website policies (/policies).
 * Drafted to match what this website actually does — please have the clinic (and ideally a
 * healthcare attorney / HIPAA privacy officer) review it before launch, and update
 * POLICIES_UPDATED when anything changes. This page covers the WEBSITE only; the clinic's own
 * HIPAA Notice of Privacy Practices covers medical records and is available at the office.
 * Each section: id, title, intro?, blocks: [{ h?, p?: [...], list?: [...] }]
 */
import { CONTACT } from './site';

export const POLICIES_UPDATED = 'December 1, 2026';

const contactLine = [CONTACT.email, CONTACT.phone, `${CONTACT.address}, ${CONTACT.area}`].filter(Boolean).join(' · ');

export const POLICIES = [
  {
    id: 'privacy',
    title: 'Website privacy policy',
    intro:
      'Mercy Medical Care respects your privacy. This policy explains what personal information this website collects, why, and how we look after it. How we protect your medical information as a patient is described in our HIPAA Notice of Privacy Practices, which is available at the front desk or on request.',
    blocks: [
      {
        h: 'What we collect and why',
        list: [
          'Appointment bookings — your name, phone number, gender (optional), date of birth, preferred date and time, and the reason for your visit (if you choose one). We use these to arrange, confirm and follow up on your appointment.',
          'Call-back requests and questions sent through our chat assistant — your name, phone number and/or email address and your message, so that we can reply.',
          'Reviews — your name, phone number, email address, star rating and review. Only your name, rating and review are shown on the website; your phone number and email are never published and are used only to verify or respond to your review.',
          'Testimonials — we show a patient’s review as a featured testimonial only with their permission.',
        ],
      },
      {
        p: [
          'Please do not send detailed medical information, test results or insurance numbers through the website or chat. Your doctor or dentist will discuss your health with you in person.',
        ],
      },
      {
        h: 'How we use your information',
        p: [
          'We use your information only for the purposes described above — to arrange your care and to respond to you. We do not sell or rent your personal information, and we do not send marketing messages without your consent.',
        ],
      },
      {
        h: 'Who can see it',
        list: [
          'Our physicians, dentists and authorized office staff, through a password-protected staff area.',
          'Our website hosting provider, which stores the website and its data on our behalf.',
          'Email and messaging services we use to contact you or to notify our staff of new bookings (for example email, text message or WhatsApp, if you choose to message us there).',
          'Authorities, where we are required to share information by law.',
        ],
      },
      {
        h: 'Cookies and other services',
        p: [
          'This website does not use advertising or tracking cookies. Your browser may temporarily store your chat conversation during your visit, and a secure login cookie is used for office staff only.',
          'The map on our Contact page is provided by Google Maps, and our fonts by Google Fonts. These services may receive technical information such as your IP address under Google’s own privacy policy. Links to Google reviews, WhatsApp and social media take you to those services, which have their own privacy policies.',
        ],
      },
      {
        h: 'How long we keep it',
        p: [
          'We keep appointment and request records for as long as needed to provide your care and for our records, and as required by law. Reviews stay on the website until they are removed. You can ask us to delete information you gave us through the website at any time (see “Your choices” below).',
        ],
      },
      {
        h: 'Keeping it safe',
        p: [
          'The website uses a secure (HTTPS) connection, and access to patient information is limited to authorized office staff with individual passwords.',
        ],
      },
      {
        h: 'Your choices',
        p: [
          'You can ask us to see, correct or delete the personal information you have given us through this website, or raise a concern about how we have handled it. Contact us using the details below and we will respond promptly. Your rights over your medical records are explained in our HIPAA Notice of Privacy Practices.',
        ],
      },
      {
        h: 'Children',
        p: ['Appointments for anyone under 18 should be made by a parent or guardian. This website is not directed at children under 13.'],
      },
      {
        h: 'Contact for privacy questions',
        p: [`Mercy Medical Care — ${contactLine}`],
      },
    ],
  },
  {
    id: 'terms',
    title: 'Website terms',
    intro: 'By using this website you agree to these terms.',
    blocks: [
      {
        h: 'Information only',
        p: [
          'The content on this website, including service pages and blog articles, is general health information. It is not medical or dental advice and does not replace a visit with a physician or dentist.',
        ],
      },
      {
        h: 'Appointments',
        p: [
          'Online bookings are confirmed on the website, and our front desk will contact you to follow up. Occasionally we may need to change an appointment time — for example because of severe weather or an unexpected closure — and we will contact you if this happens.',
          'This website and its chat assistant are not monitored for emergencies. If you need urgent medical help, call 911 or go to the nearest emergency room.',
        ],
      },
      {
        h: 'Reviews',
        p: [
          'Reviews should be honest, based on your own experience, and must not contain offensive language or other people’s personal details. Please do not include your own medical details. We may hide or remove reviews that do not follow these guidelines.',
        ],
      },
      {
        h: 'Content and links',
        p: [
          'The text, design and logo on this website belong to Mercy Medical Care and may not be copied without permission. Links to other websites are provided for convenience; we are not responsible for their content.',
        ],
      },
      {
        h: 'Governing law',
        p: ['These terms are governed by the laws of the State of New York.'],
      },
    ],
  },
  {
    id: 'disclaimer',
    title: 'Medical disclaimer',
    blocks: [
      {
        p: [
          'Every treatment plan is made after an individual examination. Results and recovery vary between patients, and some conditions need more than one visit or a referral to a specialist. Your physician or dentist will recommend the most appropriate care for you.',
          'Photographs on this website are for illustration and do not show patients or results at the office unless clearly stated.',
        ],
      },
    ],
  },
];
