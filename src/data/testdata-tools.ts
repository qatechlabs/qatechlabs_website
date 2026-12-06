import type { Field } from '../lib/testdata/india';

export interface TestDataTool {
  slug: string;
  /** Short name for links. */
  name: string;
  h1: string;
  seoTitle: string;
  description: string;
  intro: string;
  preset: Field[];
  /** The format, part by part. */
  format: [part: string, meaning: string][];
  faq: [q: string, a: string][];
}

export const MAIN_TOOL = '/tools/indian-test-data-generator';

export const tools: TestDataTool[] = [
  {
    slug: 'aadhaar-number-generator',
    name: 'Aadhaar test numbers',
    h1: 'Aadhaar number generator for testing',
    seoTitle: 'Aadhaar Number Generator for Software Testing (Valid Checksum) | QA Tech Labs',
    description: 'Generate fake Aadhaar numbers that pass the Verhoeff checksum, for testing forms, KYC flows and databases. Free, in your browser, CSV, JSON or SQL.',
    intro: 'Make fake 12-digit Aadhaar numbers that pass the same checks a real KYC form runs, so you can test sign-up, KYC and masking without using anyone’s real number.',
    preset: ['full_name', 'date_of_birth', 'gender', 'aadhaar', 'mobile'],
    format: [
      ['12 digits', 'Often shown as 3 groups of 4, like 2345 6789 0123.'],
      ['First digit 2 to 9', 'Numbers starting with 0 or 1 are not issued, so validators reject them.'],
      ['Last digit', 'A Verhoeff check digit worked out from the first 11 digits. It catches any single mistyped digit and most swapped pairs.'],
    ],
    faq: [
      ['Are these real Aadhaar numbers?', 'No. They are random numbers with a correct check digit. Because they only follow the public format, one could match a real number by chance, so use them in test systems only and never for identity.'],
      ['Why does my form reject a random 12-digit number?', 'Most forms check the Verhoeff digit. A random number fails about 9 times in 10. The numbers here always pass.'],
      ['How should Aadhaar appear in a test database?', 'Never as a real customer’s number. Use generated numbers like these, and test that the app shows only the last 4 digits (XXXX XXXX 1234).'],
    ],
  },
  {
    slug: 'pan-number-generator',
    name: 'PAN test numbers',
    h1: 'PAN number generator for testing',
    seoTitle: 'PAN Card Number Generator for Testing (Correct Format) | QA Tech Labs',
    description: 'Generate fake PAN numbers in the correct AAAPA1234A format, with the right holder type and surname letter. Free test data in CSV, JSON or SQL.',
    intro: 'Make fake PAN numbers in the exact format the Income Tax Department uses, matched to the person’s surname, for testing KYC, payroll and tax screens.',
    preset: ['full_name', 'pan', 'date_of_birth', 'email', 'mobile'],
    format: [
      ['Letters 1 to 3', 'A random series, AAA to ZZZ.'],
      ['Letter 4', 'Holder type: P person, C company, H Hindu undivided family, F firm, A association of persons, T trust, B body of individuals, L local authority, J artificial juridical person, G government.'],
      ['Letter 5', 'First letter of the surname for a person, or of the name for others. The generator matches it to the generated surname.'],
      ['Digits 6 to 9', 'A number from 0001 to 9999.'],
      ['Letter 10', 'A check letter.'],
    ],
    faq: [
      ['Will these PAN numbers pass a format check?', 'Yes. They match the standard pattern ^[A-Z]{3}[PCHFATBLJG][A-Z][0-9]{4}[A-Z]$ and the 5th letter matches the surname.'],
      ['Will they pass a live PAN verification API?', 'No, and they should not. Live checks look the number up with the tax department. Mock that service in tests instead of calling it.'],
      ['Can I generate company PANs?', 'Yes. Pick Company name and GSTIN: the GSTIN contains a company PAN with C as the 4th letter.'],
    ],
  },
  {
    slug: 'gstin-generator',
    name: 'GSTIN test numbers',
    h1: 'GSTIN generator for testing',
    seoTitle: 'GSTIN Generator for Testing (Valid Check Digit and State Code) | QA Tech Labs',
    description: 'Generate fake 15-character GSTINs with a valid check character and the right state code for the address. Free test data for invoicing and ERP testing.',
    intro: 'Make fake GST numbers with a correct check character, where the state code matches the company’s address, for testing invoices, ERP and e-commerce checkout.',
    preset: ['company_name', 'gstin', 'address', 'city', 'state', 'pin_code'],
    format: [
      ['Characters 1 and 2', 'State code, for example 36 Telangana, 29 Karnataka, 27 Maharashtra. It matches the generated address.'],
      ['Characters 3 to 12', 'The business’s PAN.'],
      ['Character 13', 'Entity number: 1 for the first registration in that state, then 2 to 9 and A to Z.'],
      ['Character 14', 'Z by default.'],
      ['Character 15', 'Check character worked out from the first 14 characters (mod 36).'],
    ],
    faq: [
      ['Do these GSTINs pass the check-digit test?', 'Yes. Every generated GSTIN passes the standard mod-36 check that billing and ERP systems run.'],
      ['Will they show up on the GST portal?', 'No. They are not registered. Mock the GST verification service in your tests.'],
      ['Why match the state code to the address?', 'Tax rules depend on it (CGST and SGST within a state, IGST across states), so mismatched test data hides real bugs.'],
    ],
  },
  {
    slug: 'upi-ifsc-test-data-generator',
    name: 'UPI and bank test data',
    h1: 'UPI ID, IFSC and bank account generator for testing',
    seoTitle: 'Fake UPI ID, IFSC and Bank Account Generator for Testing | QA Tech Labs',
    description: 'Generate fake UPI IDs, IFSC codes and bank account numbers in the right formats for testing payments, payouts and refunds. Free, in your browser.',
    intro: 'Make realistic bank details for testing payment, payout and refund flows: UPI IDs, IFSC codes from major banks and account numbers of the right length.',
    preset: ['full_name', 'bank_name', 'account_number', 'ifsc', 'upi_id', 'mobile'],
    format: [
      ['IFSC', '11 characters: a 4-letter bank code (SBIN, HDFC, ICIC ...), a 0, then a 6-character branch code.'],
      ['UPI ID', 'name@handle, where the handle belongs to the bank or app (oksbi, okhdfcbank, ybl, paytm ...).'],
      ['Account number', '11 to 16 digits here. Indian banks use 9 to 18 digits depending on the bank.'],
    ],
    faq: [
      ['Can I send money to these UPI IDs?', 'No. Use them only in test and sandbox systems. Payment gateways such as Razorpay give their own test UPI IDs for sandbox payments.'],
      ['Are the IFSC codes real branches?', 'The bank codes are real; the branch part is random, so a code may or may not match a real branch. Mock IFSC lookups in tests.'],
      ['Why test with Indian formats at all?', 'Validation, masking and formatting bugs often only show with real-looking data, such as an 18-digit account number breaking a 16-character column.'],
    ],
  },
];
