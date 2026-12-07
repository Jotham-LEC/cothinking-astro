// jothamlim.com's collections: the shared pieces (the base fields, the seo
// block, the loader) from garden/content.ts; the enums from site.config.ts.
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { base, dated, loader } from '@garden/content.ts';
import { outlets, site } from './site.config.ts';

const pages = defineCollection({
  loader: loader('pages'),
  schema: ({ image }) =>
    z
      .object({
        ...base(image),
        order: z.number().int(),
      })
      .strict(),
});

const essays = defineCollection({
  loader: loader('essays'),
  schema: ({ image }) => z.object({ ...base(image), ...dated }).strict(),
});

// A note's type is `photo` when it shows a picture or video, else `text` (site.config.ts `types`).
const notes = defineCollection({
  loader: loader('notes'),
  schema: ({ image }) =>
    z
      .object({ ...base(image), ...dated, type: z.enum(Object.keys(site.collections.notes.types)).default('text') })
      .strict(),
});

// The portfolio. `role` is what I did, `client` who it was for, and `ai` whether AI helped make it
// (`none` says it did not; unset says nothing): components/ProjectFacts.astro prints them.
const projects = defineCollection({
  loader: loader('projects'),
  schema: ({ image }) =>
    z
      .object({
        ...base(image),
        ...dated,
        category: z.enum(Object.keys(site.collections.projects.categories)),
        order: z.number().int().optional(),
        role: z.string().optional(),
        client: z.string().optional(),
        ai: z.enum(['assisted', 'none']).optional(),
      })
      .strict(),
});

const publications = defineCollection({
  loader: loader('publications'),
  schema: ({ image }) => z.object({ ...base(image), ...dated, outlet: z.enum(Object.keys(outlets)) }).strict(),
});

export const collections = { pages, essays, notes, projects, publications };
