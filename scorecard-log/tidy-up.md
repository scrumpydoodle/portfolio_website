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
