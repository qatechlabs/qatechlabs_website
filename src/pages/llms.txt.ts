/**
 * /llms.txt: a plain-text summary of the site for AI assistants (ChatGPT, Claude, Perplexity),
 * following the llmstxt.org layout. Built from the same course and blog data as the pages.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, formatPrice } from '../config/site';

export const GET: APIRoute = async () => {
  const courses = (await getCollection('courses')).sort((a, b) => a.data.order - b.data.order);
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const u = (p: string) => `${site.url}${p}`;
  const text = `# ${site.name}

> ${site.name} runs live online software testing and test automation courses taught by ${site.founder}, and publishes a free QA library. Classes are live (not pre-recorded), in English, priced in Indian Rupees, and open to learners in any country.

- Trainer: ${site.founder}, 9+ years in enterprise test automation. ${u('/about')}
- Format: live online classes in small batches, every session recorded, weekly code review, mock interview included.
- Before paying: a free demo class. Full refund if you ask before your third live class; after that, no refund, except for serious illness or if we cannot deliver the course. ${u('/refund-policy')}
- Payment: full fee, or 60% at enrolment and 40% within 10 days after regular classes start.
- Contact: ${site.email}, WhatsApp ${site.phone}. ${u('/contact')}

## Courses

${courses.map((c) => `- [${c.data.title}](${u(`/courses/${c.id}`)}): ${c.data.duration.replace(/, live$/, '')}, ${c.data.hours} hours, ${formatPrice(c.data.price)}. ${c.data.level}. ${c.data.summary}`).join('\n')}

## Demo dates and batches

- [Demo dates and batch rules](${u('/batches')})

## Free resources

- [QA Library](${u('/library')}): search-first library of software testing and AI-for-QA answers
- [Glossary](${u('/library/glossary')}): software testing terms explained
- [Interview questions](${u('/library/questions')}): QA and SDET interview questions with answers
- [Resources](${u('/resources')}): guides, cheat sheets and templates
- [Indian test data generator](${u('/tools/indian-test-data-generator')}): free fake Aadhaar, PAN, GSTIN, UPI and address data for testing
- [Interview practice](${site.interviewUrl})

## Articles

${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}`)}): ${p.data.description}`).join('\n')}
`;
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
