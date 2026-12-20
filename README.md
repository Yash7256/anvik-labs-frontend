# Anvik Labs

Single-page marketing site for Anvik Labs, built with React, Vite, and Tailwind CSS.

## Local development

```bash
npm install
npm run dev      # start the dev server
npm run lint     # run oxlint
npm run build    # production build to dist/
npm run preview  # preview the production build
```

Requires Node.js 26.x (declared in `package.json` and used by Vercel).

## Deploying to Vercel

The project is pre-configured for Vercel through `vercel.json`:

- Framework preset: Vite
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`
- SPA fallback rewrite to `/index.html`
- Immutable long-term caching for hashed files in `/assets`
- Basic security headers (`nosniff`, `SAMEORIGIN`, strict referrer policy, restricted device permissions)

### Git integration (recommended)

1. Push this repository to GitHub/GitLab/Bitbucket.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected Vite settings (they match `vercel.json`) and deploy.
4. Every push to `main` deploys to production; other branches get preview deployments.

### Vercel CLI

```bash
npm install -g vercel
vercel link      # link this folder to a Vercel project
vercel           # preview deployment
vercel --prod    # production deployment
```

## Launch placeholders

These values are intentionally placeholders and need real details before a public launch:

- Founder name/photo: `siteConfig.founder` in `src/lib/site.ts` and `public/ananya.jpg`
- Booking email: `CALL_EMAIL` in `src/components/Booking.jsx` (`hello@example.com`)
- Footer contact, social, Terms of Service, and Privacy Policy links in `src/components/SiteFooter.jsx`
- Social profile URLs: `siteConfig.social` in `src/lib/site.ts` (currently `null`, so links are hidden)
