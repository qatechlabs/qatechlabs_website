import type { QA } from './types';
const files = import.meta.glob<{ interview: Record<string, QA[]> }>('./*.ts', { eager: true });
/** Interview questions for a course, keyed by day title. */
export const interviewFor = (courseId: string): Record<string, QA[]> => files[`./${courseId}.ts`]?.interview ?? {};
export type { QA };
