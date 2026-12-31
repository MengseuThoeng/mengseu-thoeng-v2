# Thoeng Mengseu – Portfolio

Personal portfolio website of Thoeng Mengseu, a Software Engineer based in Phnom Penh, Cambodia.

**Live site:** https://mengseu-thoeng.vercel.app

## Tech stack

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Formspree for the contact form

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

### Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `GITHUB_TOKEN` | No | Raises the GitHub API rate limit for the Projects section. Set it in `.env.local`. |

If the GitHub API is unavailable, the Projects section falls back to the projects listed in `config/site.ts`.

## Project structure

| Path | Contents |
| --- | --- |
| `config/site.ts` | Site content: bio, experience, education, skills, projects and social links |
| `app/page.tsx` | Which sections appear on the page, and their order |
| `components/sections/` | The page sections |
| `components/ui/` | Shared UI components |
| `app/api/github/repos/route.ts` | API route that lists public GitHub repositories |
| `public/` | Images |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
