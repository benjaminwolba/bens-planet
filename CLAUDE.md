# bens-planet.com: instructions for Claude

Static Astro blog, set up like `~/development/edth-website`. Content is Markdown in
`src/content/posts/`. See README.md for the layout.

## Commands

- `npm run dev`: local preview (drafts visible)
- `npm run build`: production build; validates frontmatter and must pass before a PR

## Workflow

Never commit to `master` directly. Branch as `post/<slug>` or `fix/<topic>`, run
`npm run build`, open a PR.

## Posts

- File name = URL slug, lowercase and hyphenated. Old WordPress slugs must not change.
- Frontmatter schema: `src/content.config.ts` (title, description 20–300 chars, date, tags, draft).
- Math: `$inline$`, display math as `$$` fenced on its own lines. Write plain LaTeX,
  no Markdown escaping inside math. Check `dist/` for `katex-error` after building.
- `katex` is pinned to the version `rehype-katex` bundles so CSS and HTML match;
  upgrade them together.
- Author name: "Benjamin Wolba".

## Design

Tokens in `src/styles/global.css`; don't add new colors or fonts.
Deep-space ground (`--void`, `--space`), text `--star`, secondary `--haze`,
accent `--nebula` cyan for links and the current nav item. Space Grotesk for
headings/nav/dates, Source Serif 4 for reading, JetBrains Mono for code, all
self-hosted via Fontsource. Imagery lives in `public/visuals/`. Only the hero
planet animates; respect `prefers-reduced-motion`.
