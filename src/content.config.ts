import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, TIME_ZONE } from './consts';

// Pages CMS salva l'ora locale senza fuso ("2026-12-02T14:03"): va letta come ora italiana, non UTC.
function localToUtc(value: unknown) {
	if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(value)) return value;
	const asUtc = new Date(`${value}Z`);
	const offset = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, timeZoneName: 'longOffset' })
		.formatToParts(asUtc)
		.find((p) => p.type === 'timeZoneName')!
		.value.match(/([+-])(\d{2}):(\d{2})/);
	if (!offset) return asUtc;
	const minutes = (offset[1] === '-' ? -1 : 1) * (Number(offset[2]) * 60 + Number(offset[3]));
	return new Date(asUtc.getTime() - minutes * 60_000);
}

type CategorySlug = (typeof CATEGORIES)[number]['slug'];
const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];

const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		date: z.preprocess(localToUtc, z.coerce.date()),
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
