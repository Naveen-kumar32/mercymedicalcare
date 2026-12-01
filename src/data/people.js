/*
 * Care team. No names have been supplied yet — add each physician and dentist to TEAM as
 * { name, role, category: 'medical'|'dental', qualifications: [], image, bio: [] } when the clinic
 * sends them. Never publish a name or photo the clinic has not approved.
 *
 * DOCTOR is the practice-level signer used on letters and reports in /admin.
 */
export const DOCTOR = {
  name: 'Mercy Medical Care',
  first: 'Mercy',
  initials: 'MM',
  role: 'Physician & Dental Office',
  image: null,
  years: '',
  languages: '',
  qualifications: [],
  registration: '',
  specialties: ['Primary care', 'Preventive care', 'Chronic care', 'General dentistry', 'Emergency dental'],
  schedule: 'Monday – Friday, 9:00 am – 5:00 pm. Walk-ins welcome for sick visits; book ahead to keep your wait short.',
  bio: [],
};

/* Shown on Home and About until named profiles are added */
export const CARE_TEAM = [
  {
    category: 'medical',
    title: 'Primary care physicians',
    text: 'Check-ups, sick visits, chronic care, vaccines and lab work for adults and children.',
    points: ['Annual physicals & forms', 'Same-day sick visits', 'Diabetes & blood pressure care', 'On-site labs & X-ray'],
    image: 'mDoctor',
  },
  {
    category: 'dental',
    title: 'Dentists & hygienists',
    text: 'Cleanings, fillings, root canals, crowns, dentures, whitening and dental emergencies.',
    points: ['Exams & cleanings', 'Fillings & root canals', 'Crowns, bridges & dentures', 'Emergency appointments'],
    image: 'mDentist',
  },
];

export const TEAM = [];
