# Star Manufacturing India Landing Page

Responsive React/Vite landing page implemented inside the supplied starter folder.

## Technology

- React 18
- Vite 6
- JavaScript ES6+
- HTML5
- CSS Modules and CSS variables

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production output directory is `dist`.

## Project structure

- `src/App.jsx` - page composition
- `src/components/Header.jsx` - logo and accessible navigation
- `src/components/Hero.jsx` - headline, description and factory illustration
- `src/components/Capabilities.jsx` - capability cards
- `src/components/Contact.jsx` - project checklist CTA
- `src/components/Footer.jsx` - company name and navigation
- `src/components/*.module.css` - component styles
- `src/base.css` - design tokens and global base styles
- `public/assets` - supplied logo and SVG illustrations
- `public/project-checklist.html` - supplied checklist page

## Deployment

For Vercel or Netlify, use `npm run build` and publish `dist`. GitHub and deployment actions were not performed in this workspace unless separately recorded in `COMPLETION_NOTE.txt`.
