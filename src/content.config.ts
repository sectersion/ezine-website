import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    title: z.string(),
    dek: z.string(),
    section: z.string(),
    readMinutes: z.number().int().positive(),
    date: z.coerce.date(),
    order: z.number().int().positive(),
    author: z.string().default('Staff writer'),
    notes: z.array(z.string()).default([]),
    image: z.string().optional(),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    blurb: z.string(),
    order: z.number().int().positive(),
    placeholder: z.boolean().default(true),
    image: z.string().optional(),
  }),
});

export const collections = { stories, team };
