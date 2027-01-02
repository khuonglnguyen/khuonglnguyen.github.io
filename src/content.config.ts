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
    /** Nothing to download yet: the page says so instead of offering a file. */
    inDevelopment: z.boolean().default(false),
    /** File extension of the release asset to offer as the download. */
    asset: z.string().default('.apk'),
    /** What the download runs on, e.g. "Android". */
    platform: z.string(),
    /** Platforms that are planned but not released yet. */
    comingSoon: z.array(z.string()).default([]),
    requires: z.string(),
    /** Package name and requirements of the Ubuntu version in this site's APT repository, `public/apt`. */
    apt: z.object({ package: z.string(), requires: z.string() }).optional(),
    /** Requirements of the macOS version, which is `public/downloads/<id>-macos-<version>.dmg` in this repo. */
    macos: z.object({ requires: z.string() }).optional(),
    /** A portrait video next to the description: a file in public/, and the picture shown until it plays. */
    clip: z.object({ file: z.string(), poster: image(), alt: z.string() }).optional(),
    /** Real screenshots, shown under the description. Portrait ones stand side by side when all of them are. */
    screens: z.array(z.object({ image: image(), alt: z.string(), caption: z.string() })).default([]),
    order: z.number().default(0),
    features: z.array(z.object({ title: z.string(), text: z.string() })),
    note: z.string().optional(),
  }).refine((p) => [p.hosted, Boolean(p.repo), p.inDevelopment].filter(Boolean).length === 1, 'Give one of `repo`, `hosted: true` or `inDevelopment: true`'),
});

export const collections = { products };
