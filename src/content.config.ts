import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
		}),
});

const projects = defineCollection({
	// Load Markdown and MDX files in the `src/content/projects/` directory.
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			name: z.string(),
			tagline: z.string(),
			status: z.enum(['Live', 'Beta', 'In Development', 'Archived']).default('Live'),
			platform: z.array(z.string()).default(['Web']),
			pricing: z.string().default('Free'),
			featured: z.boolean().default(false),
			order: z.number().default(99),
			coverImage: z.optional(image()),
			gallery: z.array(image()).optional(),
			features: z.array(z.string()).default([]),
			storeUrl: z.string().url().optional(),
			repoUrl: z.string().url().optional(),
			demoUrl: z.string().url().optional(),
		}),
});

export const collections = { blog, projects };