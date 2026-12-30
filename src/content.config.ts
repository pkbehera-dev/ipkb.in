import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsSchema } from '@astrojs/starlight/schema';

// Universal 7-field schema locked strictly on Directory YAML files ONLY
const directoryPlatformSchema = z.enum([
  'Android',
  'Windows',
  'Linux',
  'macOS',
  'Web',
  'CLI / Termux',
]);

const directoryEntrySchema = z.object({
  name: z.string().min(1),
  url: z.string().min(1),
  description: z.string().min(1),
  platforms: z.array(directoryPlatformSchema).min(1),
  license: z.enum(['Open Source', 'Source-Available', 'Freeware', 'Freemium']),
  ads: z.enum(['Ad-Free', 'Has Ads']),
  account: z.enum(['No Account', 'Optional', 'Required']),
  offline: z.enum(['Offline-First', 'Partial', 'Online Only']),
  cost: z.enum(['Free (₹0)', 'Free Tier + Paid', 'One-Time']),
  verified: z.coerce.date(),
});

const directoryGroupSchema = z.object({
  title: z.string().min(1),
  note: z.string().optional(),
  entries: z.array(directoryEntrySchema).min(1),
});

const alternativesRowSchema = z.object({
  insteadOf: z.string().min(1),
  try: z.string().min(1),
  url: z.string().min(1),
  extra: z.array(z.object({ name: z.string().min(1), url: z.string().min(1) })).optional(),
  why: z.string().min(1),
});

const alternativesGroupSchema = z.object({
  title: z.string().min(1),
  rows: z.array(alternativesRowSchema).min(1),
});

export const collections = {
  docs: defineCollection({
    loader: glob({
      base: './docs',
      pattern: ['**/*.{md,mdx}', '!**/_*'],
    }),
    schema: docsSchema({
      extend: z
        .object({
          // Guides & Apps keep free-form lowercase tags (capped at 4)
          tags: z
            .array(z.string().min(1))
            .max(4, 'Maximum 4 tags allowed on guides and apps.')
            .optional(),
          category: z
            .enum(['start', 'directory', 'guide', 'app', 'contribute', 'meta'])
            .optional(),
          author: z.string().min(1).optional(),
          updated: z.coerce.date().optional(),
          featured: z.boolean().optional(),
          version: z.string().optional(),
          platform: z.string().optional(),
          license: z.string().optional(),
          status: z.enum(['active', 'beta', 'planned', 'archived']).optional(),
        })
        .superRefine((data, ctx) => {
          const isIndividualGuide =
            data.category === 'guide' && data.sidebar?.order === undefined;
          if (isIndividualGuide) {
            if (!data.author) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['author'],
                message: 'Every individual guide must include `author` (contributor name).',
              });
            }
            if (!data.updated) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['updated'],
                message: 'Every individual guide must include `updated` (YYYY-MM-DD).',
              });
            }
          }
        }),
    }),
  }),
  directoryData: defineCollection({
    loader: glob({
      base: './docs/directory/data',
      pattern: '*.yaml',
    }),
    schema: z.discriminatedUnion('kind', [
      z.object({
        kind: z.literal('tools'),
        order: z.number(),
        groups: z.array(directoryGroupSchema).min(1),
      }),
      z.object({
        kind: z.literal('alternatives'),
        order: z.number(),
        groups: z.array(alternativesGroupSchema).min(1),
      }),
    ]),
  }),
};
