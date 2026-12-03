# Rat Lungmas (Sun) — Portfolio

A static portfolio built with Next.js, TypeScript, and Tailwind CSS, and deployed to GitHub Pages whenever changes are pushed to `main`.

## Experience

HLLC (How to Live and Learn on Campus 2026) is an activity platform for incoming first-year students at Mae Fah Luang University. Rat joined the team as a Full Stack Developer from May to July 2026. This was his first developer experience.

- Admin Console: built the shared backend and contributed to selected frontend features.
- Student Web: built the student-facing frontend end to end.
- Stack: Next.js and TypeScript, Go with Fiber, and MongoDB.

The project belongs to a private organization, so its source code is not included or linked here. Screenshots are stored in `public/image/hllc`.

## Practice

[Docker Basics Practice](https://github.com/Meawdam/Docker) packages a small Node.js server with Docker Compose and runs a separate MySQL service for multi-container practice.

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview the site.

## Personalize the portfolio

Update page content, project details, contact links, skills, and image captions in `src/app/page.tsx`. Tailwind utilities handle component styling; `src/app/globals.css` contains the Tailwind import and theme animation tokens. HLLC project images are stored in `public/image/hllc`. Update the page title and description in `src/app/layout.tsx`.

## Lint and build

```bash
npm run lint
npm run build
```

The static site is generated in the `out` directory.

## Deploy to GitHub Pages

1. Push the repository to GitHub on the `main` branch.
2. In **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.
3. The workflow builds and deploys the site on every push to `main`.

For a `username.github.io` repository, the site is published at the root domain. Other repositories are published at `username.github.io/repository-name`.
