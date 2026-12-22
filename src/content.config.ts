import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().optional(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			permalink: z.string().optional(),
			categories: z.array(z.string()).optional(),
		}),
});

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		name: z.string(),
		tagline: z.string(),
		status: z.enum(['Live', 'Beta', 'In Development', 'Archived']),
		pricing: z.string().optional(),
		featured: z.boolean().default(false),
		order: z.number().default(99),
		repoUrl: z.string().url().optional(),
		storeUrl: z.string().url().optional(),
		coverImage: z.string().optional(),
		gallery: z
			.array(
				z.object({
					src: z.string(),
					alt: z.string(),
				})
			)
			.optional(),
		stack: z.array(z.string()).optional(),
	}),
});

export const collections = { blog, projects };