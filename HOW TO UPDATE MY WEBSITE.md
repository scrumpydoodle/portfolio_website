# How to update my website

A plain-English guide for Ollie. No coding needed: you ask Claude, Claude does the technical work, and nothing goes live until you say **"Publish"**.

---

## 1. Where my website lives

| What | Where | Notes |
|---|---|---|
| **The live website** | https://oliver-wreford.owreford.workers.dev | What everyone sees. Free to host. |
| **The master copy of the files** | GitHub: https://github.com/scrumpydoodle/portfolio_website | Private, only I can see it. Every saved version is kept here. |
| **A copy on my Mac** | Documents → Claude → Portfolio Website | Handy reference copy, plus the `backups` folder. |
| **The website files themselves** | the `public` folder (in both places above) | Only this folder is ever published. |
| **Notes and backups** | `CLAUDE.md`, this guide, `backups` folder | Kept outside `public`, so they never appear on the website. |

**Accounts involved (all free):**
- **GitHub** (username `scrumpydoodle`): stores the files and their history.
- **Cloudflare**: hosts the website. The project is called **oliver-wreford**.
- **Claude**: connected to GitHub (that one repository only) and signed in to Cloudflare inside the Claude desktop app's browser.

**Costs:** £0 today. The only likely future cost is my own domain name (around £10–15 a year), and Claude will explain any cost before I agree to it.

---

## 2. How to ask for a change

Just describe it in a normal Claude chat, the way I'd brief a developer. For example:

- "Change the intro on the homepage to say …"
- "Add a new case study called … (I've attached the images and text)"
- "Swap the third image on the NFL Rivals page for this one"
- "Make the menu text a bit bigger on mobile"

Tips:
- Attach images, text or screenshots straight into the chat.
- Be specific about which page and roughly where ("under the 'My Role' heading on Slingshot").
- Claude won't invent anything about my experience or achievements. Any new wording about my work comes from me.

---

## 3. How previews work

For every change, Claude:

1. Makes it on a **draft copy**, so the live site is untouched.
2. Opens a **preview** in the browser in Claude's side panel (press **Cmd + Shift + B** in the Claude desktop app if it's hidden), and also gives me the link, which looks like `https://<draft-name>-oliver-wreford.owreford.workers.dev`. Clicking a link in the chat opens my normal browser instead.
3. Checks the preview on desktop and mobile.

I open the link, click around, and reply with either:
- **changes I want** (Claude updates the same preview), or
- **"Publish"** when I'm happy, or
- **"Cancel"** to throw the draft away.

Preview links are switched off unless I'm reviewing a change, so earlier versions of the site stay private. Claude turns them on for a review and off again afterwards. While they're on they aren't password-protected, but nobody will find them unless I share them.

---

## 4. How to publish

Say **"Publish"**. That's it. Claude will:

1. Put the approved draft live.
2. Wait for Cloudflare to finish (usually 1–2 minutes).
3. Check every page and image on the live site, and tell me when it's done.

**Nothing is ever published without me saying "Publish".**

When Claude finishes a task (a preview is ready, or a publish is done), it sends me a notification. It reaches my phone if I use the Claude mobile app with notifications turned on, and the sound is whatever my phone uses for Claude notifications.

---

## 5. How to go back to a previous version

Every published version is saved automatically on GitHub. Just ask Claude, for example:

- "Undo the last change"
- "Go back to how the site looked on 14 December"
- "Put the old homepage intro back"

Claude will show me a preview of the restored version first, then publish it when I say "Publish".

If I want to see the list of versions myself: open https://github.com/scrumpydoodle/portfolio_website and click the **commits** link (the clock icon with a number, above the file list). Each line is a saved version with a short description and date.

There's also a safety copy of the original site I uploaded: `backups/2026-12-14 Original upload.zip` in the Mac folder.

---

## 6. Starting a new conversation with Claude

Claude doesn't remember past chats on its own, but everything it needs is written in `CLAUDE.md` inside the project. To pick up where we left off:

1. Open the **Claude desktop app on my Mac**. This matters, because it lets Claude use the browser where Cloudflare is signed in, and my Documents folder.
2. Start a new chat and paste this:

   > You're my website developer. My portfolio is in the private GitHub repository **scrumpydoodle/portfolio_website** (connect it with push access). Read CLAUDE.md first and follow the workflow in it. I'd like to: [describe the change]

3. If Claude asks to access GitHub, my **Documents/Claude** folder, or a website in its browser, approve it.

**If something has been disconnected:**
- **GitHub:** go to https://claude.ai/customize/connectors/integration-github and connect again, giving access to **portfolio_website** only.
- **Cloudflare:** Claude will tell me if its browser has been signed out. Press **Cmd + Shift + B** in the Claude desktop app to show the browser pane and sign in there myself.

**Never type a password or verification code into the chat.** Claude will never ask for one.

---

## 7. Things to consider later

- **My own domain** (e.g. oliverwreford.com). Claude will explain the options and costs first.
- **Showing up on Google.** The site is currently hidden from search engines on purpose. That's a one-line switch if I change my mind.
- **Image descriptions** for screen readers (55 images don't have one yet). Claude can draft them for me to approve.
- **Faster loading on phones** by converting the large animations to video.
- **My own tab icon** to replace the placeholder "OW".
