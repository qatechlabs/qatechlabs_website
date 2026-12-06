/**
 * Indian test data engine. Runs in the browser (and in Node for tests): nothing is sent to a server.
 *
 * Every value is fake but passes the same format checks real systems apply:
 * - Aadhaar: 12 digits, first digit 2-9, last digit is the Verhoeff check digit.
 * - PAN: AAAAA9999A, 4th letter = holder type (P = person, C = company ...), 5th = first letter of surname/name.
 * - GSTIN: state code + PAN + entity number + 'Z' + mod-36 check character.
 * - IFSC: 4-letter bank code + '0' + 6-character branch code.
 * Emails use example.com (reserved for testing, RFC 2606) so a test can never mail a real person.
 * A generated Aadhaar, PAN or mobile number can still match a real one by chance: use the data for testing only.
 */

/* ---------- seeded random numbers (same seed = same data set) ---------- */

export type Rng = () => number;

export function makeRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const int = (r: Rng, min: number, max: number) => min + Math.floor(r() * (max - min + 1));
const pick = <T,>(r: Rng, list: readonly T[]): T => list[Math.floor(r() * list.length)];
const digits = (r: Rng, n: number) => Array.from({ length: n }, () => int(r, 0, 9)).join('');
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const letters = (r: Rng, n: number) => Array.from({ length: n }, () => pick(r, LETTERS)).join('');

/* ---------- Aadhaar (Verhoeff) ---------- */

const VD = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 2, 3, 4, 0, 6, 7, 8, 9, 5], [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7], [4, 0, 1, 2, 3, 9, 5, 6, 7, 8], [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2], [7, 6, 5, 9, 8, 2, 1, 0, 4, 3], [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
];
const VP = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [1, 5, 7, 6, 2, 8, 3, 0, 9, 4], [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7], [9, 4, 5, 3, 1, 2, 6, 8, 7, 0], [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5], [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
];
const VINV = [0, 4, 3, 2, 1, 5, 6, 7, 8, 9];

export function verhoeffDigit(num: string): number {
  let c = 0;
  const rev = num.split('').reverse().map(Number);
  for (let i = 0; i < rev.length; i++) c = VD[c][VP[(i + 1) % 8][rev[i]]];
  return VINV[c];
}

export function isValidAadhaar(value: string): boolean {
  const v = value.replace(/\s/g, '');
  if (!/^[2-9]\d{11}$/.test(v)) return false;
  let c = 0;
  const rev = v.split('').reverse().map(Number);
  for (let i = 0; i < rev.length; i++) c = VD[c][VP[i % 8][rev[i]]];
  return c === 0;
}

export function aadhaar(r: Rng): string {
  const body = String(int(r, 2, 9)) + digits(r, 10);
  return body + verhoeffDigit(body);
}

/* ---------- PAN ---------- */

export const PAN_HOLDER_TYPES = { P: 'Individual', C: 'Company', H: 'Hindu Undivided Family', F: 'Firm / LLP', A: 'Association of Persons', T: 'Trust', B: 'Body of Individuals', L: 'Local authority', J: 'Artificial juridical person', G: 'Government' } as const;
export type PanHolder = keyof typeof PAN_HOLDER_TYPES;

export function pan(r: Rng, holder: PanHolder = 'P', nameLetter?: string): string {
  const fifth = (nameLetter ?? pick(r, LETTERS)).toUpperCase().replace(/[^A-Z]/g, '') || 'A';
  return letters(r, 3) + holder + fifth[0] + digits(r, 3) + String(int(r, 1, 9)) + pick(r, LETTERS);
}

export function isValidPan(value: string): boolean {
  return /^[A-Z]{3}[PCHFATBLJG][A-Z]\d{4}[A-Z]$/.test(value.toUpperCase());
}

/* ---------- GSTIN ---------- */

const GST_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function gstinCheckChar(first14: string): string {
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const product = GST_CHARS.indexOf(first14[i]) * (i % 2 === 0 ? 1 : 2);
    sum += Math.floor(product / 36) + (product % 36);
  }
  return GST_CHARS[(36 - (sum % 36)) % 36];
}

export function gstin(r: Rng, stateCode: string, panValue?: string): string {
  const p = panValue ?? pan(r, pick(r, ['C', 'F', 'P'] as const));
  const entity = pick(r, '123456789ABC'.split(''));
  const first14 = stateCode.padStart(2, '0') + p + entity + 'Z';
  return first14 + gstinCheckChar(first14);
}

export function isValidGstin(value: string): boolean {
  const v = value.toUpperCase();
  if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v)) return false;
  return gstinCheckChar(v.slice(0, 14)) === v[14];
}

/* ---------- banking ---------- */

export const BANKS = [
  { code: 'SBIN', name: 'State Bank of India', upi: 'oksbi' },
  { code: 'HDFC', name: 'HDFC Bank', upi: 'okhdfcbank' },
  { code: 'ICIC', name: 'ICICI Bank', upi: 'okicici' },
  { code: 'UTIB', name: 'Axis Bank', upi: 'okaxis' },
  { code: 'KKBK', name: 'Kotak Mahindra Bank', upi: 'kotak' },
  { code: 'PUNB', name: 'Punjab National Bank', upi: 'pnb' },
  { code: 'BARB', name: 'Bank of Baroda', upi: 'barodampay' },
  { code: 'CNRB', name: 'Canara Bank', upi: 'cnrb' },
] as const;
const UPI_APPS = ['ybl', 'paytm', 'ibl', 'axl'] as const;

export const ifsc = (r: Rng, bankCode: string) => `${bankCode}0${digits(r, 6)}`;
export const isValidIfsc = (v: string) => /^[A-Z]{4}0[A-Z0-9]{6}$/.test(v.toUpperCase());
export const bankAccount = (r: Rng) => String(int(r, 1, 9)) + digits(r, int(r, 10, 15));

/* ---------- contact ---------- */

export const mobile = (r: Rng) => String(int(r, 6, 9)) + digits(r, 9);
export const isValidMobile = (v: string) => /^(\+91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/\s/g, ''));
export const isValidUpi = (v: string) => /^[a-z0-9.\-_]{3,}@[a-z]{2,}$/i.test(v);

/* ---------- people and places ---------- */

const FIRST_M = ['Aarav', 'Vihaan', 'Arjun', 'Rohan', 'Karthik', 'Siddharth', 'Rahul', 'Aditya', 'Venkat', 'Suresh', 'Imran', 'Farhan', 'Harpreet', 'Gurpreet', 'Anil', 'Vikram', 'Pranav', 'Nikhil', 'Sai', 'Manoj', 'Deepak', 'Rajesh', 'Abhishek', 'Kiran', 'Joseph', 'Thomas', 'Arun', 'Ganesh', 'Sandeep', 'Varun'];
const FIRST_F = ['Aanya', 'Diya', 'Ananya', 'Priya', 'Sneha', 'Lakshmi', 'Kavya', 'Pooja', 'Ayesha', 'Fatima', 'Simran', 'Harleen', 'Meera', 'Divya', 'Swathi', 'Neha', 'Shreya', 'Anjali', 'Deepika', 'Riya', 'Sruthi', 'Bhavana', 'Nandini', 'Mary', 'Teresa', 'Revathi', 'Keerthi', 'Isha', 'Tanvi', 'Madhuri'];
const LAST = ['Sharma', 'Verma', 'Reddy', 'Rao', 'Naidu', 'Iyer', 'Nair', 'Menon', 'Patel', 'Shah', 'Desai', 'Kulkarni', 'Joshi', 'Singh', 'Kaur', 'Gupta', 'Agarwal', 'Banerjee', 'Chatterjee', 'Das', 'Mukherjee', 'Khan', 'Shaikh', 'Pillai', 'Kodati', 'Choudhary', 'Mishra', 'Pandey', 'Yadav', 'Fernandes', 'DSouza', 'Hegde', 'Gowda', 'Bhat', 'Kapoor'];
const STREETS = ['MG Road', 'Station Road', 'Gandhi Nagar', 'Nehru Street', 'Temple Street', 'Main Road', 'Park Avenue', 'Lake View Colony', 'Bank Colony', 'Teachers Colony', 'Ring Road', 'Market Street', 'Church Road', 'Ambedkar Nagar', 'Shivaji Nagar'];
const BUSINESS = ['Technologies', 'Traders', 'Enterprises', 'Solutions', 'Industries', 'Retail', 'Logistics', 'Foods', 'Pharma', 'Textiles'];

/** City, state, GST state code and PIN range (real ranges, so PIN codes look right to address validators). */
export const CITIES = [
  { city: 'Hyderabad', state: 'Telangana', gst: '36', pin: [500001, 500097] },
  { city: 'Bengaluru', state: 'Karnataka', gst: '29', pin: [560001, 560103] },
  { city: 'Mumbai', state: 'Maharashtra', gst: '27', pin: [400001, 400104] },
  { city: 'Pune', state: 'Maharashtra', gst: '27', pin: [411001, 411062] },
  { city: 'New Delhi', state: 'Delhi', gst: '07', pin: [110001, 110096] },
  { city: 'Chennai', state: 'Tamil Nadu', gst: '33', pin: [600001, 600119] },
  { city: 'Coimbatore', state: 'Tamil Nadu', gst: '33', pin: [641001, 641050] },
  { city: 'Kolkata', state: 'West Bengal', gst: '19', pin: [700001, 700156] },
  { city: 'Ahmedabad', state: 'Gujarat', gst: '24', pin: [380001, 380061] },
  { city: 'Jaipur', state: 'Rajasthan', gst: '08', pin: [302001, 302039] },
  { city: 'Lucknow', state: 'Uttar Pradesh', gst: '09', pin: [226001, 226031] },
  { city: 'Kochi', state: 'Kerala', gst: '32', pin: [682001, 682041] },
  { city: 'Bhopal', state: 'Madhya Pradesh', gst: '23', pin: [462001, 462047] },
  { city: 'Indore', state: 'Madhya Pradesh', gst: '23', pin: [452001, 452020] },
  { city: 'Chandigarh', state: 'Chandigarh', gst: '04', pin: [160001, 160036] },
  { city: 'Visakhapatnam', state: 'Andhra Pradesh', gst: '37', pin: [530001, 530053] },
  { city: 'Patna', state: 'Bihar', gst: '10', pin: [800001, 800030] },
  { city: 'Bhubaneswar', state: 'Odisha', gst: '21', pin: [751001, 751031] },
  { city: 'Guwahati', state: 'Assam', gst: '18', pin: [781001, 781040] },
  { city: 'Nagpur', state: 'Maharashtra', gst: '27', pin: [440001, 440037] },
] as const;

/* ---------- records ---------- */

export const FIELDS = {
  full_name: 'Full name',
  gender: 'Gender',
  date_of_birth: 'Date of birth',
  email: 'Email (example.com)',
  mobile: 'Mobile',
  aadhaar: 'Aadhaar',
  pan: 'PAN',
  address: 'Address line',
  city: 'City',
  state: 'State',
  pin_code: 'PIN code',
  bank_name: 'Bank',
  account_number: 'Account number',
  ifsc: 'IFSC',
  upi_id: 'UPI ID',
  company_name: 'Company name',
  gstin: 'GSTIN',
} as const;
export type Field = keyof typeof FIELDS;
export type Row = Partial<Record<Field, string>>;

/** One consistent person: PAN 5th letter matches the surname, GSTIN state matches the address. */
export function person(r: Rng, today = new Date()): Record<Field, string> {
  const female = r() < 0.5;
  const first = pick(r, female ? FIRST_F : FIRST_M);
  const last = pick(r, LAST);
  const place = pick(r, CITIES);
  const bank = pick(r, BANKS);
  const age = int(r, 18, 70);
  const dob = new Date(Date.UTC(today.getUTCFullYear() - age, int(r, 0, 11), int(r, 1, 28)));
  const tag = digits(r, 3);
  const company = `${pick(r, LAST)} ${pick(r, BUSINESS)} Pvt Ltd`;
  return {
    full_name: `${first} ${last}`,
    gender: female ? 'Female' : 'Male',
    date_of_birth: dob.toISOString().slice(0, 10),
    email: `${first}.${last}${tag}@example.com`.toLowerCase(),
    mobile: mobile(r),
    aadhaar: aadhaar(r),
    pan: pan(r, 'P', last[0]),
    address: `${int(r, 1, 999)}-${int(r, 1, 99)}, ${pick(r, STREETS)}`,
    city: place.city,
    state: place.state,
    pin_code: String(int(r, place.pin[0], place.pin[1])),
    bank_name: bank.name,
    account_number: bankAccount(r),
    ifsc: ifsc(r, bank.code),
    upi_id: `${first.toLowerCase()}${tag}@${r() < 0.5 ? bank.upi : pick(r, UPI_APPS)}`,
    company_name: company,
    gstin: gstin(r, place.gst, pan(r, 'C', company[0])),
  };
}

export function generate(count: number, fields: Field[], seed: number, max = MAX_ROWS): Row[] {
  const r = makeRng(seed);
  const n = Math.max(1, Math.min(Math.floor(count) || 1, max));
  return Array.from({ length: n }, () => {
    const p = person(r);
    return Object.fromEntries(fields.map((f) => [f, p[f]])) as Row;
  });
}

/** Free limit per download. Pro raises it (see src/config/testdata-pro.ts). */
export const MAX_ROWS = 1000;

export const isField = (v: string): v is Field => v in FIELDS;

/* ---------- export formats ---------- */

const csvCell = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
const sqlText = (v: string) => `'${v.replace(/'/g, "''")}'`;

export function toCsv(rows: Row[], fields: Field[]): string {
  return [fields.join(','), ...rows.map((row) => fields.map((f) => csvCell(row[f] ?? '')).join(','))].join('\n') + '\n';
}

export const toJson = (rows: Row[]) => JSON.stringify(rows, null, 2) + '\n';

export function toSql(rows: Row[], fields: Field[], table = 'test_users'): string {
  const t = table.replace(/[^A-Za-z0-9_]/g, '') || 'test_users';
  return rows.map((row) => `INSERT INTO ${t} (${fields.join(', ')}) VALUES (${fields.map((f) => sqlText(row[f] ?? '')).join(', ')});`).join('\n') + '\n';
}
