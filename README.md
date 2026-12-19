<div align="center">

# Atlas

**The personal portfolio of Gaurav Biswas, Software Engineer.**

*I turn hard problems into simple, reliable software.*

**[Live site → gauravbiswas.vercel.app](https://gauravbiswas.vercel.app)** · [LinkedIn](https://www.linkedin.com/in/biswasgaurav/) · [Résumé](public/Gaurav_Biswas_Resume.pdf)

![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![CSS](https://img.shields.io/badge/Plain_CSS-no_framework-ff5b24)

![Portfolio hero](docs/preview-hero.jpg)

</div>

---

## About

A dark, editorial portfolio built from scratch: no templates, no UI kits, no CSS framework. It shows my projects, experience and competitive programming in a way that feels designed rather than generated.

Every word, link and image comes from a single file, [`content/site.ts`](content/site.ts), so updating the site never means touching components.

## Highlights

- **Cursor-reactive name.** The letters of the hero name thicken as the cursor passes over them, using the variable weight axis of the Fraunces font.
- **Stacked project cards.** Project cards pin and stack as you scroll, each with a real screenshot of the project.
- **Case-study pages.** Every project gets its own page: *the problem → what I built → the tricky part → the result*, with live demo links and an architecture diagram.
- **Coding profiles card.** Codeforces, LeetCode and CodeChef ratings, plus best contest finishes.
- **Small details.** Smooth scrolling, a magnetic contact button, a custom cursor, a live local clock, a short preloader and a film-grain texture.
- **Responsive.** Tested from 320px phones to 2560px monitors.
- **Accessible.** Respects `prefers-reduced-motion`, uses semantic HTML and has a skip link.
- **Built-in SEO.** Generated Open Graph image, sitemap, robots.txt and favicon.

## Preview

| Selected work | Coding profiles |
|---|---|
| ![Work section](docs/preview-work.jpg) | ![About section](docs/preview-about.jpg) |

![Project page](docs/preview-project.jpg)

## Tech stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, static generation) |
| UI | React 19, TypeScript |
| Styling | Hand-written CSS with custom properties |
| Typography | Fraunces, Hanken Grotesk, JetBrains Mono (via `next/font`) |
| Motion | [Lenis](https://lenis.darkroom.engineering) smooth scroll, CSS transitions, IntersectionObserver |
| Images | `next/image` with tinted placeholders |

## Run it locally

You need **Node.js 20+**.

```bash
git clone https://github.com/BiswasGaurav/Atlas.git
cd Atlas
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server with live reload |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |

## Project structure

```
app/
  page.tsx              Home: hero, work, about, experience, education
  work/[slug]/page.tsx  One page per project
  globals.css           All styles
  opengraph-image.tsx   Link-preview image, generated at build time
components/             Header, cursor, stacked cards, contact footer, ...
content/
  site.ts               ← all text, links and images live here
public/
  images/               Profile photo and project screenshots
  Gaurav_Biswas_Resume.pdf
resume/
  resume.tex            Résumé source (built into the PDF automatically)
assets/                 Original photos
docs/                   Screenshots used in this README
```

## Editing the content

Open `content/site.ts` and change what you need: name, intro, projects, experience, skills or socials. To add a project, add an entry to `projects` and drop its screenshot in `public/images/projects/`. Its page at `/work/<slug>` is created automatically.

See [GUIDE.md](GUIDE.md) for a field-by-field walkthrough.

## Updating the résumé

The résumé's LaTeX source lives in [`resume/resume.tex`](resume/resume.tex). Edit it and push: a GitHub Action ([`.github/workflows/resume.yml`](.github/workflows/resume.yml)) compiles it, saves the PDF as `public/Gaurav_Biswas_Resume.pdf` and commits it, and Vercel redeploys the site. The action refuses to publish if the file contains a phone number.

## Deploying

Deployed on [Vercel](https://vercel.com) at **[gauravbiswas.vercel.app](https://gauravbiswas.vercel.app)**. Every push to `main` redeploys automatically. The site is fully static, so no configuration is needed; if you fork it, set `url` in `content/site.ts` to your own address so link previews and the sitemap point to the right place.

## Contact

**Gaurav Biswas** · biswasgaurav.work@gmail.com
[GitHub](https://github.com/BiswasGaurav) · [LinkedIn](https://www.linkedin.com/in/biswasgaurav/) · [Codeforces](https://codeforces.com/profile/OneBased) · [LeetCode](https://leetcode.com/u/GauravBiswas/)

---

<sub>Feel free to take inspiration from the code. Please don't reuse my personal content, photos or résumé.</sub>
