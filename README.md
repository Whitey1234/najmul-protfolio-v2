# Najmul Hassan Siyam — Portfolio

Personal portfolio built with React, Vite and React Router.

## Run locally

```bash
npm install
npm run dev
```

## Edit content

All content lives in `src/data/`:

- `profile.js` — name, intro, resume, video resume, socials, about, education, experience, stats
- `projects.js` — project cards and detail pages
- `blog.js` — blog posts
- `skillGroups.js` — skills shown in the Skills section
- `skills.js` — the "Pick a problem" section

Put your resume at `public/resume.pdf`.

## Deploy on Netlify

- Build command: `npm run build`
- Publish directory: `dist`

`public/_redirects` sends every route to `index.html`, so project and blog pages work on refresh.
