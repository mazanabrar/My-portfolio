# Mazan Abrar · Portfolio (Built by Mazan)

Personal portfolio of **Mazan Abrar**, a full-stack developer building Laravel/PHP backends, REST APIs, React web applications, Flutter apps and AI-assisted business workflows.

**Live:** https://my-portfolio-u6wn.vercel.app/

## Featured work (statuses are deliberately honest)
| Project | Status |
| --- | --- |
| Preventive Maintenance System: Laravel, React, PostgreSQL | In production (departmental use) |
| JARVIS: AI restaurant operations (React, FastAPI, LLMs, WebSockets) | Prototype |
| PTA DRS & DVS: Flutter apps with REST API integrations | Released (DVS on Google Play) |
| CEFRise: CEFR vocabulary app (Flutter, Firebase, Supabase) | In development |
| OBSIDIAN: detailing website concept ([live demo](https://obsidian-detailing-demo.vercel.app/)) | Independent concept |
| EMBER: restaurant website concept | Independent concept |

## Stack
React 19 · Vite 8 · GSAP (ScrollTrigger, SplitText, Flip) via `@gsap/react` · Lenis · EmailJS · self-hosted fonts (Bricolage Grotesque, Geist, JetBrains Mono) · Vercel

## Project structure
```
src/
  data/         profile, projects, services, skills: edit content here
  components/   one component + CSS file per section
  hooks/        useReveal (scroll-triggered reveals)
  lib/motion.js GSAP plugin registration, Lenis helpers, scroll lock
  styles/       global.css: design tokens, base styles, buttons, chips
```

## Run locally
```bash
npm install
cp .env.example .env.local   # then fill in the EmailJS IDs
npm run dev                  # http://localhost:5173
npm run lint
npm run build && npm run preview
```

## Environment variables
The contact form needs these in `.env.local` locally **and** in Vercel → Settings → Environment Variables (Production + Preview):

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

If they are missing, the form shows a message asking visitors to email directly.

## Accessibility & motion
Skip link, visible focus states, labelled form fields, native `<dialog>` case studies (focus containment, Escape, focus return), keyboard-operable mobile menu. All motion and smooth scrolling are disabled when the OS requests reduced motion.
