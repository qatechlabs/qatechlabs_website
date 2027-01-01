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
    /** Trademark application (IP India). Pending: say "applied for" and use ™, never ®, until it is registered. */
    trademark: { appNo: '8183616', cls: '41 (education)', filed: '14 Dec 2026', checkUrl: 'https://tmrsearch.ipindia.gov.in/eregister/' },
    /** Udyam (MSME) registration, 14 Dec 2026. The number is shown so visitors can check it; leave empty to show the card without it. */
    udyam: { number: 'UDYAM-TS-02-0402398', since: '14 Dec 2026', checkUrl: 'https://udyamregistration.gov.in/' },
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
  { label: 'Tools', href: '/tools' },
  { label: 'Challenges', href: '/challenges' },
  { label: "What's new", href: '/radar' },
  { label: 'Blog', href: '/blog' },
  { label: 'Interview Prep', href: site.interviewUrl, external: true },
  { label: 'About', href: '/about' },
];

/**
 * How a batch starts. A batch has no fixed start date: it begins with a free demo class, students enrol,
 * and live classes start once the batch is formed, at most `waitDays` after the demo.
 * Courses priced above `maxSizeAbove` take at most `maxSize` students per batch.
 * The fee never changes with the batch size. If fewer than `minSize` students have paid when the wait ends,
 * each student chooses: the next batch, a full refund, or one-on-one training at its own separate price.
 */
export const batchRules = { maxSize: 10, maxSizeAbove: 10000, waitDays: 7, minSize: 4 };
/** Maximum students in one batch of a course at this fee, or null where no limit is published. */
export const batchSize = (price: number) => (price > batchRules.maxSizeAbove ? batchRules.maxSize : null);

/**
 * Free demo classes, one entry per course that is currently forming a batch.
 * `id` names the batch in Razorpay order notes, so never reuse one: a new batch gets a new id.
 * `starts` is the DEMO date (YYYY-MM-DD), not the first class; leave it '' until the date is fixed and the
 * site shows "demo date to be announced". Past dates are hidden automatically. `time` is the demo's time.
 * `classesFrom` is the earliest first class, if enough students have enrolled by then.
 * `earlyBird` is the fee for the first `earlyBirdRules.seats` paid seats; leave it out for no offer.
 * `paidOutside` is how many students paid for this batch outside the website (direct UPI or cash). The site
 * counts its own Razorpay payments by itself, so add only the ones it cannot see.
 */
export interface Batch {
  id: string; course: string; title: string; starts: string; time: string; schedule: string; duration: string; mode: string;
  classesFrom?: string; earlyBird?: number; paidOutside?: number;
}
export const batches: Batch[] = [
  {
    id: 'playwright-2027-01',
    course: 'playwright-typescript-automation',
    title: 'Playwright + TypeScript Automation',
    starts: '2027-01-09',
    time: '10:30 AM IST',
    classesFrom: '2027-01-11',
    schedule: 'Mon to Thu, 7:30 to 9:00 AM IST',
    duration: '12 weeks',
    mode: 'Live online + recordings',
    earlyBird: 21500,
    paidOutside: 0,
  },
  {
    id: 'ai-testers-2027-01',
    course: 'ai-for-testers',
    title: 'AI for Testers',
    starts: '2027-01-10',
    time: '10:30 AM IST',
    classesFrom: '2027-01-16',
    schedule: 'Sat and Sun, 2:00 to 5:00 PM IST (two sessions a day)',
    duration: '4 weeks',
    mode: 'Live online + recordings',
    earlyBird: 8500,
    paidOutside: 0,
  },
  {
    id: 'sdet-bootcamp-2027-01',
    course: 'sdet-interview-bootcamp',
    title: 'SDET Interview Bootcamp',
    starts: '2027-01-17',
    time: '10:30 AM IST',
    classesFrom: '2027-01-23',
    schedule: 'Sat and Sun, 10:30 AM to 1:30 PM IST (two sessions a day)',
    duration: '3 weeks',
    mode: 'Live online + recordings',
    earlyBird: 5000,
    paidOutside: 0,
  },
  {
    id: 'full-stack-2027-01',
    course: 'full-stack-testing',
    title: 'Full Stack Testing',
    starts: '2027-01-16',
    time: '10:30 AM IST',
    classesFrom: '2027-01-18',
    schedule: 'Mon to Thu, 5:30 to 7:00 AM IST',
    duration: '20 weeks',
    mode: 'Live online + recordings',
    earlyBird: 47000,
    paidOutside: 0,
  },
];

/**
 * Early-bird rule: the first `seats` paid seats of a batch get its `earlyBird` fee, then the fee is the course's
 * normal `price` again. The offer also ends when enrolment for the batch closes (`batchRules.waitDays` after the demo).
 * Payments are counted from `countFrom`, the day the offer was announced. See src/lib/early-bird.ts.
 */
export const earlyBirdRules = { seats: 5, countFrom: '2027-01-01' };

/** Three courses bought together. It takes one early-bird seat in each batch, so it is sold only while all three have one left.
 * Off sale until its refund rule is settled. To sell it: set `onSale` to true, rename src/pages/courses/_bundle.astro to
 * bundle.astro, and add the bundle's refund rule to the refund policy. */
export const bundle = {
  onSale: false,
  id: 'playwright-ai-bootcamp',
  title: 'Playwright + AI for Testers + SDET Interview Bootcamp',
  courses: ['playwright-typescript-automation', 'ai-for-testers', 'sdet-interview-bootcamp'],
  price: 34000,
};

/** The demos that have a date today or later, soonest first. */
export const upcomingDemos = () => batches.filter((b) => b.starts && new Date(b.starts + 'T23:59:59+05:30') >= new Date()).sort((a, b) => a.starts.localeCompare(b.starts));

/** Counters on the home and About pages. Only true numbers here. */
export const stats = [
  { value: 3000, suffix: '+', label: 'Testers trained' },
  { value: 12, suffix: '', label: 'Live courses' },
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
