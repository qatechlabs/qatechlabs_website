/** One glossary entry: the term, its subject, a plain-English answer, and other words people search for it by. */
export type Term = [term: string, subject: Subject, answer: string, also?: string];
export type Subject = 'Fundamentals' | 'Test design' | 'Process' | 'Automation' | 'Playwright' | 'Selenium' | 'API' | 'Database' | 'Performance' | 'Security' | 'Mobile' | 'CI/CD' | 'AI for QA' | 'Cypress' | 'Python' | 'ISTQB';
