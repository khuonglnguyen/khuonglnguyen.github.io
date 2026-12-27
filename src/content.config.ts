import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    tagline: z.string(),
    /** Square app icon without rounded corners; the page rounds them. */
    icon: image(),
    /** GitHub repo as "owner/name". Version and download link come from its latest release. */
    repo: z.string().optional(),
    /** The download is `public/downloads/<id>-<version>.apk` in this repo, for apps whose own repo is private. */
    hosted: z.boolean().default(false),
    /** File extension of the release asset to offer as the download. */
    asset: z.string().default('.apk'),
    /** What the download runs on, e.g. "Android". */
    platform: z.string(),
    /** Platforms that are planned but not released yet. */
    comingSoon: z.array(z.string()).default([]),
    requires: z.string(),
    order: z.number().default(0),
    features: z.array(z.object({ title: z.string(), text: z.string() })),
    note: z.string().optional(),
  }).refine((p) => p.hosted !== Boolean(p.repo), 'Give either `repo` or `hosted: true`'),
});

export const collections = { products };
