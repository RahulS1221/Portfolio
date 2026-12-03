# Rahul S Kumar — Portfolio

Personal portfolio for a frontend / React developer. It is a single-page site with anchor navigation, a dark default theme, case studies, and a small interactive demo.

The copy is based on Rahul S Kumar’s resume: Full Stack Developer at Aptlylabs since August 2023, with React, TypeScript, Shopify, and AWS work. Anything that was not confirmed is labeled as a placeholder or as exposure, not as an expert claim.

## Features

- Responsive layout from small phones through desktop
- Dark theme by default, with a light theme toggle
- Sticky navigation with the current section marked
- Project case studies in an accessible dialog
- Interface Lab: a personal demo of loading, error, empty, and ready states
- Contact form that validates input and opens a mailto draft
- Resume download
- Semantic HTML, visible focus, and reduced-motion support
- Metadata, Open Graph, Twitter card, and JSON-LD

## Technology stack

- React 19 and TypeScript 5.9
- Vite 8
- Tailwind CSS 4
- Motion for React
- lucide-react, plus small inline marks for GitHub and LinkedIn
- Vitest, React Testing Library, jsdom
- ESLint and Oxlint

TypeScript 5.9 is pinned because the ESLint TypeScript parser does not yet support the TypeScript 7 release that the Vite scaffold selected. Node.js 22 is required. Vite 8 does not run on Node 16.

## Installation

```bash
nvm use
npm install
```

If `nvm` is not installed, use Node.js 22.12 or newer. The repository includes `.nvmrc`.

## Development commands

```bash
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173`.

```bash
npm run build
npm run preview
npm test
npm run test:watch
npm run lint
```

`npm run lint` runs Oxlint and ESLint. `npm test` runs Vitest once.

## Production build

```bash
npm run build
```

Output directory: `dist`.

## Folder structure

```text
public/
  favicon.svg
  resume.pdf
  robots.txt
src/
  components/     reusable UI
  sections/       page sections
  data/           profile, skills, experience, projects
  hooks/          theme and active section
  lib/            contact validation and the demo data client
  styles/globals.css
  test/setup.ts
index.html        title, description, social metadata, JSON-LD
```

## Configuration

Public details live in `src/data/profile.ts`.

| Field | What to change |
| --- | --- |
| `name`, `email`, `phone` | Contact details |
| `github`, `linkedin` | Social profiles |
| `company`, `location` | Employment line |
| `resumePath` | Keep `/resume.pdf` unless you rename the file |
| `siteUrl` | Production URL. The value in the repo is a placeholder |

Also update the same name, description, canonical URL, and JSON-LD in `index.html`. The placeholder domain is `https://your-domain.example/`. Do not publish that URL as if it were live.

No environment variables are required. The contact form does not call an email API and does not use secret keys. After a valid submission it shows a `mailto:` link. The message is sent only if the visitor sends it from their email app.

## How to update personal information

1. Edit `src/data/profile.ts`.
2. Edit role, skills, experience, or projects in `src/data/` if the facts change.
3. Update `index.html` metadata so the title, description, and structured data match.
4. Replace `public/resume.pdf` if the downloadable resume should change.

Do not add companies, dates, metrics, or client names that are not yours to claim. Shrec deliberately omits the transcription provider and backend. Route 53 and EventBridge are labeled “Exposure”.

## How to add a project

Add an object to the `projects` array in `src/data/projects.ts`.

- `kindLabel` should say whether it is employment work, a contribution, or a personal demonstration.
- `links` is only for real URLs. Put missing links in `unavailable` as plain text such as `GitHub: to be added`.
- `visual` is `recorder`, `commerce`, or `lab`.
- Set `visual: "lab"` only for a project that should embed the interactive Interface Lab.

The projects section renders the new card and case study from that data.

## How to replace the resume

Replace `public/resume.pdf`. Keep the file name, or change `resumePath` and every resume link together.

The PDF currently in the repo was generated from the ATS resume notes (about 3 years, Aptlylabs, HumSum, Revelers Club, Model Engineering College). It is plain text on purpose. Swap in the designed PDF you want recruiters to download. Do not leave a tailored version that claims a different amount of experience than this site.

The download uses that file:

- Navigation: Resume
- Hero: Download Resume
- Contact: Download resume

## Vercel

This repo is prepared for Vercel and has not been deployed.

1. Push the project to GitHub.
2. In Vercel, import the repository.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Install command: `npm install`.
7. Node.js version: 22.x.
8. No environment variables are required.
9. After the first deploy, replace `https://your-domain.example/` in `index.html` and `siteUrl` in `src/data/profile.ts` with the real URL, then redeploy.

Anchor links stay on `/`, so Vercel does not need extra rewrites for this single-page site.
