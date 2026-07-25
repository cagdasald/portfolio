import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * The writing collection.
 *
 * `loader` tells Astro where the files are.
 *
 * `schema` is the important part: every post is validated against it at build
 * time. A missing title, a malformed date or a description that is too long
 * fails the build with the offending file named. A broken post can never
 * reach production, because it can never be built.
 */
const writing = defineCollection({
  loader: glob({
    base: './src/content/writing',
    pattern: '**/*.{md,mdx}',
  }),
  schema: z.object({
    title: z.string().min(8).max(90),

    // shown in the list, in RSS, and as the meta description
    description: z.string().min(30).max(200),

    // `coerce` turns the plain "2026-08-14" in the file into a real Date
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),

    // drafts render locally but are dropped from the production build
    draft: z.boolean().default(false),

    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { writing };

