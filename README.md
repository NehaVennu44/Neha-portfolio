# Neha Vennu portfolio

Portfolio site with three case studies, built from the Figma "Portfolio" frame.
React 19, TypeScript, Vite, Tailwind CSS 4, GSAP and Three.js.

## Run it

```bash
npm install
npm run dev           # local development
npm run build         # type-check and build to dist/
npm run build:single  # one self-contained HTML file in dist-single/
```

## Resume

To update it, replace `public/Neha-Vennu-Resume.pdf` and keep the same name.

Project images in `src/assets/images` are 16:9 crops of the original mockups, positioned as in Figma.

## Case study images

Images live in `src/assets/case-studies/<project>/` and load by file name (`.png`, `.jpg` or `.webp`).
Set the image's `size` in the content file so the page does not shift while it loads.
Panel descriptions and marker positions for image 05, and the optional image 06, are in
`src/content/case-studies/case-sheet-builder.ts`.

## Push to GitHub

Create an empty repository on GitHub, then run this inside the project folder:

```bash
git init
git add .
git commit -m "Neha Vennu portfolio"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```

## Host it

Import the repository in Vercel, Netlify or Cloudflare Pages with these settings:

- Build command: `npm run build`
- Output folder: `dist`
- Node version: 22

No environment variables are needed. Later pushes to `main` deploy automatically.

Case studies have their own URLs, so the host must serve `index.html` for unknown paths.
`vercel.json` and `public/_redirects` (Netlify, Cloudflare Pages) already do this.
GitHub Pages does not support it without extra setup.

## Structure

```
src/
  content/      All copy, links and images (site.ts) and their types
  pages/        Home and the case study routes
  sections/     One file per page section, each with its own scroll animation
  components/
    cursor/     Sparkle cursor and the check that keeps it visible on any surface
    layout/     Navbar and the shared Section wrapper
    case-study/ ImageSlot, FlowSteps and Prose for case study pages
    ui/         Card, SectionHeading, HandNote, ActionLink, Portrait and others
  hooks/        useMagnetic, useCardHover, useActiveSection
  lib/          GSAP plugin registration and shared motion conditions
  three/        Hero scene: stars and the comet on the portrait's orbit
  styles/       Tailwind theme tokens taken from Figma
```

## Conventions

- Import GSAP from `@/lib/gsap`, never from `gsap` directly, so plugins register once.
- Wrap animations in `gsap.matchMedia()` with a condition from `@/lib/motion`.
  Visitors who prefer reduced motion get the finished layout with no movement.
- `art:` is the breakpoint (1400px) where the layout matches the Figma frame line for line.
- Three.js is loaded with a dynamic import and only draws while the hero is on screen.
