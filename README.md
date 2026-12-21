# Abhijith AK — UI/UX portfolio

Live: https://abhijithdesign.vercel.app

## Run

```
npm install
npm run dev      # local dev server
npm run build    # vite build + per-page HTML, 404 page and sitemap (scripts/postbuild.mjs)
```

## Where to edit

| What | File |
| --- | --- |
| Contact details, availability, proof strip, services, process, skills, experience, testimonials | `content/site.ts` |
| Projects and case studies (and their **years** — `YEARS` at the top) | `content/work.ts` |
| Page titles, meta descriptions, share images, URL list, old-URL redirects | `content/routes.json` |
| Resume PDF (linked from nav, hero, contact) | `public/Abhijith-AK-UI-UX-Designer-Resume.pdf` |
| Share images (1200×630) | `public/og/` |

Adding a project: add it to `content/work.ts`, then add its path to `content/routes.json`
(the build fails if you forget) and an image in `public/og/`.

Old hash links (`/#/project/...`, `/#/professional-work/...`) are redirected in `index.tsx`;
old non-hash paths are redirected in `vercel.json`.
