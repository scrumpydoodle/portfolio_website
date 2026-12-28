# Site tidy-up check log (SEO, Content, Security)

Each entry is one scheduled run. Newest at the bottom. Numbers are only recorded when they were actually measured.

## 2026-12-21

Checked: repo files on `main` (86b77b4) and the /site branch `contact-space` (259dc89, older than main). This run had no browser and its web fetches were blocked (permission prompt unanswered), so nothing was loaded over the internet.

- Previous entry: none (first entry; branch created this run).
- Links and images (checked in the files, not live): 0 missing internal files on main and on contact-space; 0 http:// references. 5 outside links (App Store, Google Play, LinkedIn, slingshot.space) not checked live.
- Images without alt text: 0 of 74.
- Titles and descriptions: 5 of 5 pages have a unique title and meta description. Fixed: Kingfisher description said "ecommerce" (house style: e-commerce).
- Google search visibility: hidden on purpose (noindex on every page).
- Content: fixed "as well as lo-fi screen map" -> "as well as a lo-fi screen map" (Kingfisher). Judgement items listed for Ollie: Additional Projects page shows only 2 of 3 Recent Work projects (no B&Q/Castorama); "User Testing" headings vs house-style "user-testing"; "public facing prototype" (NFL); "Live Program's Events" caption (UK "Programme"?).
- Leftover files: none. public/recent-work.js no longer exists in the repo.
- Security: MDN Observatory grade not measured (page fetch blocked). No public/_headers file in the repo, so no security headers are set by the site's own files.
- Fix branch: tidy-fix-2026-12-21 (77f66e6). Not published.

## 2026-12-28

Checked: repo files on `main` (5b2e8bd). The /site address points at the branch preview `contact-space` (259dc89), which is older than main, and preview links are switched off (CLAUDE.md, 2026-12-22), so main's files were checked instead. This run had no cloud browser, the shell can't reach the site, and web fetches were blocked (permission prompts unanswered), so nothing was loaded over the internet.

- Previous entry: 2026-12-21.
- Links and images (checked in the files, not live): 78 internal links/files referenced, 0 missing (same as last time); 0 http:// references (same). 5 outside links (App Store, Google Play, LinkedIn, slingshot.space, email) not checked live.
- Titles and descriptions: 5 of 5 pages have a unique title and meta description (same). Last run's Kingfisher fixes are now live on main.
- Google search visibility: hidden on purpose (noindex on every page).
- Content: no clear slips found. 0 curly quotes; all bullets end with full stops; no US spellings found. Judgement items still open: "Live Program's Events" caption; "User Testing" headings; "public facing prototype"; Additional Projects shows only 2 of 3 Recent Work projects. New judgement items: "A mix of testing methods were used" (Kingfisher); "The game continued to evolve multiple seasons" (NFL); "on App Store ... Google Play store" (NFL download line).
- Leftover files: none. 84 files in public/, every non-page file is referenced; public/recent-work.js does not exist.
- Security: MDN Observatory grade not measured (fetch blocked). Still no public/_headers file, so the site's own files set no security headers.
- Fix branch: none this run (no clear-cut fixes; security headers not added because the grade could not be measured and a preview could not be checked).
