import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    coverImage: z.string().optional(),
    category: z.enum(['tech', 'life']).default('tech'),
    author: z.string().default('Rost Khaniukov'),
    mathjax: z.boolean().default(false),
    draft: z.boolean().default(false),
    /** Difficulty labels shown in the post header as ●●○ (1–3) */
    mathLevel: z.number().int().min(1).max(3).optional(),
    infraLevel: z.number().int().min(1).max(3).optional(),
    /** "You'll need:" line in the post header */
    prerequisites: z.array(z.string()).default([]),
    /** "The uni part" card under the header: which course this knowledge comes from */
    course: z.string().optional(),
    /** Shown after the course name in lighter text, e.g. "usually the first or second year" */
    courseNote: z.string().optional(),
    /** Rows of the card: what the course taught → what it explains at work */
    syllabus: z.array(z.object({ learned: z.string(), applied: z.string() })).default([]),
    /** "Next:" link at the end of the post. Omit `slug` for a topic that isn't published yet. */
    next: z.object({ title: z.string(), slug: z.string().optional() }).optional(),
  }),
});

const trips = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/trips' }),
  schema: z.object({
    title: z.string(),
    place: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    heroImage: z.string(),
    gallery: z.array(z.string()).default([]),
    circlePhotos: z.array(z.string()).default([]),
    highlights: z.array(z.string()).default([]),
  }),
});

export const collections = { blog, trips };
