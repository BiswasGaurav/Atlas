# Your Portfolio: How to Make It Yours

Nearly everything you'll change is in **one file: `content/site.ts`**.
Images go in **`public/`**. You don't need to touch any other code.

---

## 0. Run it on your computer

```bash
cd ~/Desktop/portfolio
npm run dev
```

Open http://localhost:3000. Leave it running: each time you save a file, the page updates.

---

## 1. Your basic info

Open `content/site.ts`. Every line marked `// TODO` is a placeholder. Fill in:

| Field | Example |
|---|---|
| `name` | `"Gaurav Biswas"` |
| `shortName` | Shown top-left. Can be just your first name. |
| `role` | `"Full-Stack Developer"` |
| `location` | `"Kolkata, India"`. The part before the comma appears next to the clock. |
| `timezone` | `"Asia/Kolkata"` ([list of timezones](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)) |
| `url` | Your real domain once deployed, e.g. `"https://gauravbiswas.dev"` |

### The headline
```ts
headline: "I build _fast_, honest software for the web.",
```
A word wrapped in `_underscores_` is shown in italics, in the accent colour. Use it for one word only. Keep the sentence under ~10 words.

### The scrolling statement
```ts
statement: "One or two strong sentences about how you work.",
```
This is the big paragraph whose words light up one by one as you scroll. Aim for 20–35 words.

### The ticker band
```ts
marquee: ["Web Development", "UI Engineering", "Open Source"],
```
These are the words in the scrolling band under the hero. 4–6 short phrases work best.

### Your name in the hero
Your name is drawn huge across the screen, taken from `name`. On phones each word gets its own line. A name of up to about 16 characters looks best. If yours is longer, use a shorter form in `name`, such as first name and last initial.

### Availability pill
```ts
availability: { show: true, text: "Open to full-time roles" },
```
Set `show: false` to hide it.

---

## 2. Your photo

1. Choose a photo in portrait shape (taller than wide, about 4:5). Natural light and a plain background work best.
2. Save it as `public/images/me.jpg`. Any size from 1000px wide upward is fine; Next.js resizes it automatically.
3. In `site.ts`:
   ```ts
   photo: "/images/me.jpg",
   ```
   (Leave out the word `public`. Paths start from inside the `public` folder.)

The photo shows in black and white and turns to colour on hover. To keep it always in colour, delete the line `.about-photo img { filter: grayscale(1); }` in `app/globals.css`.

---

## 3. Adding your projects

Each project is one `{ ... }` block inside `projects: [ ... ]`. Copy a block to add a project and delete blocks you don't need. **3–6 strong projects are better than 12 average ones.**

```ts
{
  slug: "expense-tracker",            // URL: /work/expense-tracker (lowercase, dashes)
  title: "Expense Tracker",
  summary: "Split bills with friends without the awkward math.",
  year: "2026",
  role: "Solo, Design & Development",
  stack: ["Next.js", "Prisma", "PostgreSQL"],
  cover: "/images/projects/expense-tracker.jpg",
  tint: "#c9b8a3",                     // colour behind the image / placeholder
  links: {
    live: "https://expense.example.com",
    code: "https://github.com/you/expense-tracker",
  },
  description: [
    "Paragraph 1: the problem, and who has it.",
    "Paragraph 2: what you built and the key decisions.",
    "Paragraph 3: what you learned or would do differently.",
  ],
  highlights: [
    "Used by 300+ students at my college",
    "Real-time sync with WebSockets",
  ],
  gallery: [
    "/images/projects/expense-tracker-1.jpg",
    "/images/projects/expense-tracker-2.jpg",
  ],
},
```

**Images for projects**
- Put them in `public/images/projects/`.
- Screenshots should be **16:10 or 16:9**. In Chrome DevTools you can capture a clean one: press `Ctrl+Shift+P`, then run "Capture screenshot".
- Placing the screenshot on a soft solid-colour background, with some padding, looks more polished than a raw screenshot. Set `tint` to the same colour.
- Muted, slightly dusty tints look best against the dark page, e.g. `#c9b8a3` (sand), `#a3b3a5` (sage), `#b9a3ab` (rose), `#a9b4c2` (slate).
- Use `.jpg` or `.webp` for photos and screenshots, and `.png` only when you need transparency.
- Until you add an image (`cover: null`), the site shows a clean coloured block with the title, so nothing ever looks broken.

- The home page card shows a wide strip of the cover. If the interesting part gets cropped away, add `coverFocus` to choose what stays visible, e.g. `coverFocus: "top"`, `"bottom"` or `"center 78%"` (0% is the top edge, 100% the bottom).

**Optional fields:** `links`, `highlights`, `gallery` and `coverFocus` can be left out entirely. Within `links`, keep only the keys you have (`live`, `code`, `caseStudy`).

**Writing tips that actually get you hired**
- In the summary, say what it *does* for someone, not what it's built with.
- Use real numbers in highlights wherever you can (users, speed, stars, time saved).
- In the description, give the *why* behind your decisions. That's what reviewers look for.

---

## 4. About, experience and skills

- `about`: an array of paragraphs. The first one is shown darker, so make it your strongest.
- `experience`: newest first. `href` is optional. Delete the whole array contents (`experience: [] as Experience[]`) to hide the section, for example if you're a student and want to lean on projects.
- `skills`: groups of tools. Rename the groups however you like. Only list what you'd be comfortable being interviewed on.
- `profiles`: your coding profiles. **Ratings update themselves**: when the site is built (and again at most once a day after that), `lib/cp.ts` pulls your current rank, rating and rating history from Codeforces, LeetCode and CodeChef, using the handle at the end of each `href`. It also counts your solved problems on each platform for the big "problems solved" number, and adds anything in `otherSolved` (like CSES, which the site can't read by itself, so update that count by hand). The numbers you type here are only a backup, shown if a platform can't be reached, so keep them roughly current. The small line under each platform name is your rating over time, and the orange dot marks your peak.

---

## 4b. Writing a note

Notes are short articles, listed on the home page and at `/notes`. Each one is a plain Markdown file in `content/notes/`.

1. Create a file like `content/notes/my-first-note.md`. The file name becomes the URL: `/notes/my-first-note`.
2. Start it with this header, then write below it:

```
---
title: The title of the note
date: 2026-12-25
summary: One or two sentences, shown in lists and link previews.
---

Your first paragraph...
```

What you can use in the text: `## Heading`, `### Smaller heading`, `- bullet` and `1. numbered` lists, `> quote`, `**bold**`, `_italic_`, `` `code` ``, `[link text](https://...)` and code blocks fenced with three backticks (add the language after them, e.g. ` ```cpp `).

- Newest notes (by `date`) come first. The home page shows the latest three.
- Add `draft: true` to the header to hide a note while you're still writing it.
- Reading time is worked out for you.

---

## 5. Contact info and links

```ts
email: "you@yourmail.com",
resume: "/resume.pdf",
socials: [
  { label: "GitHub",   href: "https://github.com/yourname" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yourname" },
  { label: "LeetCode", href: "https://leetcode.com/u/yourname" },
],
```
- **Résumé:** save your PDF as `public/resume.pdf`. A "Résumé ↗" button appears next to your email. Leave it as `null` to hide the button.
- **Socials:** add or remove as many as you want, in the order you want them shown.

> Your email will be public on the site. Many people use a separate address for this.

---

## 6. Optional tweaks

**Colours**: all colours are at the top of `app/globals.css`:
```css
--bg: #0d0d0c;      /* page background */
--fg: #ece7dc;      /* text */
--accent: #ff5b24;  /* orange highlight */
```
Other accents that suit the design: electric blue `#4d7cff`, acid lime `#c6f432`, warm yellow `#ffc43d`.

**Favicon (browser tab icon)**: by default it shows your initials. To use your own image, add `app/icon.png` (square, at least 64×64) and delete `app/icon.tsx`.

**Contact section headline**: "Have an idea? Let's talk." is in `components/Contact.tsx`.

**Intro loader**: the 000 → 100 counter plays once per visit. To shorten it, change `duration = 1700` (in milliseconds) in `components/Preloader.tsx`.

**Link preview image** (when someone shares your site on LinkedIn or WhatsApp): this is generated automatically from your name and role by `app/opengraph-image.tsx`. To use your own design instead, add `app/opengraph-image.png` (1200×630) and delete the `.tsx` file.

---

## 7. Put it online (free)

The easiest route is **Vercel** (the company behind Next.js):

1. Create a GitHub repo and push this folder:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```
2. Go to https://vercel.com, sign in with GitHub, choose **Add New → Project**, pick the repo, and click **Deploy**. There's nothing to configure.
3. You'll get a URL like `portfolio-xyz.vercel.app`. Put it (or your custom domain) in `url` in `site.ts` and push again.
4. **Custom domain** (recommended, about ₹800–1,200 a year for `.dev` or `.com`): buy one from Namecheap, Cloudflare or Porkbun, then in Vercel go to **Project → Settings → Domains** and follow the steps.

After that, each `git push` updates the live site automatically.

---

## 8. Before you share it: checklist

- [ ] No `TODO` text left (search `site.ts` for "TODO" and "example")
- [ ] Every project link works
- [ ] Checked the site on your phone
- [ ] Hovered a project card on desktop (an orange "View" bubble should appear)
- [ ] Résumé PDF opens
- [ ] `url` in `site.ts` matches your real domain

Run `npm run build` once before pushing. If it finishes without red errors, the deploy will work.
