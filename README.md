# Soulaiman Hamdan — Portfolio

A React + TypeScript portfolio built with Vite and Tailwind CSS. It is a static, single-page site with responsive layouts, a permanent dark theme with blue accents and an expandable HackSpace case study.

## Run locally

Requires Node.js 22.12+ (or a compatible newer version).

```sh
npm ci
npm run dev
```

## Validate

```sh
npm run typecheck
npm run build
npm run preview
```

## Personalise before publishing

Edit `src/data/portfolio.ts`:

- Confirm the public introduction, projects, skills and internship availability.
- Add your professional email address to `profile.email`, if you want it published.
- Place your final PDF CV in `public/` and set `profile.cvUrl` (e.g. `/cv.pdf`).
- Confirm your GitHub and LinkedIn links.
- Verify every project description reflects your own work. The HackSpace diagram is a simplified conceptual overview, not an exact deployment topology.

## Deploy to Vercel

1. Create a repository on your GitHub account and push this source code.
2. Sign into Vercel, choose **Add New Project** and import that repository.
3. Select Vite; use `npm run build` for the build command and `dist` for output.
4. Deploy and review the generated URL. Later pushes to the production branch can trigger new deployments automatically.

No backend, secrets or environment variables are required.

## Suggested next iteration

Add an approved CV, real project screenshots, verified links to additional projects, and a custom domain if desired.
