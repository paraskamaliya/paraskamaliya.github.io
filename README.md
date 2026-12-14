# paraskamaliya.github.io

My personal portfolio. **Live at https://paraskamaliya.github.io**

Built with Next.js 14 (static export), Framer Motion, GSAP and Lenis, styled with CSS Modules, and deployed to GitHub Pages with GitHub Actions.

## Features

- **Building in public:** my latest GitHub repos, commits and contribution calendar, fetched at build time ([scripts/fetch-github.mjs](scripts/fetch-github.mjs)) and refreshed by a daily scheduled rebuild.
- **Command palette:** press <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> anywhere to jump between pages, copy my email or open my profiles.
- Smooth scrolling, page transitions and scroll-driven animations, all of which respect `prefers-reduced-motion`.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

To see the contribution calendar locally, copy `.env.example` to `.env.local` and add a GitHub token. Without one, the section still shows recent repos.

## Deploy

Every push to `main` builds and deploys via [.github/workflows/deploy.yml](.github/workflows/deploy.yml). It also runs daily at 09:00 IST so the GitHub section stays current.

## Editing content

| What | Where |
| --- | --- |
| Name, role, location, email, socials, site URL | `src/data/site.js` |
| Projects | `src/data/projects.js` |
| Photos | `public/images/portrait.jpg`, `public/images/avatar.jpg` |
| Link-preview image | `public/og-image.png` |
| About page text | `src/app/about/page.js` |

Fonts: Switzer and Sentient from [Fontshare](https://www.fontshare.com) (free for personal and commercial use; license in `src/app/fonts/`).

The previous version of this site (2024) is on the [`old-portfolio-2024`](../../tree/old-portfolio-2024) branch.
