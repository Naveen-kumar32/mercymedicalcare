/* About the practice */
export const ABOUT_INTRO =
  'Mercy Medical Care is a neighborhood physician and dental office on Bay Street, Staten Island. Your check-up, your sick visit, your lab work and your dental cleaning — all in one place, with people who remember your name.';
export const ABOUT_LINE = 'One front door for your whole family’s medical and dental care.';

export const ABOUT_FULL = [
  'Most families juggle a doctor in one place, a dentist in another and a lab somewhere else. At **Mercy Medical Care** they share one address: **686 Bay Street**.',
  'Our physicians look after **check-ups, sick visits, chronic conditions, vaccines and lab work**. Our dental team handles **cleanings, fillings, root canals, crowns, dentures and emergencies**. Because we work under one roof, your medical and dental care can be coordinated, and you have fewer trips to make.',
  'We keep things simple: **listen first, explain clearly, and recommend only what you need.**',
];

/* What patients can expect — About page */
export const FACILITIES = [
  { icon: 'heart', title: 'Medical exam rooms', text: 'Private rooms for check-ups, sick visits and chronic care.' },
  { icon: 'smile', title: 'Dental operatory', text: 'A dedicated dental suite for cleanings, restorations and emergencies.' },
  { icon: 'drop', title: 'Lab draws on site', text: 'Blood and urine samples taken in the office — no second trip.' },
  { icon: 'zap', title: 'X-ray', text: 'Imaging in the office, read with your doctor.' },
];

export const AWARDS = [];

export const WHY_US =
  'A doctor and a dentist under one roof, same-day sick visits, on-site labs and X-ray, and a front desk that answers the phone.';

export const PHILOSOPHY_INTRO = [
  'Good care starts with listening. Every visit begins with your questions, not a script.',
  'We explain what we find in plain language, show you your options, and recommend only what is genuinely needed.',
];
export const PHILOSOPHY_HIGHLIGHT = 'recommend only what is genuinely needed.';

export const PROMISE = {
  lines: ['Listen first.', 'Explain clearly.', 'Treat what matters.'],
  note: 'No pressure, no surprises — just honest care for your health and your smile.',
  sign: 'Mercy Medical Care · 686 Bay Street',
};

export const VALUES = [
  { icon: 'chat', title: 'Time to talk', text: 'We make room for your questions and answer them in plain language.' },
  { icon: 'home', title: 'Close to home', text: 'Medical and dental care on Bay Street, without crossing the bridge.' },
  { icon: 'check', title: 'Only what you need', text: 'Clear recommendations, explained before anything is done.' },
  { icon: 'shield', title: 'Private & safe', text: 'Your records are confidential and handled under HIPAA.' },
  { icon: 'heart', title: 'Whole-family care', text: 'Kids, parents and grandparents — medical and dental in one visit.' },
];

/* Simple "how a visit works" steps — Home page */
export const STEPS = [
  { n: '01', title: 'Book or walk in', text: 'Book online in under a minute, call the front desk, or walk in for a sick visit.' },
  { n: '02', title: 'Meet your doctor or dentist', text: 'We listen, examine and explain what we find — in plain language.' },
  { n: '03', title: 'Tests on site', text: 'Labs and X-rays happen here, so you don’t chase appointments across the island.' },
  { n: '04', title: 'Follow-up made easy', text: 'Results, refills and your next visit — handled by one team.' },
];

/* FAQs — general answers; review with the clinic before launch */
export const FAQ_LIST = [
  { q: 'Do I need an appointment?', a: 'Appointments keep your wait short, and you can book online or by phone. Walk-ins are welcome for sick visits while we have room.' },
  { q: 'Do you see both medical and dental patients?', a: 'Yes. We are a physician and dental office — you can see a doctor and a dentist at the same address, and we can often schedule both on the same day.' },
  { q: 'What should I bring to my first visit?', a: 'A photo ID, your insurance card, a list of the medicines you take, and any recent test results or records from your previous doctor or dentist.' },
  { q: 'Which insurance plans do you accept?', a: 'Please call the front desk on (718) 630-5520 with your plan details and we will check your coverage before your visit.' },
  { q: 'Do you treat children?', a: 'Yes — check-ups, vaccines, sick visits and dental care for children. Children should come with a parent or guardian.' },
  { q: 'What if I have a dental emergency?', a: 'Call us as early as you can on (718) 630-5520 and we will do our best to see you the same day. If you have facial swelling with fever, or trouble breathing or swallowing, go to the emergency room.' },
  { q: 'Can I get lab work and X-rays done here?', a: 'Yes. Blood work is drawn in the office and we have X-ray on site. Your doctor will go over the results with you.' },
  { q: 'When should I go to the ER instead?', a: 'Call 911 or go to the nearest emergency room for chest pain, trouble breathing, signs of stroke, severe bleeding or serious injury.' },
  { q: 'How do I get my results or a refill?', a: 'Call the front desk and we will pass your request to your doctor. Results are explained by your doctor, by phone or at a follow-up visit.' },
];

export const FAQS = FAQ_LIST.slice(0, 4);

/*
 * Before & after examples — simulated illustrations made from free stock close-ups (Unsplash), NOT
 * Mercy patients. Replace them with the clinic's own photos only with the patient's written consent.
 * `ratio` = width / height of the pictures.
 */
export const BEFORE_AFTER = [
  {
    id: 'whitening',
    label: 'Whitening',
    title: 'In-office whitening',
    service: 'whitening',
    before: 'baSmile2Before',
    after: 'baSmile2After',
    ratio: 1,
    text: 'Years of coffee and tea leave teeth looking dull and yellow. Professional whitening lifts the stain safely, in a single visit.',
  },
  {
    id: 'polish',
    label: 'Clean & polish',
    title: 'Stain removal & polish',
    service: 'dental-cleanings',
    before: 'baSmile1Before',
    after: 'baSmile1After',
    ratio: 1,
    text: 'A hygienist cleaning removes surface stain and buildup, so your natural shade shows through again.',
  },
  {
    id: 'bright',
    label: 'Brighter smile',
    title: 'A brighter, even smile',
    service: 'whitening',
    before: 'baSmile3Before',
    after: 'baSmile3After',
    ratio: 1,
    text: 'Whitening evens out the colour across your teeth for a fresh, confident smile — we’ll tell you what to expect first.',
  },
].map((b) => ({ ...b, credit: 'Simulated illustration from a stock photo — not a Mercy patient. Results vary.' }));
