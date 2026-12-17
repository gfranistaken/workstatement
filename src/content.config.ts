import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    eyebrow: z.string().default('Practitioner Guide'),
    order: z.number().default(1),
    prevTitle: z.string().optional(),
    prevHref: z.string().optional(),
    nextTitle: z.string().optional(),
    nextHref: z.string().optional(),
  }),
});

const templates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/templates' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    description: z.string(),
    archetypeCode: z.string(),
    category: z.string(),
    format: z.enum(['SOO', 'SOW', 'PWS']),
    groupSlug: z.string(),
    contractTypes: z.string(),
    typicalLength: z.string(),
    hasWbs: z.boolean().default(true),
    hasDeliverables: z.boolean().default(true),
    hasPrs: z.boolean().default(false),
    editionLabel: z.string().optional(),
    order: z.number().default(1),
  }),
});

export const collections = { guides, templates };
