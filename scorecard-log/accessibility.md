# Site accessibility check log

Each entry is one scheduled run. Newest at the bottom. Numbers are only recorded when they were actually measured.

## 2026-12-21

Checked: the site files on `main` (86b77b4, the live version) and the /site branch `contact-space` (259dc89, older than main). This session could not reach the live site, the preview or the PageSpeed API (network blocked, web fetch permission prompt unanswered), and had no cloud-browser tools. So every check ran on a local copy of the same files in a headless Chromium.

- Previous entry: none (first accessibility entry).
- Lighthouse accessibility (Lighthouse run locally, not PageSpeed): 100 on all 5 pages, mobile and desktop, for both main and contact-space. 0 failed audits. PageSpeed scores for the live address: not measured (blocked).
- axe-core (WCAG 2.2 AA + best practice): 0 violations on all 5 pages, desktop and phone. It could not judge 14 to 35 text items per page over the animated backgrounds, so those were measured by hand (below).
- Contrast over the animated Shift backgrounds (4 screenshots 2.5 s apart per section, text hidden, lightest pixel behind each line):
  - Homepage hero: pass. Lowest: paragraph 4.71 (target 4.5); outlined words 6.29 (target 3); outlined words when lit (grey fill) 3.49 (target 3).
  - NFL Rivals hero and B&Q/Castorama hero (case studies): no text over the background.
  - Pill buttons (20% black): pass. "View case study" lowest 4.95; "Recent Work" well above.
  - Recent Work, NFL Rivals project: FAIL when the light lime green drifts behind the text. "3 years 5 months" 1.13, summary 1.70, "B2C Mobile App" 1.69, "Mythical Games" 1.92, "Senior UX/UI Designer" 2.48, title "NFL Rivals" 2.26 (target 3).
  - Recent Work, B&Q/Castorama project: FAIL. Orange "Kingfisher" label 1.87, "2 years 6 months" 3.04, "E-commerce Websites" 3.87, summary 3.91.
  - Recent Work, Slingshot project: FAIL. Orange "Slingshot Aerospace" label 2.22, "1 year" 3.73.
- Keyboard: 0 blocking issues. Skip link is first and works. Focus outline visible on every stop, in a sensible order. Phone menu and phone section dropdown open with Enter, Escape closes them and returns focus. Header comes back when tabbing up into it. Scorecard dialog keeps focus inside and Escape returns focus to its button. "Recent Work" and "Back to top" work.
- Reduced motion: pass for the Shift backgrounds (still frame), loading screen and page transitions (skipped), smooth scrolling and header slide (off). Not covered: the 13 animated WebP pictures keep playing, and there is no pause control for any animation.
- Page language en-GB on every page; one H1 per page, no skipped heading levels; 0 images without alt; link and button names present.
- Fix branch: none. The contrast failures need a visible design change (Ollie to decide). Nothing published.
