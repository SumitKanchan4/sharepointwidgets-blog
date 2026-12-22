## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Maintainer & SEO Notes

- **Build format (`build.format: 'file'`)**: Set in `astro.config.mjs` to preserve all 69 migrated Blogger `.html` permalinks (`/YYYY/MM/<slug>.html`).
- **Internal links**: Page routes (`/blog`, `/projects`, `/about`, `/projects/<slug>`) must **not** use trailing slashes, or they 404 on GitHub Pages. Blog post links use their exact `.html` permalink.
- **Duplicate URL prevention**: `src/pages/blog/[...slug].astro` generates lightweight redirect stubs (`rel="canonical"` + 0s `meta refresh`) pointing to `/YYYY/MM/<slug>.html` and is excluded from `sitemap-0.xml` in `astro.config.mjs`.
- **Sitemap, RSS & Robots**: `public/robots.txt` points to `sitemap-index.xml` (75 canonical URLs). `src/pages/rss.xml.js` emits exact Blogger `.html` permalinks sorted newest-first.
- **Metadata & Schema**: `src/pages/[...slug].astro` and `src/layouts/BlogPost.astro` auto-extract excerpts when `description === title`, pick the first post image for `og:image`, and emit `BlogPosting` JSON-LD schema.
- **Analytics**: GA4 (`G-QJM0TN70W7`) is in `src/components/BaseHead.astro`, gated by `import.meta.env.PROD`.
- **Search**: `npm run build` runs `astro build && npx pagefind --site dist` to rebuild the client-side search index.
- **Content collections**: Blog posts live in `src/content/blog/` and projects in `src/content/projects/` (schemas in `src/content.config.ts`).
- **Deployment**: Pushing to `main` deploys to GitHub Pages.
