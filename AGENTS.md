# Career City Map Portfolio

Portfolio of Salis Nizar Qomaruzaman, Fullstack Engineer. An interactive flat city map where an avatar travels between districts.

Read `docs/PRD.md` (what to build) and `docs/DESIGN.md` (how it looks and behaves) before starting a task. If they conflict with this file or with each other, ask.

## Stack
- Next.js (App Router, `output: 'export'`), TypeScript strict, Tailwind, Motion
- Map drawn with inline SVG. No map APIs, 3D, backend or database
- Deployed to GitHub Pages through GitHub Actions

## Commands
- `bun install`, `bun run dev`, `bun run lint`, `bun run build`
- Use Bun only, including in GitHub Actions; commit `bun.lock`, never `package-lock.json`
- A task is done only when lint and build pass

## Structure
- `src/app/` routes: English at `/`, Indonesian under `/id/`, sharing the same components
- `src/components/map/` and `src/components/ui/`
- `src/data/` all content (districts, projects, experience, both languages)
- `public/media/` images

## Static export
- No server actions, API routes, middleware or built-in i18n routing
- `images.unoptimized: true`
- Set `basePath` from an env variable and use it for every asset URL

## Content
- Never invent numbers, features or experience. Missing fact: leave a `TODO` and ask
- Never hardcode text in components; use `src/data/`
- Project media is optional: `demoUrl`, `images`, `repoUrl`. Render only what exists

## Never
- Commit office code, patient data, hospital names, internal logos or credentials
- Commit an unredacted office screenshot. Use dummy-data mockups, or solid blocks over sensitive parts
- Copy the look or logo of Google Maps

## Way of working
- Reply to the user in Indonesian; code and comments in English
- One small task at a time. State the plan before large changes
- Ask before adding a dependency, deleting files or pushing
