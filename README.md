# Elias Schroder Portfolio (GitHub Pages)

Modern portfolio website for software projects, media technology work, photography, and video.

## Stack

- Vite
- React + TypeScript
- Clean custom CSS (no heavy UI dependencies)

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production files are generated in `dist/`.

## Deploy to GitHub Pages

1. Build the project:

```bash
npm run build
```

2. Deploy the `dist/` folder to GitHub Pages using your preferred method:
- GitHub Actions workflow
- `gh-pages` branch deployment
- Manual upload to Pages source branch

3. Base path note:
- In `vite.config.ts`, `base` uses `VITE_BASE_PATH`.
- For user page repos like `username.github.io`, use `/`.
- For project repos like `my-portfolio`, set `VITE_BASE_PATH=/my-portfolio/` during build.

Example:

```bash
VITE_BASE_PATH=/my-portfolio/ npm run build
```

## Content Editing

Update content without touching layout components:

- Project and fallback data: `src/data/projects.ts`
- Site profile and contacts: `src/data/site.ts`
- Photo gallery data: `src/data/photos.ts`
- Video portfolio data: `src/data/videos.ts`

## GitHub Repositories Source

- The site fetches public repositories from `https://api.github.com/users/<username>/repos`.
- No token is required.
- If API calls fail or are rate-limited, the UI automatically falls back to local project data.

## Portfolio Assets

Place your real assets here:

- `public/portfolio/photos/`
- `public/portfolio/thumbnails/`
- `public/portfolio/videos/` (optional metadata/support files, not large binaries)
- `public/og/og-placeholder.jpg` (replace with a real social preview image)

Notes:
- Keep large video files external (YouTube/Vimeo/hosted links) instead of committing them to the repo.
- Replace placeholder file names in data files with your real paths.
