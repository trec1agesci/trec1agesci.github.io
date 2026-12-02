import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './consts';

type CategorySlug = (typeof CATEGORIES)[number]['slug'];
const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];

const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		description: z.string().max(160).optional(),
		draft: z.boolean().default(false),
		categories: z.array(z.enum(CATEGORY_SLUGS)).default([]),
		coverImage: z.string().startsWith('/').optional(),
	}),
});

const pages = defineCollection({
	loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string().max(200).optional(),
		date: z.coerce.date(),
	}),
});

export const collections = { posts, pages };
