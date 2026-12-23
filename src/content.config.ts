import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    /** Search title (what people type into Google), without the " | QA Tech Labs" suffix. */
    seoTitle: z.string().optional(),
    summary: z.string(),
    level: z.enum(['Beginner', 'Intermediate', 'Advanced', 'All levels']),
    duration: z.string(),
    price: z.number(),
    originalPrice: z.number().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    tools: z.array(z.string()),
    outcomes: z.array(z.string()),
    paymentLink: z.string().default(''),
    icon: z.string().default('flask'),
    sessions: z.number(),
    hours: z.number(),
    schedule: z.string(),
    modules: z.array(z.object({ title: z.string(), hours: z.number(), topics: z.array(z.string()) })),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string().default('Karthik Kodati'),
    topic: z.string(),
    readingTime: z.string().default('5 min read'),
    draft: z.boolean().default(false),
    /** Posts written by learners and the QA community via /blog/write. */
    community: z.boolean().default(false),
    authorRole: z.string().optional(),
    authorLink: z.string().optional(),
    /** Step-by-step guides only: shows the post on the homepage with this 16:9 image, from public/.
     *  `clip` is a short silent loop that plays over the image. `videoLength` (e.g. "1:53") adds a
     *  play badge, for guides with a demo video. */
    guide: z.object({ thumb: z.string(), clip: z.string().optional(), videoLength: z.string().optional() }).optional(),
    /** A long video on YouTube, shown at the top with links to its parts. `youtube` is the video ID; leave it
     *  empty until the video is public and the player stays hidden. Each chapter `id` is a heading's anchor. */
    video: z.object({
      youtube: z.string().default(''), length: z.string(), iso: z.string(), poster: z.string(), note: z.string().optional(),
      chapters: z.array(z.object({ at: z.string(), title: z.string(), id: z.string() })),
    }).optional(),
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum(['Cheat sheet', 'Template', 'Checklist', 'Starter project', 'Question bank', 'Ebook', 'Guide', 'Challenge']),
    /** Shown on premium resources as the table of contents before purchase. */
    contents: z.array(z.string()).default([]),
    pages: z.number().optional(),
    /** Extra file delivered with a premium resource, in private/resources/ (e.g. a .zip). */
    bundle: z.string().optional(),
    access: z.enum(['free', 'paid']),
    price: z.number().optional(),
    link: z.string().default(''),
    topic: z.string(),
    /** Challenges only: difficulty shown on the card. */
    level: z.enum(['Beginner', 'Intermediate', 'Advanced']).optional(),
  }),
});

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Library track tag: Manual, Automation, Selenium, API, Database, Performance, AI for QA, Build with AI, Career. */
    track: z.string(),
    order: z.number().default(99),
    minutes: z.number().default(5),
    /** Build guides only: how long the build takes, e.g. "about 2 hours". Also turns on the step list. */
    buildTime: z.string().optional(),
  }),
});

export const collections = { courses, blog, resources, lessons };
