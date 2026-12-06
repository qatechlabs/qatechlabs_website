/**
 * Single place to change business details, links and integrations.
 * Everything marked TODO is a placeholder to replace before/after launch.
 */
export const site = {
  name: 'QA Tech Labs',
  tagline: 'Learn QA the way it is actually done.',
  description:
    'QA Tech Labs is a free library and live training platform for QA engineers: manual, automation (Playwright + TypeScript), API, database and performance testing, plus AI for testers, interview prep and mock interviews.',
  url: 'https://www.qatechlabs.com',
  email: 'support@qatechlabs.com',
  founderEmail: 'karthik@qatechlabs.com',
  phone: '+91 99083 13169',
  founder: 'Karthik Kodati',
  interviewUrl: 'https://interview.qatechlabs.com',

  /** Profiles Google should link to this business (schema.org sameAs). Add YouTube/LinkedIn once they exist. */
  sameAs: ['https://karthik.qatechlabs.com', 'https://github.com/qatechlabs', 'https://interview.qatechlabs.com'],

  /**
   * Google Search Console "HTML tag" verification: paste only the content="..." value here.
   * Not needed if you verify with a DNS TXT record (recommended: Domain property).
   */
  googleVerification: '',

  social: {
    youtube: 'https://www.youtube.com/@qatechlabs', // TODO
    linkedin: 'https://www.linkedin.com/company/qatechlabs', // TODO
    github: 'https://github.com/qatechlabs',
    whatsapp: 'https://wa.me/919908313169',
  },

  /**
   * Forms (contact + blog submissions). Create a free access key at
   * https://web3forms.com using support@qatechlabs.com and paste it here. It is
   * public by design (not a secret). Until it is set, the contact form opens
   * WhatsApp with the message pre-filled, and blog submissions open an email.
   */
  web3formsKey: '6f18e7c0-31f0-4d8b-b98a-a3afaa2f7a14',

  /** The AI chat assistant. Off until ANTHROPIC_API_KEY is set in Vercel. */
  chatEnabled: false,

  /** Free demo class: opens WhatsApp with this message pre-filled. */
  demoMessage: 'Hi Karthik, I would like to book a free demo class. Course I am interested in: ',

  /** 'vercel' turns on Vercel Web Analytics (enable it in the Vercel dashboard first). */
  analytics: 'vercel' as '' | 'vercel',

  /**
   * Google Analytics 4 Measurement ID (looks like G-XXXXXXXXXX), for live visitor counts
   * (Reports, Realtime) and the Google Analytics phone app. Leave empty to turn it off.
   */
  ga4Id: '',

  /**
   * Payments run through Razorpay Checkout (see src/pages/api/razorpay/*).
   * Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in the Vercel project
   * environment variables. Until they are set, Enrol shows a friendly
   * message and points people to the contact page.
   * Course prices live in each course's markdown file (price, in INR).
   */
  payments: {
    currency: 'INR',
    currencyNote: 'All fees are in Indian Rupees (INR), inclusive of applicable taxes. Pay securely with UPI, cards, net banking or wallets via Razorpay.',
    /** Live courses can be paid in two parts: this % at enrolment, the rest within balanceDays of the regular sessions starting. */
    instalment: { upfrontPercent: 60, balanceDays: 10 },
    /** How the balance can be paid: Razorpay (cards, EMI, instalments) or UPI to this number. */
    balanceMethods: 'a Razorpay link (UPI, cards, EMI) or UPI to +91 99083 13169 (PhonePe, Google Pay, Paytm)',
  },

  /**
   * Legal details shown on Terms, Privacy, Refund and Delivery pages.
   * Full postal address is required by the Consumer Protection (E-Commerce) Rules, 2020.
   * TODO (Karthik): add GSTIN if registered.
   */
  legal: {
    entity: 'QA Tech Labs (proprietor: Karthik Kodati)',
    address: 'D.No. 6-3-832/1, Flat No. 401, Achiah Nilayam, Opposite MCH Chicken Market, Panjagutta, Hyderabad, Telangana 500016, India',
    gstin: '',
    grievanceOfficer: 'Karthik Kodati',
    grievanceEmail: 'karthik@qatechlabs.com',
  },

  /** Free recordings playlist (YouTube) shown on the Batches page. */
  recordingsUrl: '', // e.g. 'https://www.youtube.com/playlist?list=...'. Section stays hidden while empty.

  /** Optional analytics (Plausible, GA4, etc.). Leave empty to disable. */
  analyticsScript: '',
};

/** Format a course fee in INR, for example 18500 -> ₹18,500. */
/** WhatsApp link with a pre-filled message. */
export const whatsappLink = (text: string) => `${site.social.whatsapp}?text=${encodeURIComponent(text)}`;

export const formatPrice = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export const nav = [
  { label: 'Library', href: '/library' },
  { label: 'Courses', href: '/courses' },
  { label: 'Batches', href: '/batches' },
  { label: 'Resources', href: '/resources' },
  { label: 'Challenges', href: '/challenges' },
  { label: "What's new", href: '/radar' },
  { label: 'Blog', href: '/blog' },
  { label: 'Interview Prep', href: site.interviewUrl, external: true },
  { label: 'About', href: '/about' },
];

/**
 * Upcoming live batches. Edit freely; past dates are hidden automatically.
 * days (0 = Sunday ... 6 = Saturday), startTime and endTime (24-hour, IST) let the leads page and
 * the daily WhatsApp summary list each day's regular sessions. weeks sets when the batch ends.
 */
export const batches: {
  course: string; title: string; starts: string; schedule: string; duration: string; mode: string; seats: number;
  days?: number[]; startTime?: string; endTime?: string; weeks?: number;
}[] = [
  {
    course: 'playwright-typescript-automation',
    title: 'Playwright + TypeScript Automation (Live, Weekday)',
    starts: '2026-12-07',
    schedule: 'Mon to Thu, 7:00 to 8:30 PM IST (8:30 to 10:00 AM EST)',
    days: [1, 2, 3, 4], startTime: '19:00', endTime: '20:30', weeks: 12,
    duration: '12 weeks',
    mode: 'Live online + recordings',
    seats: 25,
  },
  {
    course: 'manual-testing-foundations',
    title: 'Manual Testing Foundations (Live, Weekend)',
    starts: '2026-11-29',
    schedule: 'Sat and Sun, 10:00 AM to 1:00 PM IST',
    days: [6, 0], startTime: '10:00', endTime: '13:00', weeks: 6,
    duration: '6 weeks',
    mode: 'Live online + recordings',
    seats: 30,
  },
  {
    course: 'api-testing-postman',
    title: 'API Testing Manual with Postman (Live, Weekend)',
    starts: '2026-12-13',
    schedule: 'Sat and Sun, 6:00 to 8:00 PM IST',
    days: [6, 0], startTime: '18:00', endTime: '20:00', weeks: 4,
    duration: '4 weeks',
    mode: 'Live online + recordings',
    seats: 25,
  },
];

/** Counters on the home and About pages. Only true numbers here. */
export const stats = [
  { value: 3000, suffix: '+', label: 'Testers trained' },
  { value: 6, suffix: '', label: 'Live courses' },
  { value: 20, suffix: '+', label: 'Free cheat sheets and guides' },
  { value: 100, suffix: '%', label: 'Live sessions recorded for you' },
];

/**
 * Real learner testimonials only. Add entries like:
 *   { quote: '...', name: 'Priya S.', role: 'SDET at Company, Hyderabad', course: 'Playwright + TypeScript', photo: '/images/testimonials/priya.jpg' }
 * While this list is empty the site shows a "share your story" invitation instead.
 */
export const testimonials: { quote: string; name: string; role: string; course?: string; photo?: string }[] = [];

/** Two-part payment for live courses: 60% at enrolment, 40% within 10 days of the regular sessions starting. */
export const upfrontAmount = (price: number) => Math.round((price * site.payments.instalment.upfrontPercent) / 100);
export const balanceAmount = (price: number) => price - upfrontAmount(price);
export const instalmentNote = (price: number) =>
  `Pay ${site.payments.instalment.upfrontPercent}% (${formatPrice(upfrontAmount(price))}) at enrolment and the balance ${100 - site.payments.instalment.upfrontPercent}% (${formatPrice(balanceAmount(price))}) within ${site.payments.instalment.balanceDays} days after the regular sessions start.`;
