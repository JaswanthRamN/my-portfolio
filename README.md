# Jaswanth Ram Nagabhyrava: Portfolio

Personal portfolio site for a Data Analyst, built with Next.js, Tailwind CSS and Framer Motion and deployed on Vercel.

**Live:** https://my-portfolio-iota-sable-42.vercel.app

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content

All site content lives in [`src/utils/constants.js`](src/utils/constants.js):

| Export | Controls |
| --- | --- |
| `PERSONAL_INFO` | Name, title, contact links |
| `HERO` | Headline, subheadline, impact stats |
| `PROJECTS` | Project cards: title, context, approach, impact, metrics, stack, GitHub link |
| `SKILLS` | Skill groups |
| `EXPERIENCE` | Work history |
| `EDUCATION` | Degrees |

When you add a project, copy the repository URL exactly as GitHub shows it. Some repo names end in a hyphen, and a link missing that hyphen returns a 404.

## Deploy

Pushes to `main` deploy automatically on Vercel.
