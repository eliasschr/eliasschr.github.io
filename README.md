# Elias Schröder Portfolio

Personal portfolio built with Astro, TypeScript, and modern CSS. The site is fully static and designed for GitHub Pages with optional custom-domain support.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Content

Most editable content lives in:

- `src/data/site.ts`
- `src/data/projects.ts`
- `src/data/creative.ts`

Images can be added under:

- `public/images/work/`
- `public/images/creative/`

The current design uses neutral placeholder compositions until real imagery is added.

## Custom Domain

No existing `CNAME` file was present in this repository or its Git history during the cleanup. To enable a custom domain, create:

```text
public/CNAME
```

Then put the bare domain inside, for example:

```text
example.com
```

Astro copies `public/CNAME` into `dist/` during the build, so GitHub Pages receives the domain configuration automatically.

## GitHub Pages Deployment

The workflow in `.github/workflows/deploy.yml` builds the static Astro site and deploys `dist/` to GitHub Pages.

For a custom canonical URL, add a repository variable named `SITE_URL`, for example:

```text
https://example.com
```
