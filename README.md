# paraskamaliya.github.io

My personal portfolio. **Live at https://paraskamaliya.github.io**

Built with Next.js 14 (static export), Framer Motion, GSAP and Lenis, styled with CSS Modules, and deployed to GitHub Pages with GitHub Actions.

## Features

- **Selected work:** linked project overviews, clearly labeled employment and personal work, plus curated public repositories.
- **Contact:** accessible fields validate locally and prepare an email draft. Visitors send it through their email app; the static website does not deliver messages.
- **Command palette:** press <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> anywhere to jump between pages, copy my email or open my profiles.
- Smooth scrolling, page transitions and scroll-driven animations, all of which respect `prefers-reduced-motion`.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

No token is needed for the curated repository section. The existing build-time GitHub fetch remains available for future use but is not rendered on the homepage.

## Deploy

Every push to `main` builds and deploys via [.github/workflows/deploy.yml](.github/workflows/deploy.yml). It also runs daily at 09:00 IST so the GitHub section stays current.

## Editing content

| What | Where |
| --- | --- |
| Name, role, location, email, socials, site URL | `src/data/site.js` |
| Projects | `src/data/projects.js` |
| Project detail pages | `src/app/work/[slug]/page.js` |
| Public repository selection | `src/components/GitHubActivity/index.jsx` |
| Photos | `public/images/portrait.jpg`, `public/images/avatar.jpg` |
| Link-preview image | `public/og-image.png` |
| About page text | `src/app/about/page.js` |

Fonts: Switzer and Sentient from [Fontshare](https://www.fontshare.com) (free for personal and commercial use; license in `src/app/fonts/`).

The previous version of this site (2024) is on the [`old-portfolio-2024`](../../tree/old-portfolio-2024) branch.
