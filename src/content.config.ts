import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      sector: z.string(),
      year: z.union([z.number(), z.string()]),
      summary: z.string().max(180),
      services: z.array(z.string()),
      logo: image().optional(),
      challenge: z.string(),
    solution: z.string(),
    deliverables: z.array(z.string()),
    metrics: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    testimonial: z
      .object({
        quote: z.string(),
        author: z.string(),
        role: z.string(),
        verified: z.boolean().default(false),
      })
      .optional(),
    stack: z.array(z.string()).default([]),
    url: z.url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
      permissionToPublish: z.boolean(),
      draft: z.boolean().default(false),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(65),
    description: z.string().min(120).max(165),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Santiago Dorado Melo'),
    authorRole: z.string().default('Líder de Desarrollo · Orbecore'),
    quickAnswer: z.string(),
    tags: z.array(z.string()).default([]),
    relatedService: z.string().default('/servicios/'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { portfolio, blog };
