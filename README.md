# Portfolio Studio (React + Vite)

Pick one of 6 modern templates, fill a short form (or upload your resume PDF to prefill it),
and get a live, fully-editable, animated portfolio site. Built with **React 18**, **React
Router**, and **Framer Motion**.

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

To build for deployment (Vercel, Netlify, GitHub Pages — it's a static SPA):

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

> **Deploying an SPA:** if your host doesn't rewrite unknown paths to `index.html`
> automatically, add a rewrite rule (Vercel/Netlify do this by default for Vite apps;
> for GitHub Pages you'll want a small 404→index.html redirect trick).

## What's new in this version

- **Explicit Save button** — on the last wizard step (Review), a "💾 Save Portfolio"
  button persists your data to `localStorage` immediately with a confirmation message,
  separate from "Generate my portfolio →" (which also saves, then navigates you to
  the live view). Lets you save progress without leaving the wizard.
- **Project images** — each project now has an optional image upload (same pattern as
  the profile photo: pick a file, stored as a data URL in `localStorage`, nothing is
  uploaded anywhere). If set, it replaces the generated gradient placeholder for that
  project everywhere it appears — grid cards, Monolith's stacked blocks, Linen's
  manuscript entries, Citrus's featured bento cell. No image = same gradient look as
  before, unchanged.
- **Real React project** — JSX components, `npm install`-able, deployable with `vite build`.
- **Scroll animations** — every section fades/slides in as you scroll (Framer Motion
  `whileInView`, staggered children for stat cards, skill chips, project/education grids).
- **Animated backgrounds**, one per template, sitting behind the hero:
  - Aurora → a live canvas **particle constellation** (connecting dots that drift)
  - Blueprint → a slowly **panning grid**
  - Nocturne → a **drifting aurora glow**
  - Citrus → three soft **floating color blobs**
  - Monolith → a moving **scanline** sweep
  - Linen → a subtle animated **paper grain**
  - All respect `prefers-reduced-motion`.
- **Micro-interactions** — magnetic CTA buttons that gently follow the cursor, 3D
  hover-tilt on project cards, a cursor-follow glow in the hero, spring-animated
  experience badge.
- **Smooth transitions** — crossfade when you switch templates or theme mode on the
  portfolio page, spring-animated slide-over edit panel, animated step transitions in
  the build wizard, animated popovers in the control bar.

## How it works

1. **`/`** — gallery of the 6 templates. Pick one → goes to the build wizard.
2. **`/build?template=...`** — an 11-step wizard: resume upload (optional, parsed
   entirely client-side), hero, about, contact, skills, projects (2 required, add more
   anytime), experience, education, testimonials, theme mode, review. Saved to
   `localStorage` as you go.
3. **`/portfolio`** — your generated, live portfolio. A floating control bar lets you:
   - **Edit** — toggle edit mode, then click the ✎ button on any section to open a
     slide-over panel and change just that section — no re-filling the whole form.
   - **Template** — switch between all 6 templates instantly, keeping your data.
   - **Theme** — Light / Dark / Auto (follows the visitor's system setting).

## The 6 templates — structurally different, not just re-colored

Each template is its own layout composition — not the same page with different CSS
variables. Blueprint and Nocturne were reworked to share Aurora's split-hero shape
(text left, visual right, top nav) while keeping their own color/type identity, plus
a dedicated lightweight-CSS 3D visual in the hero (real `perspective` + `preserve-3d`
+ mouse-based parallax tilt, no 3D library):

| Template | Layout | Nav | Hero visual | Projects shown as |
|---|---|---|---|---|
| **Aurora** | Split hero, classic vertical flow | Top nav | Particle-canvas backdrop + avatar | Grid of tilt-hover cards |
| **Blueprint** | Split hero, compact spec-row table | Top nav | **3D isometric layered planes** (grid plane, avatar plane, dashed frame plane, floating badge) that tilt with the cursor | Grid of tilt-hover cards |
| **Nocturne** | Split hero, italic pull-quote tagline | Top nav | **3D fanned gold card frames** around a circular avatar, tilting with the cursor | Grid of tilt-hover cards |
| **Citrus** | Bento-grid dashboard above the fold | Floating pill nav | Bento cell + grid below | Bento cell + grid below |
| **Monolith** | Giant stacked name, animated skills marquee | Top nav (minimal) | — | Full-width alternating blocks |
| **Linen** | Sticky "business card" sidebar + manuscript | Sidebar | — | Plain prose entries, rule-separated |

Every template still supports **light**, **dark**, and **auto** (system) modes, and all of
them share the exact same underlying data — switching templates on the portfolio page
keeps everything you filled in, just re-laid-out. Nocturne keeps its drop-cap About
paragraph and pull-quote testimonials as signature touches; Blueprint keeps its
label:value spec-row detail, now folded into the hero itself.

### Background motion per template

- Aurora, Blueprint, Nocturne → each also gets its section-background animation from
  before (particle constellation, panning grid, drifting glow) behind the hero
- Citrus → floating color blobs
- Monolith → moving scanline sweep
- Linen → animated paper grain

All respect `prefers-reduced-motion`.

## Project structure

```
src/
├── main.jsx                 entry point, mounts <App/> inside <BrowserRouter/>
├── App.jsx                  route table (/, /build, /portfolio)
├── PortfolioView.jsx         picks the right template component for the current template id
├── pages/
│   ├── Home.jsx               template gallery (layout-hinted preview cards)
│   ├── Build.jsx               the multi-step wizard
│   └── Portfolio.jsx           the generated, editable portfolio + control bar
├── templates/                one file per template — each composes its own layout
│   ├── AuroraTemplate.jsx       split hero, top nav, grid projects
│   ├── BlueprintTemplate.jsx    sidebar nav, spec-sheet hero, project rows
│   ├── NocturneTemplate.jsx     editorial column, numbered projects, pull-quotes
│   ├── CitrusTemplate.jsx       bento-grid overview, pill nav
│   ├── MonolithTemplate.jsx     stacked hero, marquee ticker, stacked project blocks
│   └── LinenTemplate.jsx        sticky sidebar, manuscript content, horizontal rules
├── sections/                  reusable "standard" sections (used by Aurora, and
│                                individually by other templates where it fits):
│                                Nav, Hero, About, Skills, Projects, Experience,
│                                Education, Testimonials, Contact
├── components/
│   ├── Reveal.jsx              scroll-reveal wrapper (+ RevealGroup/RevealItem)
│   ├── MagneticButton.jsx      cursor-attraction button
│   ├── CursorGlow.jsx          pointer-follow radial glow
│   ├── AnimatedBackground.jsx  per-template ambient motion (canvas + CSS variants)
│   ├── ProjectCard.jsx         3D-tilt grid project card (all templates now use this)
│   ├── ProjectRow.jsx          numbered / stacked / manuscript project variants (Nocturne no longer uses row/numbered; kept for Monolith/Linen)
│   ├── Hero3DBlueprint.jsx     isometric layered-plane 3D hero visual (Blueprint)
│   ├── Hero3DNocturne.jsx      fanned gold-frame 3D hero visual (Nocturne)
│   ├── SidebarNav.jsx          fixed sidebar nav (Linen)
│   ├── Marquee.jsx             infinite auto-scroll ticker (Monolith)
│   ├── EditBtn.jsx / Social.jsx
│   ├── ControlBar.jsx          floating template/theme/edit switcher
│   ├── EditPanel.jsx           slide-over inline section editor
│   ├── atoms/
│   │   └── SectionHeading.jsx    SectionHeading, StatChip, EduCard, TestimonialCard
│   └── forms/
│       ├── FormPrimitives.jsx    Field, Text, Area, AvatarUpload
│       └── SectionForms.jsx      one field-group component per section
├── lib/
│   ├── store.js                 localStorage schema + read/write helpers
│   ├── templatesMeta.js         registry of the 6 templates
│   ├── pdfParse.js              resume PDF text extraction (pdfjs-dist)
│   └── format.js
└── styles/
    ├── base.css                 app chrome: gallery, wizard, control bar, edit panel
    └── portfolio.css             shared primitives, structural layout variants
                                   (sidebar shell, bento grid, marquee, project row/
                                   numbered/stacked/manuscript variants), 6 template
                                   theme overrides, and background animations
```

## Notes

- All portfolio data lives in the browser's `localStorage` on that device only — there's
  no backend, so nothing (including the resume PDF) is ever uploaded anywhere.
- To start over, go back to `/` and pick a template again (this overwrites the current
  saved data once you hit "Generate").
- I could not run `npm install` / test this exact build inside the sandbox that produced
  it (no internet access there), so please run it locally and let me know if anything
  needs a fix — I validated every file for syntax correctness and resolvable imports
  before packaging it.
