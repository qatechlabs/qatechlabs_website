import type { Term, Subject } from './types';
import { core } from './core';
import { automation } from './automation';
import { ai } from './ai';
import { more } from './more';

export const slugOf = (s: string) => s.toLowerCase().replace(/\(([^)]*)\)/g, ' $1 ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const glossary = [...core, ...automation, ...ai, ...more]
  .map(([term, subject, answer, also = '']) => ({ term, subject, answer, also, slug: slugOf(term) }))
  .sort((a, b) => a.term.localeCompare(b.term));
export type GlossaryEntry = (typeof glossary)[number];
export type { Term, Subject };
