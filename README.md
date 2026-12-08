# OmniTech

OmniTech is a responsive landing page for a digital product studio. It uses Next.js App Router, TypeScript, Tailwind CSS, Three.js, Motion, and self-hosted Google Fonts.

## Requirements

- Node.js 22 or newer
- npm

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project checks

Run each check locally before opening a pull request:

```bash
npm run typecheck
npm run lint
npm run build
```

`typecheck` runs the TypeScript compiler without emitting files. `lint` runs ESLint. `build` creates the optimized Next.js production build.

## GitHub Actions

The workflow at `.github/workflows/ci-cd.yml` runs on pushes, pull requests to `main`, and manual dispatch. The checks job installs the locked dependencies with `npm ci`, then runs the TypeScript check, lint, and production build.

Production deployment is optional and targets Vercel. It runs only after the checks pass on a push to `main` and after the repository variable `ENABLE_VERCEL_DEPLOY` is set to `true`. Add these repository or environment secrets in GitHub to enable the deployment job:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

The deployment job runs `vercel pull`, `vercel build --prod`, and `vercel deploy --prebuilt --prod`. Configure the project and its production environment variables in Vercel first. If Vercel Git integration already deploys this repository, leave `ENABLE_VERCEL_DEPLOY` unset to avoid duplicate production deployments.

## Configure the site

Edit `src/config/site.ts` to update product links, contact details, social links, services, industries, the solution points, process steps, and testimonials. Add only confirmed testimonials.

The contact form sends through the Brevo transactional email API. Copy `.env.example` to `.env.local` and set `BREVO_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` for local email delivery. Add the same variables to the production environment in Vercel. The sender address must be verified in Brevo. Keep API keys in environment variables and never add them to browser code.

## Project structure

- `app/` contains the App Router entry points, metadata, global styles, and contact route.
- `src/components/sections/` contains the landing page sections.
- `src/components/layout/` contains the navigation, footer, and smooth scrolling.
- `src/components/forms/` contains the React Hook Form form, Zod validation UI, dropdown, confirmation dialog, and shared service selection.
- `src/components/three/` contains the Three.js hero scene.
- `src/components/ui/` contains reusable visual elements.
- `src/config/site.ts` contains editable site content and links.
- `src/lib/` contains shared validation and contact helpers.
- `public/` contains brand assets and the favicon source.
