# AILGS-2026 Conference Website

A premium conference website built with Next.js and Tailwind CSS for the AILGS-2026 event.

## Features
- Responsive homepage with hero, logos, timeline, themes, organisers preview, and CTA sections
- Dedicated pages for About, Organisers, Themes, Submission, Registration, and Brochure
- PDF brochure viewer with download support
- QR code section for payment display
- Sticky navigation and polished modern UI

## Run locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Open http://localhost:3000

## Project structure
- `app/` — Next.js app router pages and layout
- `components/` — Navbar and footer components
- `data/` — Conference content extracted from the brochure
- `public/` — Brochure PDF placeholder and QR asset

## Notes
- All page content is sourced from the provided brochure details.
- The registration and organiser pages reference official brochure details where exact names or fee values are available in conference materials.
