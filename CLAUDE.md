# Oliver Wreford portfolio: notes for Claude

Status: LIVE since 2026-12-14 at https://oliver-wreford.owreford.workers.dev (free). Setup complete. Ollie's plain-English guide: `HOW TO UPDATE MY WEBSITE.md` (keep it in sync if the setup changes).

## Hosting
- Cloudflare **Workers with static assets** (not Pages: the dashboard flow created a Worker via Workers Builds; this is Cloudflare's recommended path and is free for static files). Worker name: oliver-wreford, on Ollie's Cloudflare account (subdomain owreford.workers.dev).
- Connected to this private GitHub repo (scrumpydoodle/portfolio_website). Every push to `main` builds and deploys to the live site automatically (deploy command `npx wrangler deploy`). Pushing to `main` = publishing: only after Ollie says "Publish".
- Settings are pinned in wrangler.jsonc at the repo root (assets.directory = public, so docs are never served).
- Previews: non-main branches build with `npx wrangler preview` (beta), which REQUIRES `"previews": {}` in wrangler.jsonc. Preview URL = https://<branch-name>-oliver-wreford.owreford.workers.dev (verified 2026-12-14 with branch share-preview). Preview links are unlisted, not password-protected; robots noindex stays on.
- A leftover second Worker, `portfolio-website`, was deleted with Ollie's approval on 2026-12-14. `oliver-wreford` is the only Worker.
- Ollie is signed in to Cloudflare in the Claude desktop app's built-in browser (the sign-in can expire: it had on 2026-12-16; GitHub check-runs still show build status, and the live site can be verified directly). To read a build log: get the build id from GitHub check-runs (`gh api repos/scrumpydoodle/portfolio_website/commits/<sha>/check-runs`), open any dash.cloudflare.com page, then fetch `/api/v4/accounts/ca6f2a39080aad18ff44b0d64e2f6df2/builds/builds/<build-id>/logs` from the page with javascript_tool.
- To check a publish: list builds with `/api/v4/accounts/ca6f2a39080aad18ff44b0d64e2f6df2/builds/workers/ee6f4fd23bdb4ff78724290d7c87a87c/builds?per_page=6` (oliver-wreford's build trigger id) from a dash.cloudflare.com page. GitHub check-runs may show only the earlier branch preview build when main is fast-forwarded to the same commit. Free plan runs one build at a time.
- Publish log:
  - 2026-12-14 link-sharing previews + favicon (commit c1a79fa). Previous live version: 0d1d0eb.
  - 2026-12-16 new navigation (Apple-style header + case-study section bar), H2 sizes, text/style fixes, LinkedIn-matched job lengths, uniform Recent Work + Contact sections (commit c8016a0). Previous live version: 948dd95. Mac zip: backups/2026-12-16 Before navigation and text update.zip.
  - 2026-12-16 Slingshot scorecard pop-up (dialog), 'Responsive Website Design' heading + 'Responsive Website' section label, homepage intro (caps, bold, outline middle, line-height 1.05, '15 years… and brands'), new Contact section on every page (commit 61a08ff). Previous live version: ffa9f64. Mac zip: backups/2026-12-16 Before scorecard intro and contact update.zip.
  - 2026-12-16 Recent Work section redesigned on every page from Ollie's reference copy site: text + byline + summary left, picture with 3 tabs right, alternating, per-project colour, Additional Projects link (commit a74c569). Styles/script in public/recent-work.css + recent-work.js. Previous live version: ab89733.
  - 2026-12-16 animated "Shift" background (Codrops Ambient Canvas Backgrounds, Sean Free) behind the homepage top section: public/shift-background.js + simplex-noise.js, .hero styles at end of site.css; the black gap under the hero is folded into it (commit 6e63b9a). Previous live version: a74c569.
  - 2026-12-16 Recent Work: one project-card picture per project (home-02/03/04, the old card images, object-fit cover; tabs and recent-work.js removed) and 'View case study' as an outlined pill like 'Get in touch' (commit fbf28fc). Previous live version: d052c80. (Mac copy may still hold an unused public/recent-work.js: harmless, nothing loads it.)
- After a publish, Cloudflare can serve a mix of old and new files for ~1–2 minutes; re-check with cache-busting before reporting.
  - 2026-12-16 Shift background greyscale (CSS grayscale filter), black fade over the whole hero (top to bottom), one 1280px content width across the site: .row is 1280px + gutters, --edge = max(5.4vw, (100% - 1280px) / 2) so header, section bar, Recent Work and Contact line up with the content (commit 2e3b0c6). Previous live version: 20a2675.
  - 2026-12-16 Recent Work pictures no longer zoom on hover (all pages); homepage hero padding-top 110px (64px phones) so space above content = below (134px / 86px) (commit 45142a8). Previous live version: a172ffa.
  - 2026-12-16 Recent Work + Contact update (commit efac29f). Previous live version: ca54a55. Mac zip: backups/2026-12-16 Before Recent Work backgrounds and contact update.zip. Additional Projects link section removed; each project has its own Shift background (shift-background.js PALETTES: Slingshot slate blues + orange from home-02, NFL #d4f800 greens, Kingfisher orange/blues from kingfisher-11), canvas fixed to the window and clipped to the project (.study-bg clip-path), 20% black over it, no divider lines; pictures uncropped at natural proportions, square corners, no fill behind the see-through NFL picture; "Recent Work ↓" pill button replaces the title (homepage: under the intro paragraph in the hero; case studies: centred at top of section), site.js scrolls #recent-work-first to centre; homepage projects min-height = hero height (site.js sets --hero-height); Contact label "For any enquiries email me at", CV line removed, Back to top is a pill; pill buttons (.contact, .brief .more, .site-contact-top, .recent-work-jump) have 20% black fill until hovered.
  - 2026-12-16 Homepage spacing 120px above/below the hero content (padding 96/82) and each project (.recent-work.on-home .study padding-block 120px; phones unchanged 86/42), replacing the hero-height match (removed from site.js); "Get in touch" white fill + black text, reversed on hover; Contact label white on every page; intro outlined words get a 120px white radial spotlight following the mouse (background-clip:text, background-attachment:fixed, site.js sets --spot-x/--spot-y on .intro-title) (commit cae093d). Previous live version: 16d6a6c.
  - 2026-12-16 120px from end of Recent Work to the Contact label on every page (recent-work padding-bottom 0, gap hidden, .site-contact padding-top 120px); contact email scales to fill the content width (container query, font-size 100cqi/7.6, Back to top on its own line, right-aligned); intro spotlight rebuilt: background-clip:text on the whole .intro-title (positioned relative to the heading, so wrapped lines and iOS work), .is-lit adds 70% white fill, mouse hover or touch (stays 0.8s after lifting); Slingshot "Full Website Quality Scorecard" and "Visit slingshot.space" buttons use the Recent Work pill style (commit 259dc89). Previous live version: 730db78.
- Testing note: when the built-in browser pane is hidden, CSS transitions freeze, so computed colours can show the old value; set transition:none before reading.
- Pushing git tags is blocked by the session's git proxy (HTTP 403); use branches/commits as restore points instead.

## Change workflow (agreed with Ollie, follow every time)
1. Understand the request; ask only if genuinely ambiguous. Never invent facts about his experience or achievements.
2. Recoverable version: current `main` commit is the restore point (note its hash in the Publish log below). For big changes also save a dated zip of public/ to the Mac backups/ folder.
3. Create a branch with a short lowercase-hyphen name (it becomes the preview URL), make the edits in public/, commit with a plain-English message, push the branch.
4. Wait for the preview build (GitHub check-runs, or Cloudflare builds API). The preview URL can lag ~1 min behind a successful build and the browser may show cached HTML: fetch with cache:'no-store' to confirm, then reload. Then open https://<branch>-oliver-wreford.owreford.workers.dev in the built-in browser.
5. Check every page + images on desktop and with resize_window preset mobile (reset to desktop after). Check console errors for JS changes.
6. Open the preview in the built-in browser side panel for Ollie (navigate/preview_start) and tell him to press Cmd+Shift+B if the panel is hidden: links he clicks in chat open in his default browser, which he doesn't want. Also give the link as text. Iterate on the same branch for revisions.
7. Wait for an explicit "Publish". Never push to main before that.
8. Publish: `git checkout main && git merge --ff-only <branch> && git push origin main` (use -c push.negotiate=true).
9. Verify live: build finished (Cloudflare builds API) and every page/image returns 200 with the change present.
10. Add a line to the Publish log below; refresh the Mac copy of public/ (device_commit_files) and CLAUDE.md. Tell Ollie how to undo.
Undo/restore: branch from main, `git revert` the unwanted commit(s) (or `git checkout <old-hash> -- public`), preview, then publish as above. Never force-push main.
Docs-only edits (CLAUDE.md, the guide, wrangler comments) may go straight to main: they don't change the website, but they do trigger a redeploy of identical files.

## Source of truth
- The GitHub repo is the master copy. Claude edits it from a cloud session (add_repo scrumpydoodle/portfolio_website with push access, then clone).
- Ollie's Mac folder ~/Documents/Claude/Portfolio Website holds a working copy plus dated zip backups (backups/ is NOT in the repo; git history is the version record).

## Project layout (repo root, mirrored on Ollie's Mac)
- public/ : the website itself. Only this folder is ever published.
- backups/ (Mac only, not in repo): dated zip backups. "2026-12-14 Original upload.zip" is the untouched original.
- CLAUDE.md, HOW TO UPDATE MY WEBSITE.md, wrangler.jsonc, .gitignore: repo root, never inside public/.

## How the site is built
- Plain static HTML/CSS/JS, no build step. Looks like an export from Google Sites (class names like duRjpb, FdCeP, inline font styles).
- Pages: / (home), /slingshot/, /nfl-rivals/, /kingfisher/, /additional-projects/. Each is folder/index.html.
- Homepage top section (`section.band.hero`) has an animated canvas background (shift-background.js, needs simplex-noise.js; loaded on every page since Recent Work projects use it too); pauses off-screen, still frame for reduced motion.
- Other chats may publish at the same time: always `git fetch` origin/main before publishing and rebase onto it if it moved (preview the combined result first).
- Content width: 1280px max everywhere (--content). Rows add --gutter padding outside it; full-width sections use --edge padding. Both line up above ~1440px wide.
- Shared: site.css (dark theme, 12-col grid, mobile menu under 760px), fonts.css (self-hosted Oswald + Roboto woff2 in assets/), site.js (mobile menu toggle + Escape).
- Links use root-absolute paths (/site.css, /slingshot/), so the site must be served from a domain root; double-clicking index.html will not style correctly.
- "Animations" are 13 animated WebP files (slingshot-demo-*, nfl-rivals-03/08/12-16, slingshot-06). Largest is ~7 MB; all files well under Cloudflare's 25 MiB limit. Total ~45 MB, 76 files.
- Navigation (Dec 2026), sized to match apple.com/macbook-neo/specs (Ollie's reference): top header 44px (48px phones), 12px links, OW SVG logo, mailto:owreford@gmail.com "Get in touch" (hidden under 980px). Case studies have a sticky `.chapters` bar, 52px (48px phones): page title left (21px/19px bold), section links right (12px); on phones links fold into a dropdown behind an arrow button. Once the section bar reaches the top, the header slides away (.is-hidden) and returns on scroll up; section-link clicks are handled in site.js (keep header hidden, land heading 20px below the bar). Underline colour = `--accent`, set per page in an inline <style> to that page's main headline colour (top header: bar along the top edge of the current page link; section bar: underline. Slingshot #ff5722, NFL #d4f800, Kingfisher #ff6600, Home/Additional white). Browser caches site.js: when testing a preview, reload and confirm the new script is running.
- House style (agreed Dec 2026): UK spelling; "Kingfisher" (not KingFisher); Web3; hyphenated user-testing / e-commerce; no space after a slash (B&Q/Castorama); every bullet ends with a full stop; straight apostrophes; no Oxford comma; "Agile" capitalised; Title Case headings (both halves of hyphenated words); "Yeti Tech"; every page ends with the same RECENT WORK cards (other projects) + CONTACT block copied from the homepage; body paragraphs line-height 1.5; captions 14pt grey #b7b7b7 upright left-aligned. Slingshot metrics scorecard styling is parked (leave as is).
- Every page has <meta name="robots" content="noindex, nofollow"> (hidden from search engines). Do not change without Ollie's say-so.

## Old preview (superseded by Cloudflare branch previews)
- Private claude.ai artifact "Portfolio preview" (slug d44b9431-011d-495f-93d8-41a397894aae), built from a copy of public/ with links rewritten to relative paths by a small script (rewrite href/src/url() starting with "/" to relative; "x/" -> "x/index.html"). The real files are never modified for preview.

## Working rules agreed with Ollie
- He is a designer, not a developer: plain English, one step at a time, no terminal, no copy-paste code, never ask for passwords or codes, explain costs first.
- Back up before every change. Never publish without his explicit "Publish".
- Rule (Ollie, 2026-12-16): after finishing ANY website change, open the latest preview (or the live site after a publish) in the built-in browser side panel, or if it is already open there, reload it so it shows the latest version. Reload with a cache-busting step if needed (the panel caches CSS/JS).
- When a task is finished (preview ready, publish verified, report done), send a notification with the PushNotification tool (short, one line, e.g. "Preview ready: new nav bars"). Ollie asked for a sound when tasks complete; true sound effects aren't possible from chat (mods only run in Claude Code / the Desktop Code tab), so this is the agreed substitute. If PushNotification isn't available, say so once.
- Preserve design, wording, imagery, animations. Never invent experience or achievements.
