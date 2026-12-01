// Photography lives in /public/images/site as <name>-<480|960|1600>.webp (free Unsplash photos,
// ids in public/images/site/SOURCES.json). The clinic's own photos live in /public/images/mercy.
// To swap a stock photo for a real one, save it in the same three widths with the same name.
const SIZES = [480, 960, 1600];
// Bump this whenever a photo is replaced under the same file name, so browsers fetch the new one
// instead of showing a cached copy of the old picture.
const V = '?v=4';
export const img = (name, w = 1200) => {
  if (name?.startsWith('/') || name?.startsWith('http')) return name;
  const size = SIZES.find((s) => s >= w) || SIZES[SIZES.length - 1];
  return `/images/site/${name}-${size}.webp${V}`;
};
/* srcset for a built-in photo */
export const srcSet = (name, sizes = SIZES) =>
  name?.startsWith('/') || name?.startsWith('http') ? undefined : sizes.map((w) => `/images/site/${name}-${w}.webp${V} ${w}w`).join(', ');

export const BRAND = {
  name: 'MERCY',
  full: 'Mercy Medical Care',
  sub: 'Physician & Dental Office',
  logo: '/images/brand/mercy-mark.svg',
  logoWhite: '/images/brand/mercy-mark-white.svg',
  tagline: 'Your doctor and your dentist, under one roof.',
  footer: 'Neighborhood medical & dental care on Bay Street, Staten Island.',
  domain: 'https://mercymedicalcare.com', // confirm with the client
};

/* The clinic's own photos */
export const CLINIC_PHOTOS = {
  storefront: '/images/mercy/storefront-sign.png', // the lit sign at 686 Bay Street (supplied by the client)
};

export const IMG = {
  hero: 'mHero',
  doctor: 'mDoctor',
  bp: 'mBP',
  vaccine: 'mVaccine',
  lab: 'mLab',
  xray: 'mXray',
  kids: 'mKids',
  senior: 'mSenior', // friendly clinician in scrubs (portrait)
  dentist: 'mDentist',
  dentalRoom: 'mDentalRoom',
  smile: 'mSmile',
  tools: 'mTools',
  aligner: 'mAligner',
  reception: 'mReception',
  family: 'mFamily',
  stetho: 'mStetho',
  city: 'mCity',
  // second photo set (physician p*, dental d*, people g*) — ids in SOURCES.json
  pExam: 'pExam',
  pChild: 'pChild',
  pConsult: 'pConsult',
  pNurse: 'pNurse',
  pSenior: 'pSenior',
  pLab: 'pLab',
  pTablet: 'pTablet',
  pCare: 'pCare',
  pCheck: 'pCheck',
  dExam: 'dExam',
  dHygiene: 'dHygiene',
  dChair: 'dChair',
  dPatient: 'dPatient',
  dXray: 'dXray',
  dTools: 'dTools',
  dBrush: 'dBrush',
  dTeam: 'dTeam',
  dSmile1: 'dSmile1',
  dSmile2: 'dSmile2',
  dSmile3: 'dSmile3',
  gCouple: 'gCouple',
  gWoman: 'gWoman',
  gMan: 'gMan',
  gKid: 'gKid',
  gFriends: 'gFriends',
};

export const CONTACT = {
  phone: '(718) 630-5520',
  phoneHref: 'tel:+17186305520',
  whatsapp: 'https://wa.me/17186305520', // confirm the clinic uses WhatsApp on this number
  whatsappNumber: '17186305520',
  email: 'hello@mercymedicalcare.com', // placeholder — confirm with the client
  emailHref: 'mailto:hello@mercymedicalcare.com',
  instagram: '',
  instagramHandle: '',
  facebook: '',
  // YouTube channel (@handle form) — used by the Social page and Admin → Social media → YouTube
  youtube: '',
  address: '686 Bay Street',
  area: 'Staten Island, NY 10304',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Mercy+Medical+Care+686+Bay+St+Staten+Island+NY+10304',
  mapsEmbed: 'https://www.google.com/maps?q=686+Bay+St,+Staten+Island,+NY+10304&z=17&output=embed',
};

/*
 * Google Business Profile. Fill in rating / count by hand (from the clinic's Google listing) to show
 * them without an API key — null hides the rating. With GOOGLE_PLACES_API_KEY on the server the live
 * rating is used instead.
 */
export const GOOGLE = {
  listingUrl: CONTACT.mapsHref,
  reviewUrl: CONTACT.mapsHref,
  rating: null,
  count: null,
  checkedOn: null,
};

/* Headline numbers. Use only real figures from the clinic — null hides a tile. */
export const CLINIC_STATS = {
  treatmentsDone: null,
};

/* Staff member who receives appointment calls and enquiries */
export const COORDINATOR = {
  name: 'Our front desk',
  title: '',
  role: 'Appointments & enquiries',
  phone: CONTACT.phone,
  phoneHref: CONTACT.phoneHref,
};

// confirm with the client — must match server/booking-rules.js
export const HOURS = [
  { day: 'Monday – Friday', time: '9:00 am – 5:00 pm' },
  { day: 'Saturday & Sunday', time: 'Closed' },
];

export const HOURS_NOTE =
  'Walk-ins are welcome for sick visits while we have room — booking ahead keeps your wait short. Hours can change on public holidays, so please call to confirm.';

export const DIRECTIONS = [
  { label: 'Where', text: 'Bay Street, between Stapleton and Clifton — look for the lit MERCY MEDICAL CARE sign' },
  { label: 'Transit', text: 'A short bus ride from the St. George Ferry Terminal; Stapleton and Clifton SIR stations are nearby' },
  { label: 'Parking', text: 'Street parking on Bay Street and nearby side streets' },
];
