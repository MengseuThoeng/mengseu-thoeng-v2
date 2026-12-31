# Thoeng Mengseu – Portfolio

Personal portfolio website of Thoeng Mengseu, a Software Engineer based in Phnom Penh, Cambodia.

**Live site:** https://mengseu-thoeng.vercel.app

## Tech stack

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Formspree for the contact form
- Upstash Redis for the visitor stats (optional)

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

| Path | Contents |
| --- | --- |
| `config/site.ts` | Site content: bio, experience, education, skills, projects, the Kafscope screens and social links |
| `config/project-details.ts` | Text, diagram and screenshots of the project pages |
| `app/page.tsx` | Which sections appear on the page, and their order |
| `app/projects/[slug]/` | The project pages |
| `app/stats/` | The private visitor stats page |
| `components/sections/` | The page sections |
| `components/motion.tsx` | Scroll animations |
| `components/ui/` | Shared UI components |
| `public/projects/` | Project screenshots |
| `public/` | Other images |

## Adding a project

1. Put a 2560×1600 screenshot (or 1280×800 if you have nothing larger) in `public/projects/`.
2. Add an entry to `projects` in `config/site.ts`. Its `type` is `Web`, `Bots` or `Open source`. Leave `demo` empty if there is no live site, and `github` empty if the code is private.
3. To give it its own page, add an entry to `config/project-details.ts` with the same title.

## Visitor stats

`/stats` shows visitors, project clicks and contact messages. It stores daily counts only, nothing about a single person, and keeps them for 100 days.

1. In the Vercel project, open **Storage** and connect an **Upstash for Redis** database. This adds `KV_REST_API_URL` and `KV_REST_API_TOKEN`.
2. Under **Settings → Environment Variables**, add `STATS_PASSWORD` with a long password.
3. Redeploy, then open `/stats`.

Many apps don't say where a visitor came from, so those visits count as "Direct". To see them, share a link with the name in it, such as `/?from=telegram` or `/?from=linkedin`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
