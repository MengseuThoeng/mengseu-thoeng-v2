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

## Project structure

| Path | Contents |
| --- | --- |
| `config/site.ts` | Site content: bio, experience, education, skills, projects, the Kafscope scene and social links |
| `app/page.tsx` | Which sections appear on the page, and their order |
| `components/sections/` | The page sections |
| `components/motion.tsx` | Scroll animations |
| `components/ui/` | Shared UI components |
| `public/projects/` | Project screenshots |
| `public/` | Other images |

## Adding a project

1. Put a 1280×800 screenshot in `public/projects/`.
2. Add an entry to `projects` in `config/site.ts`. Leave `demo` empty if there is no live site, and `github` empty if the code is private.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
