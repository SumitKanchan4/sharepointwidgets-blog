export type ProjectStatus = 'Live' | 'In Development' | 'Prototype';

export interface Project {
	name: string;
	tagline: string;
	url: string;
	status: ProjectStatus;
	tags: string[];
	featured?: boolean;
}

export const projects: Project[] = [
	{
		name: 'SecurePhotos',
		tagline:
			'Offline, portable photo and memory manager built to run directly from an external drive across PCs with CPU and GPU support.',
		url: 'https://github.com/SumitKanchan4/SecurePhotos',
		status: 'Live',
		tags: ['Local-First', 'Portable', 'Python'],
		featured: true,
	},
	{
		name: 'KoshVault',
		tagline:
			'Offline-first, SQLCipher-encrypted Android personal finance app with deterministic SMS/Gmail parsing and portfolio analytics.',
		url: 'https://github.com/SumitKanchan4/kosh-vault',
		status: 'In Development',
		tags: ['Android', 'SQLCipher', 'Privacy'],
		featured: true,
	},
	{
		name: 'BolBuddy',
		tagline:
			'Interactive learning companion for classes, dictation, tables, and poems using speech recognition, OCR capture, and audio feedback.',
		url: 'https://github.com/SumitKanchan4',
		status: 'Prototype',
		tags: ['EdTech', 'Speech', 'OCR'],
		featured: true,
	},
	{
		name: 'DeskBuddy',
		tagline:
			'Productivity assistant built to streamline daily desk workflows and local automation.',
		url: 'https://github.com/SumitKanchan4',
		status: 'In Development',
		tags: ['Automation', 'Productivity'],
	},
	{
		name: 'SharePoint Widgets',
		tagline:
			'Technical knowledge base of 69+ articles migrated from Blogger to Astro and GitHub Pages with full legacy URL preservation.',
		url: 'https://github.com/SumitKanchan4/sharepointwidgets-blog',
		status: 'Live',
		tags: ['Astro', 'GitHub Pages'],
	},
];