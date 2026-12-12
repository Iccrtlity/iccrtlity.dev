# iccrtlity portfolio

A dark, animated developer portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- Cinematic hero with staged type reveal, aurora backdrop and cursor glow
- Tech marquee, scroll-reveal sections and magnetic buttons
- Bento-grid knowledge section with [MagicBento](https://reactbits.dev) effects (GSAP)
- Scroll progress bar and section-aware navbar
- Fully configurable content — no need to dig through components to customize

## Quick start

```bash
git clone https://github.com/Iccrtlity/iccrtlity-portfolio.git
cd iccrtlity-portfolio
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Customize your fork

All personal content lives in `src/config/`:

| File | What to edit |
|------|----------------|
| `site.ts` | Name, tagline, avatar, hero text, section copy, footer, theme colors |
| `contact.ts` | Email address and social links |
| `navigation.ts` | Navbar links and CTA |
| `projects.ts` | Portfolio projects and screenshots |
| `knowledge.ts` | Skill cards and stats |

### Project screenshots

Replace images in `src/assets/projects/` and update paths in `src/config/projects.ts`.

### Social icons

Supported platforms are defined in `src/components/contact/SocialIcons.tsx` (`GitHub`, `Twitter`, `Discord`). Add new platforms there if needed.

## Project structure

```
src/
├── config/           # Site content & types (edit these first)
├── lib/              # Small utilities (e.g. mailto helper)
├── components/
│   ├── layout/       # Navbar, ProgressBar
│   ├── sections/     # Hero, Portfolio, Knowledge, Contact
│   ├── effects/      # LetterGlitch, Magnet, MagicBento
│   ├── knowledge/    # Knowledge card UI
│   └── contact/      # Social icons
├── assets/projects/  # Project screenshots
├── App.tsx
└── main.tsx
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Tech stack

- [React 18](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [GSAP](https://gsap.com) (MagicBento animations)

## Deploy

Build the static site and deploy `dist/` to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, etc.):

```bash
npm run build
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) — free to use, fork, and modify. Attribution appreciated but not required.
