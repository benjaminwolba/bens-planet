# Ben's Planet

Physics, science, and beyond: the blog at [bens-planet.com](https://bens-planet.com),
rebuilt from WordPress as a static [Astro](https://astro.build) site. Posts are
Markdown in Git (also a [Foam](https://foambubble.github.io/foam/) workspace in VS Code),
with LaTeX math rendered by KaTeX at build time.

```
npm install
npm run dev        # http://localhost:4321
npm run build      # production build in dist/ (+ dist/.htaccess for Apache hosts)
```

Requires Node 22 (see `.nvmrc`). Dependencies are pinned to exact versions.

## What's where

```
src/
  pages/
    index.astro            homepage (hero + latest posts)
    [slug].astro           posts at root URLs, e.g. /lyapunov-exponents/ (same as WordPress)
    posts/index.astro      archive, grouped by year
    about.astro            about, conferences, resources
    rss.xml.js             RSS feed at /rss.xml
    404.astro
  content/posts/           one .md per post; _template.md shows the frontmatter
  content.config.ts        frontmatter schema; the build fails on invalid posts
  data/site.ts             site-wide copy, links, hero text
  components/              Header, Footer, Hero, PostList, Logo
  styles/global.css        design tokens (colors, fonts, spacing, prose, math)
public/
  visuals/                 site imagery (hero, about, social preview)
  _redirects               redirects (Cloudflare Pages / Netlify format)
scripts/build-htaccess.mjs turns _redirects into dist/.htaccess
```

## Writing a post

Copy `src/content/posts/_template.md` to `src/content/posts/<slug>.md`. The file
name is the URL. Use `$...$` for inline math and `$$` on their own lines for
display math. Keep `draft: true` until it's ready; drafts only show in `npm run dev`.
