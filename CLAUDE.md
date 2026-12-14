# Oliver Wreford portfolio: notes for Claude

Status: LIVE since 2026-12-14 at https://oliver-wreford.owreford.workers.dev (free). Full workflow docs still to be written.

## Hosting
- Cloudflare **Workers with static assets** (not Pages: the dashboard flow created a Worker via Workers Builds; this is Cloudflare's recommended path and is free for static files). Worker name: oliver-wreford, on Ollie's Cloudflare account (subdomain owreford.workers.dev).
- Connected to this private GitHub repo (scrumpydoodle/portfolio_website). Every push to `main` builds and deploys to the live site automatically (deploy command `npx wrangler deploy`). Pushing to `main` = publishing: only after Ollie says "Publish".
- Settings are pinned in wrangler.jsonc at the repo root (assets.directory = public, so docs are never served).
- Previews: non-main branches build with `npx wrangler preview` (beta), which REQUIRES `"previews": {}` in wrangler.jsonc. Preview URL = https://<branch-name>-oliver-wreford.owreford.workers.dev (verified 2026-12-14 with branch share-preview). Preview links are unlisted, not password-protected; robots noindex stays on.
- A second Worker, `portfolio-website`, is also connected to the repo (leftover from Ollie's first setup attempt). It builds on every push; its branch builds fail. Ask Ollie before deleting it.
- Ollie is signed in to Cloudflare in the Claude desktop app's built-in browser. To read a build log: get the build id from GitHub check-runs (`gh api repos/scrumpydoodle/portfolio_website/commits/<sha>/check-runs`), open any dash.cloudflare.com page, then fetch `/api/v4/accounts/ca6f2a39080aad18ff44b0d64e2f6df2/builds/builds/<build-id>/logs` from the page with javascript_tool.
- Pushing git tags is blocked by the session's git proxy (HTTP 403); use branches/commits as restore points instead.

## Source of truth
- The GitHub repo is the master copy. Claude edits it from a cloud session (add_repo scrumpydoodle/portfolio_website with push access, then clone).
- Ollie's Mac folder ~/Documents/Claude/Portfolio Website holds a working copy plus dated zip backups (backups/ is NOT in the repo; git history is the version record).

## Project layout (repo root, mirrored on Ollie's Mac)
- public/ : the website itself. Only this folder is ever published.
- backups/ (Mac only, not in repo): dated zip backups. "2026-12-14 Original upload.zip" is the untouched original.
- CLAUDE.md, HOW TO UPDATE MY WEBSITE.md (to come): docs, never inside public/.

## How the site is built
- Plain static HTML/CSS/JS, no build step. Looks like an export from Google Sites (class names like duRjpb, FdCeP, inline font styles).
- Pages: / (home), /slingshot/, /nfl-rivals/, /kingfisher/, /additional-projects/. Each is folder/index.html.
- Shared: site.css (dark theme, 12-col grid, mobile menu under 760px), fonts.css (self-hosted Oswald + Roboto woff2 in assets/), site.js (mobile menu toggle + Escape).
- Links use root-absolute paths (/site.css, /slingshot/), so the site must be served from a domain root; double-clicking index.html will not style correctly.
- "Animations" are 13 animated WebP files (slingshot-demo-*, nfl-rivals-03/08/12-16, slingshot-06). Largest is ~7 MB; all files well under Cloudflare's 25 MiB limit. Total ~45 MB, 76 files.
- Every page has <meta name="robots" content="noindex, nofollow"> (hidden from search engines). Do not change without Ollie's say-so.

## Preview
- Private claude.ai artifact "Portfolio preview" (slug d44b9431-011d-495f-93d8-41a397894aae), built from a copy of public/ with links rewritten to relative paths by a small script (rewrite href/src/url() starting with "/" to relative; "x/" -> "x/index.html"). The real files are never modified for preview.

## Working rules agreed with Ollie
- He is a designer, not a developer: plain English, one step at a time, no terminal, no copy-paste code, never ask for passwords or codes, explain costs first.
- Back up before every change. Never publish without his explicit "Publish".
- Preserve design, wording, imagery, animations. Never invent experience or achievements.
