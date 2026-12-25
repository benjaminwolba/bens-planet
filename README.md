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

## Deploying (netcup)

`.github/workflows/deploy.yml` builds the site and uploads `dist/` to netcup
web hosting over SFTP (lftp) on every push to `master`, and on demand from the
Actions tab. Its header lists the secrets it needs. The site URL defaults to
https://bens-planet.com, so no variables are needed for the live site.

1. In netcup's WCP, create an empty folder for the site, e.g. `/bens-planet.com-astro`.
   Never use the WordPress folder: the upload deletes anything not in the build.
2. In GitHub → Settings → Secrets and variables → Actions, add the secrets
   `NETCUP_SFTP_HOST`, `NETCUP_SFTP_USER`, `NETCUP_SFTP_PASSWORD` and
   `NETCUP_SFTP_PATH` (that folder).
3. Merge to `master`; the workflow uploads the site into the folder.
4. In the WCP, change the document root of bens-planet.com (and www) to that folder
   and make sure Let's Encrypt SSL is on. The old WordPress folder stays untouched
   as a fallback: switch the document root back to undo.

The build writes `dist/.htaccess` from `public/_redirects` (https, 404 page,
redirects). Edit only `public/_redirects`.

## Writing a post

Copy `src/content/posts/_template.md` to `src/content/posts/<slug>.md`. The file
name is the URL. Use `$...$` for inline math and `$$` on their own lines for
display math. Keep `draft: true` until it's ready; drafts only show in `npm run dev`.
